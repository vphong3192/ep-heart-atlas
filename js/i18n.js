/* ==========================================================================
   EP HEART ATLAS 3D – chuyển ngôn ngữ giao diện Việt / Anh (luồng D)
   Script thường (không phải module) nạp TRƯỚC khối SHELL trong index.html và trước js/app.js, nên cả hai dùng chung
   window.EPI18N. Mặc định tiếng Việt. Tiếng Việt là khóa: chuỗi tiếng Việt trong HTML/JS là nguồn, bản tiếng Anh ở js/i18n-en.js
   (EPI18N.add('en', {...})). Chuỗi chưa có bản tiếng Anh thì hiện nguyên tiếng Việt, không bao giờ để trống.
   Quy ước và cách thêm: docs/i18n.md.

   - HTML tĩnh: gắn data-i18n (nội dung chữ thuần) hoặc data-i18n-attr="aria-label title alt" (thuộc tính) lên phần tử.
   - JS: EPI18N.t('Chuỗi tiếng Việt {n}', { n: 3 }). Trong chuỗi, {tên} là chỗ thay giá trị.
   - Đổi ngôn ngữ: EPI18N.setLang('en') → ghi localStorage, dịch lại mọi phần tử HTML tĩnh, phát sự kiện "ep:lang" ({detail:{lang}}).
   - Ưu tiên chọn ngôn ngữ lúc mở: ?lang=vi|en (không ghi nhớ) > localStorage "ep-lang" > tiếng Việt.
   ========================================================================== */
(function () {
  'use strict';
  var STORE = 'ep-lang', LANGS = ['vi', 'en'], dict = { en: {} };
  var norm = function (s) { return String(s).replace(/\s+/g, ' ').trim(); };

  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) >= 0) return q;
    try { var s = localStorage.getItem(STORE); if (LANGS.indexOf(s) >= 0) return s; } catch (e) { /* chế độ riêng tư: bỏ qua */ }
    return 'vi';
  }
  var lang = initial();

  /** Bản dịch của một chuỗi tiếng Việt; vars: thay {tên}. Không có bản dịch (hoặc đang ở tiếng Việt) thì trả lại nguyên chuỗi. */
  function t(vi, vars) {
    var s = vi;
    if (lang !== 'vi' && dict[lang]) { var k = norm(vi); if (Object.prototype.hasOwnProperty.call(dict[lang], k)) s = dict[lang][k]; }
    if (vars) s = String(s).replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  function add(l, entries) {
    dict[l] = dict[l] || {};
    Object.keys(entries).forEach(function (k) { dict[l][norm(k)] = entries[k]; });
  }
  /** Dịch lại các phần tử HTML tĩnh trong root (mặc định cả trang). Bản tiếng Việt gốc lưu lần đầu thấy phần tử. */
  function apply(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n]'), function (el) {
      if (el._vi == null) el._vi = norm(el.textContent);
      el.textContent = lang === 'vi' ? el._vi : t(el._vi);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n-attr]'), function (el) {
      if (!el._viAttr) { el._viAttr = {}; el.getAttribute('data-i18n-attr').split(/\s+/).forEach(function (a) { if (a && el.hasAttribute(a)) el._viAttr[a] = el.getAttribute(a); }); }
      Object.keys(el._viAttr).forEach(function (a) { el.setAttribute(a, lang === 'vi' ? el._viAttr[a] : t(el._viAttr[a])); });
    });
    if (root === document) {
      document.documentElement.lang = lang;
      var d = document.querySelector('meta[name="description"]');
      if (document._viTitle == null) { document._viTitle = document.title; document._viDesc = d ? d.content : ''; }
      document.title = lang === 'vi' ? document._viTitle : t(document._viTitle);
      if (d) d.content = lang === 'vi' ? document._viDesc : t(document._viDesc);
    }
  }
  function setLang(l) {
    if (LANGS.indexOf(l) < 0 || l === lang) return;
    lang = l;
    try { localStorage.setItem(STORE, l); } catch (e) { /* bỏ qua */ }
    apply(document);
    document.dispatchEvent(new CustomEvent('ep:lang', { detail: { lang: l } }));
  }

  window.EPI18N = { t: t, add: add, apply: apply, setLang: setLang, langs: LANGS, get lang() { return lang; }, norm: norm };
})();
