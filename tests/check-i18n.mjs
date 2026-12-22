/* Kiểm tra độ phủ tiếng Anh của chữ giao diện (luồng D): node tests/check-i18n.mjs
   Mọi chuỗi tiếng Việt do HTML/JS dựng phải có khóa trong js/i18n-en.js (chuỗi thiếu vẫn hiện tiếng Việt, nhưng nên có bản dịch).
   Quét: data-i18n / data-i18n-attr trong index.html, các lời gọi T('...') / t('...'), tên và mô tả thủ thuật (config.js),
   nhóm/cấu trúc/bước bóc lớp (structures.js), tên cấu trúc (labels-vi.js ↔ labels-en.js).
   Thoát mã 1 nếu thiếu. Chạy không cần trình duyệt. */
import fs from 'fs';
const read = (p) => fs.readFileSync(p, 'utf8');
const norm = (s) => s.replace(/\s+/g, ' ').trim();
const unescape = (s) => s.replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/&amp;/g, '&');
const viChars = /[ạảãàáâấầẩẫậăắằẳẵặẹẻẽèéêếềểễệỉĩịọỏõòóôốồổỗộơớờởỡợụủũùúưứừửữựỳỵỷỹđĐ]/i;

/* Khóa trong js/i18n-en.js */
const enSrc = read('js/i18n-en.js');
const keys = new Set();
for (const m of enSrc.matchAll(/^\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")\s*:/gm)) keys.add(norm(unescape(m[1] ?? m[2])));
for (const m of enSrc.matchAll(/,\s*'((?:[^'\\]|\\.)*)':\s*'/g)) keys.add(norm(unescape(m[1])));   /* nhiều cặp trên một dòng */

const need = new Map();           /* chuỗi → nơi dùng */
const want = (s, where) => { s = norm(unescape(s)); if (s && !need.has(s)) need.set(s, where); };

/* HTML tĩnh */
const html = read('index.html');
for (const m of html.matchAll(/<(\w+)([^<>]*?)\sdata-i18n(?:\s[^<>]*)?>([^<>]*)<\/\1>/g)) want(m[3], 'index.html data-i18n');
for (const m of html.matchAll(/<[^<>]*data-i18n-attr="([^"]*)"[^<>]*>/g)) {
  for (const a of m[1].split(/\s+/)) { const v = m[0].match(new RegExp('\\s' + a + '="([^"]*)"')); if (v) want(v[1], 'index.html ' + a); }
}
want((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '', 'index.html title');
want((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '', 'index.html description');
/* Lời gọi T(...)/t(...) trong HTML (khối SHELL) và JS */
const jsFiles = fs.readdirSync('js').filter((f) => f.endsWith('.js') && !['i18n.js', 'i18n-en.js', 'labels-en.js'].includes(f)).map((f) => 'js/' + f);
for (const [f, src] of [['index.html', html], ...jsFiles.map((f) => [f, read(f)])]) {
  for (const m of src.matchAll(/\b(?:[Tt]|fail)\(\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)) want(m[1] ?? m[2], f + ' T()');
}
/* Dữ liệu */
const cfg = read('js/config.js');
for (const m of cfg.matchAll(/\b(?:name|sub):\s*'((?:[^'\\]|\\.)*)'/g)) want(m[1], 'config.js PROCEDURES');
const st = read('js/structures.js');
for (const m of st.matchAll(/\bname:\s*'((?:[^'\\]|\\.)*)'/g)) want(m[1], 'structures.js name');
for (const m of st.matchAll(/\blabel:\s*'((?:[^'\\]|\\.)*)'/g)) want(m[1], 'structures.js peel');

const missing = [];
for (const [s, where] of need) {
  if (!viChars.test(s) && !/\b(Tip|Menu)\b/.test(s)) continue;     /* chuỗi toàn ASCII (RAO 30°, AP, LAD...) không cần dịch */
  if (!keys.has(s)) missing.push(`${where}: ${s}`);
}
/* Khóa thừa (không còn dùng): chỉ cảnh báo */
const stale = [...keys].filter((k) => !need.has(k) && !['Menu'].includes(k));

/* Tên cấu trúc 3D */
const lv = read('js/labels-vi.js'), le = read('js/labels-en.js');
const ids = (src, name) => { const m = src.match(new RegExp('export const ' + name + ' = \\{([\\s\\S]*?)\\n\\};')); return new Set([...(m ? m[1] : '').matchAll(/(\w+):\s*'/g)].map((x) => x[1])); };
const vi = ids(lv, 'LABELS_VI'), en = ids(le, 'LABELS_EN');
for (const id of vi) if (!en.has(id)) missing.push(`labels-en.js: thiếu ${id}`);

console.log(`Chuỗi giao diện cần bản tiếng Anh: ${[...need.keys()].filter((s) => viChars.test(s)).length}; tên cấu trúc: ${vi.size}`);
if (stale.length) console.log(`Cảnh báo: ${stale.length} khóa trong i18n-en.js không còn được dùng:\n  ` + stale.slice(0, 40).join('\n  '));
if (missing.length) { console.log(`THIẾU ${missing.length}:\n  ` + missing.join('\n  ')); process.exit(1); }
console.log('Đủ bản tiếng Anh cho mọi chuỗi giao diện.');
