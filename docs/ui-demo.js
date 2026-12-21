/* Dữ liệu GIỮ CHỖ để xem và chụp giao diện: mở index.html?ui-demo=procedure|site|cut|layers|legend|menu
   Chỉ kiểm tra bố cục. Không phải nội dung chuyên môn, không dùng cho bản chạy thật. */
(function () {
  'use strict';
  var mode = new URLSearchParams(location.search).get('ui-demo');
  var $ = function (s) { return document.querySelector(s); };
  var ep = window.EPUI;

  var overviewModes = { overview: 1, structure: 1, 'overview-cut': 1, 'overview-door': 1 };
  if (!overviewModes[mode]) ep.selectProcedureItem('avnrt');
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
      note: '[Giữ chỗ] Ghi chú tiếng Việt của dự án, tách khỏi chú thích gốc.',
      source: 'Hình [số], tr. [trang]'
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

  /* Tổng quan (giữ chỗ): danh sách cấu trúc, chú giải một cấu trúc, nhãn nối vào cấu trúc (toạ độ giả, không bám mô hình) */
  var groups = [
    { name: 'Buồng tim', items: [{ id: 'ra', name: 'Nhĩ phải' }, { id: 'la', name: 'Nhĩ trái' }, { id: 'rv', name: 'Thất phải' }, { id: 'lv', name: 'Thất trái' }] },
    { name: 'Van tim', items: [{ id: 'tv', name: 'Van ba lá' }, { id: 'mv', name: 'Van hai lá' }, { id: 'av', name: 'Van ĐM chủ' }, { id: 'pv', name: 'Van ĐM phổi' }] },
    { name: 'Mạch lớn', items: [{ id: 'ao', name: 'ĐM chủ' }, { id: 'pa', name: 'ĐM phổi' }, { id: 'svc', name: 'TM chủ trên' }, { id: 'ivc', name: 'TM chủ dưới' }, { id: 'pvs', name: 'TM phổi' }, { id: 'cs', name: 'Xoang vành' }] },
    { name: 'Mạch vành', items: [{ id: 'lm', name: 'Thân chung' }, { id: 'lad', name: 'LAD' }, { id: 'lcx', name: 'LCx' }, { id: 'rca', name: 'RCA' }] },
    { name: 'Hệ dẫn truyền', items: [{ id: 'avn', name: 'Nút nhĩ thất' }, { id: 'his', name: 'Bó His' }, { id: 'lbb', name: 'Bó nhánh trái' }] }
  ];
  var struct = {
    id: 'mv', kicker: 'Tổng quan · Van tim (giữ chỗ)',
    title: '[Giữ chỗ] Tiêu đề chú giải cấu trúc là một câu khẳng định về vị trí hoặc quan hệ giải phẫu',
    text: '[Giữ chỗ] Một đến hai câu về vị trí và hình dạng, viết ngắn, thực hành.',
    related: [{ id: 'avnrt', name: 'AVNRT', sub: '[giữ chỗ]' }, { id: 'ap', name: 'Đường phụ (AP)', sub: '[giữ chỗ]' }],
    danger: '[Giữ chỗ] Cấu trúc nguy hiểm lân cận, một câu.'
  };
  var labels = [
    { id: 'ra', text: 'Nhĩ phải', px: 470, py: 330 }, { id: 'rv', text: 'Thất phải', px: 440, py: 520 },
    { id: 'la', text: 'Nhĩ trái', px: 690, py: 250 }, { id: 'lv', text: 'Thất trái', px: 640, py: 470 },
    { id: 'mv', text: 'Van hai lá', sub: '[giữ chỗ]', px: 560, py: 400, selected: true }
  ];
  if (overviewModes[mode]) { ep.setReady(true); ep.showOverview(); ep.renderStructures(groups, mode === 'structure' ? 'mv' : null); }
  if (mode === 'structure') { ep.showStructure(struct); ep.setStageLabels(window.matchMedia('(min-width: 900px)').matches ? labels : [{ id: 'mv', text: 'Van hai lá', px: 195, py: 330, selected: true }]); }
  else if (mode === 'overview-cut') { ep.setCut('four-chamber', 0.5); }
  else if (mode === 'overview-door') { ep.setDoor(true); }
  else if (mode === 'site') { ep.showProcedure(proc); ep.showSite(site); ep.setSheet('half'); }
  else if (mode === 'site-full') { ep.showProcedure(proc); ep.showSite(site); ep.setSheet('full'); }
  else if (mode === 'procedure') { ep.showProcedure(proc); }
  else if (mode === 'collapsed') { /* trạng thái chưa chọn, bảng thu gọn */ }
  else if (mode === 'cut') { ep.setReady(true); $('#btn-cut').click(); }
  else if (mode === 'layers') { ep.setReady(true); $('#btn-layers').click(); }
  else if (mode === 'legend') { $('#btn-legend').click(); }
  else if (mode === 'menu') { $('#btn-menu').click(); }
})();
