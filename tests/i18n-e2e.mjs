/* Kiểm thử chuyển ngôn ngữ Việt/Anh (luồng D): node tests/i18n-e2e.mjs [http://localhost:8765] [thư-mục-ảnh]
   Máy tính 1440×900 và điện thoại 390×844 (cảm ứng). Dùng bản phủ thử trong tests/fixtures (procedures/en, en/structures.json).
   Thoát mã 1 nếu có mục hỏng. Xem docs/i18n.md. */
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://localhost:8765';
const shots = process.argv[3] || '/tmp/i18n-shots';
fs.mkdirSync(shots, { recursive: true });
const MODEL = process.env.MODEL || 'glb';
const fx = `preview=1&content=tests/fixtures/procedures&structures=tests/fixtures/structures.json&model=${MODEL}`;
const results = [];
const ok = (name, pass, note = '') => results.push({ name, pass: !!pass, note });
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const hasVi = (s) => /[ạảãàáâấầẩẫậăắằẳẵặẹẻẽèéêếềểễệỉĩịọỏõòóôốồổỗộơớờởỡợụủũùúưứừửữựỳỵỷỹđ]/i.test(s);

async function open(ctxOpts, url, { wait = true } = {}) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  const errs = [];
  page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GL Driver|GPU stall/.test(t)) errs.push(m.type() + ': ' + t); });
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  await page.goto(url, { waitUntil: 'load' });
  if (wait) await page.waitForFunction(() => document.documentElement.dataset.sceneReady === 'true', null, { timeout: 30000 });
  return { ctx, page, errs };
}
const txt = (page, sel) => page.evaluate((s) => (document.querySelector(s) || {}).textContent || '', sel);

