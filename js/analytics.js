/* Đếm lượt truy cập bằng GoatCounter (không cookie, không định danh cá nhân, không theo dõi chéo trang).
   Thống kê: https://thitavipho.goatcounter.com/
   Quy ước:
   - App phải chạy bình thường khi mã đếm bị chặn (trình chặn quảng cáo) hoặc mất mạng: mọi lỗi đều nuốt im lặng.
   - Không đếm khi: trình duyệt tự động (Playwright/Selenium: navigator.webdriver), chế độ phát triển
     (?preview, ?content, ?ui-demo, ?model, ?counter=0), file://, localhost / địa chỉ mạng nội bộ (GoatCounter tự bỏ qua).
   - Sự kiện chỉ ghi tên mục đã mở (mã thủ thuật, tên marker, mã cấu trúc), mỗi mục tối đa một lần cho mỗi lượt mở trang.
   Tên sự kiện trên GoatCounter (đường dẫn, bật "event"): tong-quan, thu-thuat/<id>, vi-tri/<marker>, cau-truc/<id>. */

const ENDPOINT = 'https://thitavipho.goatcounter.com/count';
const SCRIPT = 'https://gc.zgo.at/count.js';

export function shouldCount(loc = window.location, nav = window.navigator) {
  try {
    if (nav && nav.webdriver) return false;
    if (!/^https?:$/.test(loc.protocol)) return false;
    const p = new URLSearchParams(loc.search);
    if (['preview', 'content', 'ui-demo', 'model'].some((k) => p.has(k))) return false;
    if (p.get('counter') === '0') return false;
    return true;
  } catch (e) { return false; }
}

const queue = [];
const seen = new Set();
let ready = false;

function flush() {
  const gc = window.goatcounter;
  if (!ready || !gc || typeof gc.count !== 'function') return;
  while (queue.length) {
    const path = queue.shift();
    try { gc.count({ path, title: path, event: true }); } catch (e) { /* bỏ qua */ }
  }
}

function track(name) {
  if (!name || seen.has(name)) return;
  seen.add(name);
  queue.push(name);
  flush();
}

function load() {
  /* Phải đặt trước khi nạp count.js. path: chỉ đường dẫn trang, bỏ chuỗi truy vấn để lượt xem không bị tách theo tham số URL. */
  window.goatcounter = { path: () => window.location.pathname };
  const s = document.createElement('script');
  s.async = true;
  s.dataset.goatcounter = ENDPOINT;
  s.src = SCRIPT;
  s.addEventListener('load', () => { ready = true; flush(); });
  s.addEventListener('error', () => { queue.length = 0; });     /* bị chặn hoặc mất mạng: bỏ hàng đợi, không báo lỗi */
  document.head.appendChild(s);
}

export function initAnalytics() {
  if (!shouldCount()) return false;
  try {
    const on = (n, f) => document.addEventListener('ep:' + n, (e) => { try { f((e && e.detail) || {}); } catch (err) { /* bỏ qua */ } });
    on('overview', () => track('tong-quan'));
    on('select-procedure', ({ id }) => id && track('thu-thuat/' + id));
    on('select-site', ({ id }) => id && track('vi-tri/' + id));
    on('select-structure', ({ id }) => id && track('cau-truc/' + id));
    load();
    return true;
  } catch (e) { return false; }
}
