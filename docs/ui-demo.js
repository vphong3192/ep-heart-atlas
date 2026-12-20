/* Dữ liệu GIỮ CHỖ để xem và chụp giao diện: mở index.html?ui-demo=procedure|site|cut|layers|legend|menu
   Chỉ kiểm tra bố cục. Không phải nội dung chuyên môn, không dùng cho bản chạy thật. */
(function () {
  'use strict';
  var mode = new URLSearchParams(location.search).get('ui-demo');
  var $ = function (s) { return document.querySelector(s); };
  var ep = window.EPUI;

  ep.selectProcedureItem('avnrt');
  ep.setActiveView('lao45');
  ep.renderLayers([
    { id: 'right_atrium', name: 'Nhĩ phải', visible: true, opacity: 1 },
    { id: 'ra_free_wall', name: 'Thành tự do nhĩ phải', visible: true, opacity: 0.4 },
    { id: 'koch_triangle', name: 'Tam giác Koch', visible: true, opacity: 1 },
    { id: 'cs_ostium', name: 'Lỗ xoang vành', visible: true, opacity: 1 },
    { id: 'his_bundle', name: 'Bó His', visible: true, opacity: 1, danger: true }
  ]);

  var site = {
    kicker: 'AVNRT · Vị trí 1 trong 2 (giữ chỗ)',
    title: 'Đường chậm nằm giữa ostium xoang vành và vòng van ba lá, dưới vùng His',
    figures: [{
      placeholder: '[Hình Atlas giữ chỗ, hiển thị nguyên vẹn, tỉ lệ gốc]',
      caption: '[Chú thích gốc tiếng Anh nguyên văn của hình]',
      source: 'Tung R, Mori S, Shivkumar K. Atlas of Interventional Electrophysiology. Cardiotext Publishing; 2024. Hình [số], tr. [trang]. CC BY-NC-ND 4.0.',
      link: 'https://www.cardiotextpublishing.com', linkText: 'cardiotextpublishing.com'
    }],
    anatomy: '[Giữ chỗ] Một đến hai câu mô tả giải phẫu liên quan, viết ngắn, thực hành.',
    approach: '[Giữ chỗ] Đường vào, sheath, curve catheter.',
    tips: ['[Giữ chỗ] Tip 1, tối đa hai câu.', '[Giữ chỗ] Tip 2, tối đa hai câu.'],
    pitfalls: ['[Giữ chỗ] Cạm bẫy hoặc cấu trúc nguy hiểm lân cận.'],
    refs: ['[Giữ chỗ] Tác giả. Tên tài liệu. Nguồn; năm.']
  };

  var proc = {
    kicker: 'Thủ thuật 1 trong 5',
    title: '[Giữ chỗ] Tiêu đề thủ thuật là một câu khẳng định',
    overview: '[Giữ chỗ] Tổng quan ngắn, vài câu, nêu điểm mấu chốt của thủ thuật.',
    sites: [
      { id: 'site_avnrt_slow', name: 'Đường chậm', sub: 'Vùng sau–dưới tam giác Koch' },
      { id: 'site_avnrt_other', name: '[Giữ chỗ] Vị trí thứ hai', sub: '[Giữ chỗ]' }
    ]
  };

  if (mode === 'site') { ep.showProcedure(proc); ep.showSite(site); ep.setSheet('half'); }
  else if (mode === 'site-full') { ep.showProcedure(proc); ep.showSite(site); ep.setSheet('full'); }
  else if (mode === 'procedure') { ep.showProcedure(proc); }
  else if (mode === 'collapsed') { /* trạng thái chưa chọn, bảng thu gọn */ }
  else if (mode === 'cut') { ep.setReady(true); $('#btn-cut').click(); }
  else if (mode === 'layers') { ep.setReady(true); $('#btn-layers').click(); }
  else if (mode === 'legend') { $('#btn-legend').click(); }
  else if (mode === 'menu') { $('#btn-menu').click(); }
})();