for (const dev of [
  { name: 'PC', opts: { viewport: { width: 1440, height: 900 } } },
  { name: 'ĐT', opts: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } }
]) {
  const P = dev.name + ': ';
  const { ctx, page, errs } = await open(dev.opts, `${base}/index.html?${fx}`);
  /* 1. Mặc định tiếng Việt */
  ok(P + 'mặc định tiếng Việt (html lang, nút VI sáng, chữ Việt)', await page.evaluate(() => document.documentElement.lang === 'vi' && document.getElementById('lang-vi').getAttribute('aria-pressed') === 'true' && document.getElementById('lang-en').getAttribute('aria-pressed') === 'false')
    && (await txt(page, '#home-overview .home-name')) === 'Mô hình tim chung');
  /* nút ở góc trên trái, ≥ 44 px trên điện thoại */
  const box = await page.evaluate(() => { const r = document.querySelector('.lang-toggle').getBoundingClientRect(), b = document.getElementById('lang-en').getBoundingClientRect(); return { x: r.left, y: r.top, h: b.height, w: b.width }; });
  ok(P + 'nút VI | EN ở góc trên trái màn hình chính', box.x < 40 && box.y < 40, JSON.stringify(box));
  if (dev.name === 'ĐT') ok(P + 'vùng bấm nút ngôn ngữ ≥ 44 × 44 px', box.h >= 43.5 && box.w >= 43.5, `${box.w}×${box.h}`);
  await page.screenshot({ path: `${shots}/${dev.name === 'PC' ? 'pc' : 'dt'}-home-vi.png` });
  /* 2. Bấm EN */
  await page.click('#lang-en');
  await page.waitForTimeout(500);
  ok(P + 'bấm EN: html lang=en, nút EN sáng, localStorage ghi nhớ', await page.evaluate(() => document.documentElement.lang === 'en' && document.getElementById('lang-en').getAttribute('aria-pressed') === 'true' && localStorage.getItem('ep-lang') === 'en'));
  ok(P + 'home: chữ tiếng Anh, không còn dấu tiếng Việt ở menu/tiêu đề phụ', (await txt(page, '#home-overview .home-name')) === 'General heart model' && !hasVi(await txt(page, '.splash-sub')) && !hasVi(await txt(page, '.splash-note')) && !hasVi(await page.title()));
  await page.click('#btn-home-menu');
  await page.screenshot({ path: `${shots}/${dev.name === 'PC' ? 'pc' : 'dt'}-home-en-menu.png` });
  ok(P + 'menu home tiếng Anh (4 mục)', await page.evaluate(() => [...document.querySelectorAll('#home-list .home-name')].map((n) => n.textContent).join('|')) === 'General heart model|Ablation procedures|References|About this app');
  /* Giới thiệu + Tài liệu */
  await page.click('#home-about'); await page.waitForTimeout(200);
  ok(P + 'Thông tin app: tiếng Anh', await page.evaluate(() => { const d = document.getElementById('about'); return d.open && !/[ạảãàáâấầẩẫậăắằẳẵặẹẻẽèéêếềểễệỉĩịọỏõòóôốồổỗộơớờởỡợụủũùúưứừửữựỳỵỷỹđ]/i.test([...d.querySelectorAll('h2,h3,p')].map((n) => n.textContent).join(' ').replace(/Đặng Việt Phong|Khoa Rối loạn nhịp và Điện sinh lý tim/g, '')); }));
  await page.screenshot({ path: `${shots}/${dev.name === 'PC' ? 'pc' : 'dt'}-about-en.png` });
  await page.click('#about button[value="close"]');
  await page.click('#btn-home-menu'); await page.click('#home-refs'); await page.waitForTimeout(500);
  ok(P + 'Tài liệu tham khảo: tiêu đề + dòng giới thiệu tiếng Anh', (await txt(page, '#refs-title')) === 'References for the procedures' && /references, sorted by author name|No references to show yet/.test(await txt(page, '#refs-intro')), await txt(page, '#refs-intro'));
  await page.click('#refs-dialog button[value="close"]');
  /* 3. Vào Tổng quan (tiếng Anh) */
  await page.click('#btn-home-menu'); await page.click('#home-overview');
  await page.waitForTimeout(1500);
  ok(P + 'Tổng quan EN: nhóm/cấu trúc, thanh công cụ, panel tiếng Anh', await page.evaluate(() => {
    const names = [...document.querySelectorAll('#ov-groups .struct-name')].map((n) => n.textContent);
    return names.includes('Heart chambers') && names.includes('Conduction system') && document.querySelector('#btn-ov-door').textContent === 'Open RA' && document.querySelector('#btn-peel-next').textContent === 'Peel ›'
      && document.querySelector('#menu-current').textContent === 'Overview' && document.querySelector('.nav-label').textContent === 'Overview';
  }), await page.evaluate(() => [...document.querySelectorAll('#ov-groups .struct-name')].map((n) => n.textContent).join(',')));
  const sheet = (v) => page.evaluate((x) => window.EPUI.setSheet(x), v);
  if (dev.name === 'ĐT') await sheet('full');
  await page.click('#ov-groups [data-structure="mv"]'); await page.waitForTimeout(1600);
  const st = await page.evaluate(() => ({ title: document.getElementById('st-title').textContent, kicker: document.getElementById('st-kicker').textContent, labels: [...document.querySelectorAll('.stage-label')].map((n) => n.textContent) }));
  ok(P + 'chọn Van hai lá: tiêu đề từ bản phủ en/structures.json, kicker và nhãn nối tiếng Anh', st.title.startsWith('[Test] The mitral valve') && st.kicker.startsWith('Overview · Heart valves') && st.labels.includes('Mitral valve'), JSON.stringify(st));
  await page.screenshot({ path: `${shots}/${dev.name === 'PC' ? 'pc' : 'dt'}-overview-en.png` });
  /* chú giải cấu trúc chưa có bản Anh: giữ tiếng Việt, không để trống */
  await page.click('#btn-back-overview');
  if (dev.name === 'ĐT') await sheet('full');
  await page.click('#ov-groups [data-structure="tv"]'); await page.waitForTimeout(800);
  const tv = await page.evaluate(() => ({ title: document.getElementById('st-title').textContent, text: document.getElementById('st-text').textContent }));
  ok(P + 'cấu trúc không có bản phủ: tiêu đề tiếng Anh theo tên cấu trúc, mô tả không trống', tv.title === 'Tricuspid valve' && tv.text.length > 10, tv.text.slice(0, 70));
  await page.click('#btn-back-overview');
  if (dev.name === 'ĐT') await sheet('collapsed');
  /* bóc lớp: nhãn bước */
  await page.click('#btn-peel-next'); await page.waitForTimeout(300);
  ok(P + 'bóc lớp: aria-label tiếng Anh', /^1 of 4 layers peeled: Remove the great vessels and appendages$/.test(await page.getAttribute('#peel-steps', 'aria-label')), await page.getAttribute('#peel-steps', 'aria-label'));
  await page.click('#btn-peel-back');
  /* Lớp: tên cấu trúc tiếng Anh */
  const lay = await page.evaluate(() => [...document.querySelectorAll('#layer-list .layer-row label span')].map((n) => n.textContent));
  ok(P + 'bảng Lớp: tên cấu trúc tiếng Anh', lay.includes('Right atrium (RA)') && lay.includes('Cavotricuspid isthmus (CTI)') && !lay.some(hasVi), lay.slice(0, 4).join(' | '));
  /* nhãn 3D nguy hiểm */
  const sp = await page.evaluate(() => window.EP.model.labels.map((l) => l.userData.textFn()));
  ok(P + 'nhãn 3D nguy hiểm: tiếng Anh', sp.includes('AV node') && sp.includes('Esophagus') && sp.some((s) => /^Phrenic nerve \(R\)$/.test(s)) && !sp.some(hasVi), sp.join(', '));
  /* 4. Thủ thuật: bản phủ nội dung */
  await page.evaluate(() => document.getElementById('btn-home').click());
  await page.click('#btn-home-menu'); await page.click('#home-procedures'); await page.waitForTimeout(400);
  if (dev.name === 'ĐT') await page.waitForSelector('#procedure-nav.is-open');
  const list = await page.evaluate(() => [...document.querySelectorAll('#procedure-list .toc-name')].map((n) => n.textContent));
  ok(P + 'danh sách thủ thuật tiếng Anh (kèm nhãn Draft ở xem trước)', list[0] === 'AVNRT' && list[1] === 'CTI-dependent atrial flutter' && list[2] === 'Atrial fibrillation (AF)' && list.length === 9 && !list.some(hasVi), list.join(' | '));
  await page.click('#procedure-list [data-procedure="avnrt"]'); await page.waitForTimeout(1200);
  const pr = await page.evaluate(() => ({ kicker: document.getElementById('proc-kicker').textContent, title: document.getElementById('proc-title').textContent, ov: document.getElementById('proc-overview').textContent, site: document.querySelector('#site-list .toc-name').textContent }));
  ok(P + 'AVNRT: bản phủ en (name, overview, tiêu đề vị trí)', pr.kicker === 'Procedure 1 · draft' && pr.title === 'AVNRT (TEST EN)' && pr.ov.startsWith('[D TEST') && pr.site === '[D TEST] English site name placeholder', JSON.stringify(pr));
  await page.click('#site-list [data-site]'); await page.waitForTimeout(1500);
  const si = await page.evaluate(() => ({
    title: document.getElementById('site-title').textContent, anatomy: document.getElementById('site-anatomy').textContent, approach: document.getElementById('site-approach').textContent,
    tip: document.querySelector('#site-tips li').textContent, pit: document.querySelector('#site-pitfalls li').textContent,
    labels: [...document.querySelectorAll('#panel-site .panel-label')].map((n) => n.textContent), back: document.getElementById('btn-back').textContent,
    caps: [...document.querySelectorAll('#site-figures figure')].map((f) => ({ cap: (f.querySelector('.atlas-orig') || {}).textContent || '', src: (f.querySelector('.atlas-source') || {}).textContent || '' })) }));
  ok(P + 'vị trí: tiêu đề, giải phẫu, tip (+ "experience-based"), cạm bẫy từ bản phủ en', si.title.includes('English site title') && si.anatomy.includes('English anatomy') && si.tip.endsWith('English tip placeholder. (experience-based)') && si.pit.includes('English pitfall'), JSON.stringify(si).slice(0, 300));
  ok(P + 'trường bản phủ không có (approach) giữ tiếng Việt, không để trống', hasVi(si.approach) || si.approach.length > 5, si.approach.slice(0, 60));
  ok(P + 'nhãn mục panel tiếng Anh', si.labels.join('|') === 'Relevant anatomy|Approach|Tips & tricks|Pitfalls|References' && si.back === '‹ Back to procedure', si.labels.join('|'));
  ok(P + 'chú thích hình Atlas: chú thích gốc tiếng Anh (không phải bản dịch), nguồn "Figure …, p. …"', si.caps.length > 0 && si.caps.every((c) => c.cap.length > 20 && !hasVi(c.cap) && /^Figure [\d-]+, p\. \d+/.test(c.src)), JSON.stringify(si.caps[0]).slice(0, 200));
  await page.screenshot({ path: `${shots}/${dev.name === 'PC' ? 'pc' : 'dt'}-site-en.png` });
  /* 5. Về home, đổi lại VI */
  await page.evaluate(() => document.getElementById('btn-home').click());
  await page.click('#lang-vi'); await page.waitForTimeout(900);
  ok(P + 'quay lại VI: home tiếng Việt, localStorage vi', (await txt(page, '#home-overview .home-name')) === 'Mô hình tim chung' && await page.evaluate(() => localStorage.getItem('ep-lang') === 'vi' && document.documentElement.lang === 'vi'));
  await page.click('#btn-home-menu'); await page.click('#home-overview'); await page.waitForTimeout(1200);
  const vi = await page.evaluate(() => ({ mode: document.getElementById('app').dataset.mode, groups: [...document.querySelectorAll('#ov-groups .struct-name')].map((n) => n.textContent).join(','), kicker: document.getElementById('ov-kicker').textContent, door: document.getElementById('btn-ov-door').textContent }));
  ok(P + 'VI: Tổng quan tiếng Việt, về trạng thái Tổng quan (không giữ vị trí cũ)', vi.mode === 'overview' && vi.groups.startsWith('Buồng tim') && vi.door === 'Mở nhĩ phải', JSON.stringify(vi));
  ok(P + 'VI: nhãn 3D tiếng Việt trở lại', (await page.evaluate(() => window.EP.model.labels.map((l) => l.userData.textFn()))).includes('Nút nhĩ thất'));
  ok(P + 'console không lỗi/cảnh báo', errs.length === 0, errs.join(' ; '));
  await ctx.close();
}

