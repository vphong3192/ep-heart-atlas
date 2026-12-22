/* Kiểm tra đếm truy cập (js/analytics.js): node tests/analytics.mjs [http://localhost:8765]
   KHÔNG gửi gì lên GoatCounter thật: mọi yêu cầu tới gc.zgo.at / *.goatcounter.com đều bị chặn hoặc thay bằng bản giả ngay trong trình duyệt thử. */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const browser = await chromium.launch({ args });
const results = [];
const ok = (n, p, note = '') => results.push({ n, p: !!p, note });
const STUB = `window.goatcounter = Object.assign(window.goatcounter || {}, { count: function (v) { (window.__gc = window.__gc || []).push(v); } });`;

async function open({ stub, webdriver = true, query = '?splash=0' }) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const hits = [], errs = [];
  if (!webdriver) await page.addInitScript(() => Object.defineProperty(navigator, 'webdriver', { get: () => false }));
  await page.route(/(gc\.zgo\.at|goatcounter\.com)/, (r) => {
    hits.push(r.request().url());
    if (stub) r.fulfill({ status: 200, contentType: 'text/javascript', body: STUB });
    else r.abort();
  });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { const t = m.text(); if (m.type() === 'error' && !/GL Driver|GPU stall|Failed to load resource|ERR_FAILED|404/.test(t)) errs.push(t); });
  await page.goto(base + '/index.html' + query, { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
  return { ctx, page, hits, errs };
}

/* 1. Trình duyệt tự động (webdriver): không nạp mã đếm, không sự kiện */
{
  const { ctx, page, hits, errs } = await open({ stub: true });
  await page.waitForTimeout(500);
  ok('Tự động hoá (webdriver): không có yêu cầu nào tới GoatCounter', hits.length === 0, hits.join(','));
  ok('Tự động hoá: không có thẻ script GoatCounter, không lỗi', !(await page.$('script[data-goatcounter]')) && errs.length === 0, errs.join(' | '));
  await ctx.close();
}

/* 2. Người dùng thật (giả lập): nạp mã đếm, ghi sự kiện, mỗi mục một lần */
{
  const { ctx, page, hits, errs } = await open({ stub: true, webdriver: false });
  await page.waitForFunction(() => window.goatcounter && typeof window.goatcounter.count === 'function');
  ok('Người dùng thật: nạp count.js từ gc.zgo.at, endpoint đúng', hits.some((u) => u.includes('gc.zgo.at/count.js')) && (await page.getAttribute('script[data-goatcounter]', 'data-goatcounter')) === 'https://thitavipho.goatcounter.com/count');
  const pathFn = await page.evaluate(() => window.goatcounter.path());
  ok('Đường dẫn lượt xem không kèm chuỗi truy vấn', pathFn === '/index.html' || pathFn === '/', pathFn);
  await page.click('#procedure-list [data-procedure="avnrt"]');
  await page.waitForTimeout(600);
  await page.click('#procedure-list [data-procedure="avnrt"]');      /* mở lại: không đếm lần hai */
  const site = await page.locator('#site-list [data-site]').first();
  const marker = await site.getAttribute('data-site');
  await site.click();
  await page.waitForTimeout(600);
  const ev = await page.evaluate(() => (window.__gc || []).map((v) => v.path + '|' + v.event));
  ok('Mở thủ thuật → sự kiện thu-thuat/avnrt (đúng một lần)', ev.filter((x) => x === 'thu-thuat/avnrt|true').length === 1, ev.join(', '));
  ok('Mở vị trí → sự kiện vi-tri/<marker>', ev.includes(`vi-tri/${marker}|true`), ev.join(', '));
  ok('Không lỗi console', errs.length === 0, errs.join(' | '));
  await ctx.close();
}

/* 3. Chế độ phát triển (?preview, ?content): không đếm dù là người dùng thật */
{
  const { ctx, hits } = await open({ stub: true, webdriver: false, query: '?splash=0&preview=1' });
  ok('?preview=1: không nạp mã đếm', hits.length === 0, hits.join(','));
  await ctx.close();
}

/* 4. Mã đếm bị chặn / mất mạng: app vẫn chạy, bấm được, không lỗi của app */
{
  const { ctx, page, hits, errs } = await open({ stub: false, webdriver: false });
  await page.waitForTimeout(500);
  ok('Bị chặn: đã thử nạp (và bị chặn)', hits.length >= 1);
  await page.click('#procedure-list [data-procedure="cti_flutter"]');
  await page.waitForTimeout(800);
  ok('Bị chặn: app vẫn chọn được thủ thuật, panel hiện tiêu đề', (await page.textContent('#proc-title')).trim().length > 0);
  ok('Bị chặn: không lỗi/cảnh báo của app', errs.length === 0, errs.join(' | '));
  await ctx.close();
}

await browser.close();
let bad = 0;
for (const r of results) { console.log((r.p ? 'ĐẠT  ' : 'HỎNG ') + r.n + (r.note ? '  [' + r.note + ']' : '')); if (!r.p) bad++; }
console.log(`\n${results.length - bad}/${results.length} đạt`);
process.exit(bad ? 1 : 0);