/* Hình ngoài Atlas (extra_figures): bản phủ en ghi đè note và credit; link https trong credit vẫn tách ra */
{
  const { ctx, page, errs } = await open({ viewport: { width: 1440, height: 900 } }, `${base}/index.html?lang=en&splash=0&model=${MODEL}`);
  const r = await page.evaluate(async () => {
    const m = await import('/js/content.js');
    const base = { id: 'x', sites: [{ marker: 'm1', extra_figures: [{ id: 'f1', file: 'content/figures/a.jpg', credit: 'Nguồn: Amara-Yad Project. https://example.org/a', note_vi: 'Ghi chú Việt' }] }] };
    const ov = { sites: [{ marker: 'm1', extra_figures: [{ id: 'f1', note: 'English note', credit: 'Source: Amara-Yad Project. https://example.org/a' }] }] };
    const keep = m.extraFiguresFor(m.mergeProcedure(base, {}).sites[0].extra_figures)[0];
    const en = m.extraFiguresFor(m.mergeProcedure(base, ov).sites[0].extra_figures)[0];
    return { keep: [keep.source, keep.note], en: [en.source, en.note, en.link] };
  });
  ok('extra_figures: bản phủ en ghi đè credit + note, giữ link; không có bản phủ thì giữ tiếng Việt', r.en[0] === 'Source: Amara-Yad Project.' && r.en[1] === 'English note' && r.en[2] === 'https://example.org/a' && r.keep[0] === 'Nguồn: Amara-Yad Project.' && r.keep[1] === 'Ghi chú Việt', JSON.stringify(r));
  ok('extra_figures: console sạch', errs.length === 0, errs.join(' ; '));
  await ctx.close();
}
/* ?lang=en mở thẳng; nội dung thật chưa có bản Anh → tiếng Việt, giao diện vẫn tiếng Anh; không 404 */
{
  const { ctx, page, errs } = await open({ viewport: { width: 1440, height: 900 } }, `${base}/index.html?lang=en&splash=0&model=${MODEL}&procedure=avnrt&site=site_avnrt_slow`);
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ lang: document.documentElement.lang, title: document.getElementById('site-title').textContent, kicker: document.getElementById('site-kicker').textContent, anatomyLabel: document.querySelector('#panel-site .panel-label').textContent, stored: localStorage.getItem('ep-lang') }));
  ok('?lang=en: nội dung thật chưa có bản Anh → hiện tiếng Việt (không trống), khung giao diện tiếng Anh, không ghi nhớ', r.lang === 'en' && hasVi(r.title) && r.title.length > 20 && r.anatomyLabel === 'Relevant anatomy' && r.stored === null, JSON.stringify(r).slice(0, 250));
  ok('?lang=en trên nội dung thật: console sạch (không 404)', errs.length === 0, errs.join(' ; '));
  await ctx.close();
}
/* ?lang=vi thắng localStorage */
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => localStorage.setItem('ep-lang', 'en'));
  const page = await ctx.newPage();
  await page.goto(`${base}/index.html?lang=vi&splash=0&model=${MODEL}`, { waitUntil: 'load' });
  ok('?lang=vi ưu tiên hơn localStorage', await page.evaluate(() => document.documentElement.lang === 'vi'));
  await page.goto(`${base}/index.html?splash=0&model=${MODEL}`, { waitUntil: 'load' });
  ok('không có ?lang: dùng localStorage (en)', await page.evaluate(() => document.documentElement.lang === 'en'));
  await ctx.close();
}
await browser.close();
let bad = 0;
for (const r of results) { if (!r.pass) bad++; console.log((r.pass ? 'ĐẠT ' : 'HỎNG') + '  ' + r.name.padEnd(110) + (r.note ? ' – ' + r.note : '')); }
console.log(`\n${results.length - bad}/${results.length} đạt`);
process.exit(bad ? 1 : 0);
