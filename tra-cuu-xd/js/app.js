/* PVA Tra cứu Xây dựng — giao diện. Lõi tính ở js/loi.js (window.LOI). */
(function () {
  'use strict';
  var VERSION = '2026.12.28.1';
  var goiYCai = function () { };
  var L = window.LOI;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------------------------------------------------------------- icon vector (24×24, nét) */
  var IC = {
    dam: '<rect x="7" y="2.5" width="10" height="19" rx="1.5"/><path d="M9 5h6" opacity=".5"/><circle cx="9.7" cy="18" r="1.1" fill="currentColor" fill-opacity="1"/><circle cx="12" cy="18" r="1.1" fill="currentColor" fill-opacity="1"/><circle cx="14.3" cy="18" r="1.1" fill="currentColor" fill-opacity="1"/>',
    san: '<path d="M2.5 8.5h19v7h-19z"/><circle cx="5.5" cy="13" r="1" fill="currentColor" fill-opacity="1"/><circle cx="9.8" cy="13" r="1" fill="currentColor" fill-opacity="1"/><circle cx="14.2" cy="13" r="1" fill="currentColor" fill-opacity="1"/><circle cx="18.5" cy="13" r="1" fill="currentColor" fill-opacity="1"/>',
    bangthep: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 4v16"/><circle cx="15" cy="14.5" r="2.2"/>',
    vatlieu: '<path d="M12 3 3.5 7.5 12 12l8.5-4.5z"/><path d="m3.5 12 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5"/>',
    donvi: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
    noisuy: '<path d="M3 20h18M4 20V4"/><path d="m6 16 5-5 3 2 6-7"/><circle cx="11" cy="11" r="1.6" fill="currentColor" fill-opacity="1"/>',
    chep: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    ok: '<path d="m5 12.5 4.2 4L19 7"/>',
    warn: '<path d="M12 7v6M12 16.5v.5"/>',
    err: '<path d="M7 7l10 10M17 7 7 17"/>',
    tru: '<path d="M6 12h12"/>',
    in: '<path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M7 14h10v7H7z"/>',
    hop: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12h8M12 8v8"/>',
    tim: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    tinhsan: '<rect x="4.5" y="5.5" width="15" height="13" rx="1"/><path d="M4.5 5.5 2 3M8 5.5 5.5 3M11.5 5.5 9 3M15 5.5 12.5 3M19 5.5 16.5 3" stroke-width="1.2"/><path d="M7.5 9v6.5M12 9v6.5M16.5 9v6.5" stroke-dasharray="1.6 1.6"/>',
    mui: '<path d="m9.5 6 6 6-6 6"/>',
    neo: '<path d="M3 9h9.5a2.5 2.5 0 0 1 0 5H11"/><path d="M21 15h-9.5a2.5 2.5 0 0 1 0-5H13" opacity=".6"/><path d="M3 6.5v5M21 12.5v5" stroke-width="1.3"/>',
    ktvl: '<path d="M4.5 4.5h15M4.5 19.5h15" stroke-width="2.6"/><path d="M12 4.5v15" stroke-width="2"/>',
    kthan: '<path d="M3 15h18v4.5H3zM10.5 3.5h3V15h-3z"/><path d="M10.5 15H7l3.5-3.5zM13.5 15H17l-3.5-3.5z" fill="currentColor" fill-opacity="1" stroke-width="1"/>',
    ktbl: '<path d="M7 3.5h10l1.8 3.2L17 10H7L5.2 6.7z"/><path d="M9.5 10v10.5h5V10"/><path d="M9.5 13.5h5M9.5 17h5" opacity=".6"/>',
    ktod: '<path d="M12 6v14" opacity=".35" stroke-dasharray="2 2"/><path d="M12 6q6 7 0 14"/><path d="M12 1.5v4M9.8 3.6 12 5.8l2.2-2.2"/><path d="M7.5 20.5h9"/>',
    home: '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
    tinhdam: '<path d="M2.5 8h19v4.5h-19z"/><path d="M4.5 4.5v3.5M8 3v5M11.5 4v4M15 3v5M18.5 4.5v3.5" stroke-width="1.2"/><circle cx="6.5" cy="17.5" r="1.6"/><circle cx="12" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/><path d="M3.5 14.5h17v6h-17z" opacity=".55"/>',
    taitrong: '<path d="M12 3v9"/><path d="m8.5 8.5 3.5 3.5 3.5-3.5"/><path d="M3 15h18v5H3z"/><path d="M7 15v5M12 15v5M17 15v5" opacity=".5"/>',
    noiluc: '<path d="M3 5.5h18"/><path d="M5 5.5 3 8.5h4zM19 5.5l-2 3h4z" fill="currentColor" fill-opacity="1" stroke-width="1"/><path d="M3 12.5h18" opacity=".4"/><path d="M3 12.5q9 11 18 0"/>'
  };
  function ic(n, st) { return '<svg class="i" viewBox="0 0 24 24"' + (st ? ' style="' + st + '"' : '') + '>' + IC[n] + '</svg>'; }

  // màu icon menu (sáng trên nền xanh đậm, kiểu PVA Design Office)
  var MAU_IC = { home: '#7FD3FF', dam: '#FF9F43', san: '#2ED3B7', tinhsan: '#A3E635', tinhdam: '#FFD166', neo: '#5EEAD4', noiluc: '#FF6B8B', bangthep: '#5BD86A', vatlieu: '#FFC83D', donvi: '#4FC3FF', noisuy: '#B18CFF', taitrong: '#FF8A5B', ktvl: '#60A5FA', kthan: '#FB923C', ktbl: '#C084FC', ktod: '#4ADE80' };
  var TRANG = [
    { id: 'home', nhom: '', ten: 'Trang chủ', mo: 'Chọn mục tra cứu, tính toán · gõ để tìm nhanh', tu: 'trang chu home' },
    { id: 'dam', nhom: 'Kết cấu BTCT', ten: 'Chọn thép dầm', mo: 'Tổ hợp gợi ý · kiểm cấu tạo TCVN 5574:2018 · tự ghép thanh', tu: 'thep dam to hop cot thep doc beam as cau tao' },
    { id: 'san', nhom: 'Kết cấu BTCT', ten: 'Chọn thép sàn', mo: 'Ø và bước a theo As/m · kiểm nhanh · hàm lượng μ · khối lượng thép', tu: 'thep san ban buoc a slab as/m' },
    { id: 'tinhsan', nhom: 'Kết cấu BTCT', ten: 'Tính thép sàn', mo: 'Bản kê 4 cạnh (11 sơ đồ) · bản loại dầm · M → As → Ø, a · bảng nhiều ô', tu: 'tinh san ban ke 4 canh ban loai dam alpha beta so do noi luc momen thep san rcsc tts o san' },
    { id: 'tinhdam', nhom: 'Kết cấu BTCT', ten: 'Tính thép dầm', mo: 'Chữ nhật, chữ T · M → As, gợi ý thép · kiểm tra cắt cốt đai · bảng nhiều dầm', tu: 'tinh thep dam uon cat cot dai chu t chu nhat alpha m xi as yeu cau qb qsw rcbc kiem tra dam btct' },
    { id: 'ktvl', nhom: 'Kết cấu thép', ten: 'Cường độ thép', mo: 'fy, fu, fyd, fv theo mác và chiều dày · γm, γc · TCVN 5575:2024', tu: 'ket cau thep cuong do thep mac thep fy fu fyd fv gamma m gamma c ss400 q235 q345 s235 s355 cct a36 sm490 5575' },
    { id: 'kthan', nhom: 'Kết cấu thép', ten: 'Liên kết hàn', mo: 'Đường hàn góc βf, βs, fwf, fws · khả năng chịu lực · hf tối thiểu (TCVN 5575:2024)', tu: 'lien ket han duong han goc doi dau que han e43 e51 hf beta f fwf fws ket cau thep' },
    { id: 'ktbl', nhom: 'Kết cấu thép', ten: 'Liên kết bu lông', mo: 'Nvb, Ncb, Ntb một bu lông · liên kết ma sát · khoảng cách bố trí (TCVN 5575:2024)', tu: 'bu long bulong lien ket cap do ben 5.6 8.8 10.9 cat ep mat keo ma sat khoang cach bo tri ket cau thep' },
    { id: 'ktod', nhom: 'Kết cấu thép', ten: 'Ổn định nén (φ)', mo: 'Hệ số φ theo λ̄ và loại tiết diện a, b, c · Bảng D.1 · độ mảnh giới hạn (TCVN 5575:2024)', tu: 'on dinh nen dung tam he so phi do manh quy uoc lambda loai tiet dien a b c bang d.1 do manh gioi han cot thep ket cau thep' },
    { id: 'taitrong', nhom: 'Bảng tra', ten: 'Tải trọng & tác động', mo: 'Trọng lượng vật liệu · hoạt tải · hệ số tin cậy · gió · cấp hậu quả (TCVN 2737:2023)', tu: 'tai trong tac dong trong luong rieng vat lieu hoat tai he so tin cay vuot tai gio vung gio w0 k(z) cap hau qua tinh tai lop san 2737' },
    { id: 'bangthep', nhom: 'Bảng tra', ten: 'Diện tích cốt thép', mo: 'Diện tích theo số thanh và theo bước rải · trọng lượng kg/m', tu: 'bang tra dien tich thep thanh kg/m trong luong' },
    { id: 'vatlieu', nhom: 'Bảng tra', ten: 'Bê tông – cốt thép', mo: 'Rb, Rbt, Eb · Rs, Rsc, Rsw, Es, ξR, αR · độ võng, vết nứt giới hạn', tu: 'vat lieu be tong mac cap ben cot thep rb rs cb400 b20 m250 xir alphar do vong khe nut vet nut gioi han' },
    { id: 'neo', nhom: 'Bảng tra', ten: 'Neo & nối thép', mo: 'Chiều dài neo, nối chồng theo TCVN 5574:2018 · bảng tra theo Ø · lớp bảo vệ, khoảng hở', tu: 'neo noi chong thep chieu dai neo l0an llap lan cau tao lop bao ve khoang ho bang 19 10.3.5 10.3.6' },
    { id: 'donvi', nhom: 'Công cụ', ten: 'Đổi đơn vị', mo: 'Ứng suất, lực, tải phân bố, mômen, chiều dài, diện tích', tu: 'doi don vi quy doi mpa kn kg tan' },
    { id: 'noisuy', nhom: 'Công cụ', ten: 'Nội suy', mo: 'Nội suy tuyến tính 1 chiều và song tuyến tính 2 chiều', tu: 'noi suy tuyen tinh bang tra interpolation' },
    { id: 'noiluc', nhom: 'Công cụ', ten: 'Biểu đồ M, Q dầm', mo: 'Bảng tra sơ đồ dầm cơ bản · phản lực, mômen, lực cắt · cộng tác dụng nhiều tải', tu: 'noi luc bieu do momen luc cat mq dam don gian cong xon ngam khop phan luc so do' }
  ];

  /* ---------------------------------------------------------------- tiện ích */
  function so(v) {
    if (v == null) return null;
    var s = String(v).trim().replace(/,/g, '.');
    if (s === '') return null;
    var x = Number(s);
    return isFinite(x) ? x : null;
  }
  function boDau(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function g(v, n) { return v == null ? '—' : v.toFixed(n); }
  function bao(s) { $('bao').textContent = s || ''; }
  var hToast;
  function toast(s) {
    var t = $('toast');
    t.innerHTML = ic('ok') + '<span>' + esc(s) + '</span>';
    t.classList.add('on');
    clearTimeout(hToast);
    hToast = setTimeout(function () { t.classList.remove('on'); }, 1900);
  }
  function chep(s, ten) {
    if (!s) { toast('Chưa có gì để sao chép'); return; }
    function xong() { toast('Đã chép: ' + (ten || s)); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(xong, du);
    else du();
    function du() {
      var ta = document.createElement('textarea');
      ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); xong(); } catch (e) { toast('Không sao chép được'); }
      ta.remove();
    }
  }

  /* ---------------------------------------------------------------- trạng thái + lưu trên máy */
  var KHOA = 'pva_tracuuxd';
  function macDinh() {
    var b = {}; L.BUOC_SAN.forEach(function (x) { b[x] = true; });
    return {
      trang: 'home', gan: [],
      dam: { as: '', B: '250', H: '500', c: '25', vuot: '5', soThanh: {} },
      san: { as: '', h: '100', c: '15', dk: { 6: true, 8: true, 10: true, 12: true, 14: false }, buoc: b, tnD: '8', tnA: '150' },
      dv: { nhom: 0, gt: '1', tu: 'MPa', sang: 'kN/m2' }, vlDv: 'MPa', gh: { L: '6', thap: false },
      tt: { tab: 'vl', ht: '', gio: { vung: 'II-B', dh: 'B', z: '10', c: '0.8' }, lop: [{ vl: 6, d: '10', n: '1.1' }, { vl: 8, d: '30', n: '1.3' }, { vl: 0, d: '100', n: '1.1' }, { vl: 8, d: '15', n: '1.3' }] },
      ts: { ten: 'S1', l1: '3.6', l2: '7', h: '100', c: '20', be: 'B25', le8: 'CB240-T', gt8: 'CB300-V', g: '4.162', p: '2.6', sd: 9, sdDam: 1, tuDong: true, laDam: false, chon: {}, bang: [] },
      td: { ten: 'D1', be: 'B25', thep: 'CB400-V', dai: 'CB240-T', tiet: 'cn', mom: '+', b: '250', h: '500', c: '25', gap: '25', bf: '1000', hf: '100', M: '120', Q: '85', n1: '3', p1: '18', n2: '0', p2: '18', n3: '0', p3: '18', n4: '0', p4: '18', nc: '2', pc: '14', pd: '8', sd: '150', nh: '2', bang: [] },
      neo: { be: 'B25', thep: 'CB400-V', d: '20', tt: 'keo', ty: '1', pt: '50', eta1: '', dv: 'mm' },
      ns1: {}, ns2: {}, bt: { as: '', asS: '' },
      nl: { goi: 'kk', L: '6', tai: [{ loai: 'q', q1: '20', q2: '20', x1: '0', x2: '6' }], mau: 'KK_q', loc: 'all', x: '' }
    };
  }
  function tron(a, b) {
    Object.keys(b || {}).forEach(function (k) {
      if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') tron(a[k], b[k]);
      else a[k] = b[k];
    });
    return a;
  }
  var S = macDinh();
  try { tron(S, JSON.parse(localStorage.getItem(KHOA) || '{}')); } catch (e) { /* dữ liệu hỏng: dùng mặc định */ }
  var hLuu;
  function luu() { clearTimeout(hLuu); hLuu = setTimeout(function () { try { localStorage.setItem(KHOA, JSON.stringify(S)); } catch (e) { } }, 300); }

  /* Ô số: gõ dấu phẩy tự thành dấu chấm, tô đỏ khi không phải số. */
  function noi(id, obj, key, khiDoi) {
    var el = $(id);
    el.value = obj[key] == null ? '' : obj[key];
    el.addEventListener('input', function () {
      if (el.value.indexOf(',') >= 0) {
        var p = el.selectionStart;
        el.value = el.value.replace(/,/g, '.');
        try { el.setSelectionRange(p, p); } catch (e) { }
      }
      obj[key] = el.value;
      danhDau(el);
      luu();
      khiDoi && khiDoi();
    });
    el.addEventListener('focus', function () { setTimeout(function () { try { el.select(); } catch (e) { } }, 0); });
    danhDau(el);
    return el;
  }
  function danhDau(el) { el.classList.toggle('sai', el.value.trim() !== '' && so(el.value) == null); }

  /* ---------------------------------------------------------------- vẽ kích thước kiểu bản vẽ */
  function kt(x1, y1, x2, y2, chu, mau, lech) {
    // đường kích thước có gạch chéo hai đầu; ngang (y1 = y2) hoặc đứng (x1 = x2)
    mau = mau || '#7A8BA3';
    var s = '<g stroke="' + mau + '" stroke-width="1" fill="none"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
    [[x1, y1], [x2, y2]].forEach(function (p) { s += '<line x1="' + (p[0] - 4) + '" y1="' + (p[1] + 4) + '" x2="' + (p[0] + 4) + '" y2="' + (p[1] - 4) + '" stroke-width="1.4"/>'; });
    s += '</g>';
    if (y1 === y2) s += '<text x="' + (x1 + x2) / 2 + '" y="' + (y1 + (lech || 15)) + '" text-anchor="middle" fill="' + mau + '" font-size="11.5">' + chu + '</text>';
    else {
      var xx = x1 + (lech || 13), yy = (y1 + y2) / 2;
      s += '<text x="' + xx + '" y="' + yy + '" text-anchor="middle" fill="' + mau + '" font-size="11.5" transform="rotate(-90 ' + xx + ' ' + yy + ')">' + chu + '</text>';
    }
    return s;
  }
  // mỗi hình một bộ mã riêng: trùng id thì hình ở trang đang ẩn "giữ" mất gradient, hình kia mất màu
  function defs(k) {
    return '<defs><pattern id="ht' + k + '" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="#DCE5F1" stroke-width="1.3"/></pattern>' +
      '<radialGradient id="rg' + k + '" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#6FA8F5"/><stop offset="1" stop-color="#1450A8"/></radialGradient></defs>';
  }

  /* ================================================================ CHỌN THÉP DẦM */
  var goiY = [], xem = { nguon: 'goiy', i: 0 };
  var MAU_TD = [[200, 300], [220, 300], [220, 400], [250, 400], [250, 500], [300, 600], [300, 700], [400, 800]];

  function kichThuoc() { return { B: so(S.dam.B), H: so(S.dam.H), c: so(S.dam.c) }; }
  function tdHopLe(k) { return k.B > 0 && k.H > 0 && k.c != null && k.c >= 0; }
  function vuotDam() { var v = so(S.dam.vuot); return v > 0 ? v : 5; }

  function dungDam() {
    noi('dAs', S.dam, 'as', function () { xem = { nguon: 'goiy', i: 0 }; tinhDam(); });
    ['dB', 'dH', 'dC', 'dV'].forEach(function (id, j) {
      noi(id, S.dam, ['B', 'H', 'c', 'vuot'][j], function () { if (xem.nguon === 'goiy') xem.i = 0; tinhDam(); veMauTD(); });
    });
    $('mauTD').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      S.dam.B = b.dataset.b; S.dam.H = b.dataset.h; $('dB').value = S.dam.B; $('dH').value = S.dam.H;
      danhDau($('dB')); danhDau($('dH'));
      if (xem.nguon === 'goiy') xem.i = 0;
      luu(); tinhDam(); veMauTD();
    });
    // bảng ô tự ghép
    $('oThep').innerHTML = L.DK_O.map(function (d) {
      return '<div class="oth" data-d="' + d + '"><b>Ø' + d + '</b><span class="n">—</span><small>' + L.dt1(d).toFixed(2) + '</small>' +
        '<button class="tru" title="Bớt 1 thanh">' + ic('tru') + '</button></div>';
    }).join('');
    $('oThep').addEventListener('click', function (e) {
      var o = e.target.closest('.oth'); if (!o) return;
      doiTu(+o.dataset.d, e.target.closest('.tru') ? -1 : 1);
    });
    $('oThep').addEventListener('contextmenu', function (e) {
      var o = e.target.closest('.oth'); if (!o) return;
      e.preventDefault(); doiTu(+o.dataset.d, -1);
    });
    $('nutXoaTu').onclick = function () { S.dam.soThanh = {}; xem = { nguon: 'goiy', i: 0 }; luu(); veTu(); veDS(); veXem(); };
    $('nutLayGY').onclick = function () {
      var m = xem.nguon === 'goiy' && goiY[xem.i];
      if (!m) { toast('Chưa có tổ hợp gợi ý đang xem'); return; }
      S.dam.soThanh = {};
      m.bars.forEach(function (x) { S.dam.soThanh[x[1]] = (S.dam.soThanh[x[1]] || 0) + x[0]; });
      xem = { nguon: 'tu' }; luu(); veTu(); veDS(); veXem();
      toast('Đã chép ' + L.chuoi(m.bars) + ' vào bảng tự ghép');
    };
    $('dsTH').addEventListener('click', function (e) {
      var d = e.target.closest('.dong'); if (!d) return;
      xem = { nguon: 'goiy', i: +d.dataset.i }; veDS(); veXem();
    });
    $('dsTH').addEventListener('dblclick', function (e) {
      var d = e.target.closest('.dong'); if (d) chep(L.chuoi(goiY[+d.dataset.i].bars));
    });
    $('xemDam').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lam]'); if (!b) return;
      var bars = barsXem();
      if (b.dataset.lam === 'chep') chep(L.chuoi(bars));
      else if (b.dataset.lam === 'chitiet') chep(chiTietDam(bars), 'chi tiết tổ hợp');
      else if (b.dataset.lam === 'in') window.print();
    });
    veMauTD();
  }

  function veMauTD() {
    $('mauTD').innerHTML = MAU_TD.map(function (x) {
      var on = so(S.dam.B) === x[0] && so(S.dam.H) === x[1];
      return '<button class="chip' + (on ? ' on' : '') + '" data-b="' + x[0] + '" data-h="' + x[1] + '">' + x[0] + '×' + x[1] + '</button>';
    }).join('');
  }

  function doiTu(d, b) {
    var n = (S.dam.soThanh[d] || 0) + b;
    if (n > 0) S.dam.soThanh[d] = n; else delete S.dam.soThanh[d];
    xem = L.tuDem(S.dam.soThanh).bars.length ? { nguon: 'tu' } : { nguon: 'goiy', i: 0 };
    luu(); veTu(); veDS(); veXem();
  }

  function barsXem() {
    if (xem.nguon === 'tu') { var t = L.tuDem(S.dam.soThanh).bars; return t.length ? t : null; }
    return goiY[xem.i] ? goiY[xem.i].bars : null;
  }

  function tinhDam() {
    var As = so(S.dam.as), k = kichThuoc(), v = vuotDam();
    goiY = As > 0 ? (tdHopLe(k) ? L.timToHopDam(As, k.B, k.H, k.c, 12, v / 100) : L.timToHopDam(As, null, null, null, 12, v / 100)) : [];
    if (xem.nguon === 'goiy') xem.i = Math.max(0, Math.min(xem.i, goiY.length - 1));
    veDS(); veTu(); veXem();
  }

  function veDS() {
    var As = so(S.dam.as), v = vuotDam(), el = $('dsTH');
    $('dauTH').hidden = !goiY.length;
    if (!(As > 0)) {
      el.innerHTML = '<div class="rong">' + ic('dam') + 'Nhập <b>As yêu cầu</b> ở bảng ① để xem tổ hợp gợi ý.<br>Hoặc bấm các ô ở bảng ③ để tự ghép thanh.</div>';
      if (S.trang === 'dam') bao('Nhập As yêu cầu (cm²).');
      return;
    }
    if (!goiY.length) {
      el.innerHTML = '<div class="rong">' + ic('warn') + 'Không có tổ hợp đạt cấu tạo.<br>Tăng B, giảm As hoặc nới % vượt; có thể tự ghép ở bảng ③.</div>';
      if (S.trang === 'dam') bao('Không có tổ hợp đạt cấu tạo.');
      return;
    }
    el.innerHTML = goiY.map(function (m, i) {
      var pt = Math.max(4, Math.min(100, m.vuot / v * 100));
      return '<button class="dong' + (xem.nguon === 'goiy' && xem.i === i ? ' sel' : '') + '" data-i="' + i + '">' +
        '<span class="stt">' + (i + 1) + '</span>' +
        '<span class="ten">' + L.chuoi(m.bars) + (m.canhBao ? '<em>cảnh báo</em>' : '') + '</span>' +
        '<span class="as num">' + m.tong.toFixed(2) + ' <small>cm²</small></span>' +
        '<span class="vb' + (m.vuot > v * 0.6 ? ' cao' : '') + '"><i><b style="width:' + pt + '%"></b></i><span class="num">+' + m.vuot.toFixed(1) + '%</span></span>' +
        '<span class="tt">' + m.soThanh + ' thanh<br><small>' + (m.soHang || '—') + ' hàng</small></span></button>';
    }).join('');
    var nCb = goiY.filter(function (m) { return m.canhBao; }).length;
    if (S.trang === 'dam') bao(goiY.length + ' tổ hợp' + (nCb ? ' · ' + nCb + ' tổ hợp đạt nhưng có cảnh báo (hàm lượng / số hàng)' : '') + ' · nháy đúp để sao chép.');
  }

  function veTu() {
    var t = L.tuDem(S.dam.soThanh);
    L.DK_O.forEach(function (d) {
      var o = $('oThep').querySelector('[data-d="' + d + '"]'), n = S.dam.soThanh[d] || 0;
      o.classList.toggle('co', n > 0);
      o.querySelector('.n').textContent = n ? '× ' + n : '—';
    });
    var yc = so(S.dam.as);
    $('tongTu').classList.toggle('rong2', !t.bars.length);
    $('tongTuChu').innerHTML = t.bars.length
      ? L.chuoi(t.bars) + ' = <b class="num">' + t.As.toFixed(2) + ' cm²</b>' + (yc > 0 ? ' <span style="font-weight:500">(' + ((t.As / yc - 1) * 100 >= 0 ? '+' : '') + ((t.As / yc - 1) * 100).toFixed(1) + '% so với yêu cầu)</span>' : '')
      : 'Chưa chọn thanh nào';
  }

  function chiTietDam(bars) {
    var k = kichThuoc(), As = L.tong(bars), yc = so(S.dam.as);
    var s = L.chuoi(bars) + '  —  As = ' + As.toFixed(2) + ' cm²';
    if (yc > 0) s += ' (yêu cầu ' + yc + ' cm², ' + ((As / yc - 1) * 100 >= 0 ? '+' : '') + ((As / yc - 1) * 100).toFixed(1) + '%)';
    if (tdHopLe(k)) {
      var a = L.aTrongTam(bars, k.B, k.H, k.c);
      s += '\nDầm ' + k.B + '×' + k.H + ' mm, c = ' + k.c + ' mm, a = ' + a.toFixed(1) + ' mm, h0 = ' + (k.H - a).toFixed(1) + ' mm';
      try {
        L.kiemCauTao(bars, k.B, k.H, k.c).ds.forEach(function (x) { s += '\n' + ({ ok: '✓', warn: '!', err: '✗' })[x.tt] + ' ' + x.muc + ' — ' + x.ghi; });
      } catch (e) { }
    }
    return s;
  }

  function veXem() {
    var bars = barsXem(), k = kichThuoc();
    if (!bars) {
      $('xemDam').innerHTML = '<div class="rong">' + ic('dam') + 'Chọn một tổ hợp ở bảng ② hoặc tự ghép thanh ở bảng ③<br>để xem bố trí trên tiết diện.</div>';
      $('kiemDam').innerHTML = '<div class="rong" style="padding:14px">Chưa có tổ hợp để kiểm tra.</div>';
      return;
    }
    var As = L.tong(bars), yc = so(S.dam.as), them = '';
    if (yc > 0) { var p = (As / yc - 1) * 100; them = ' <i class="' + (p < 0 ? 'am' : '') + '">(' + (p >= 0 ? '+' : '') + p.toFixed(1) + '%)</i>'; }
    var kq = null, a = null, phu = '';
    if (tdHopLe(k)) {
      try { kq = L.kiemCauTao(bars, k.B, k.H, k.c); } catch (e) { kq = null; }
      a = L.aTrongTam(bars, k.B, k.H, k.c);
      phu = 'a = <b>' + a.toFixed(1) + '</b> mm · h0 = H − a = <b>' + (k.H - a).toFixed(1) + '</b> mm' + (kq && kq.mu != null ? ' · μ = <b>' + kq.mu.toFixed(2) + '%</b>' : '');
    } else phu = 'Nhập B, H, c để vẽ tiết diện và kiểm cấu tạo.';
    var nguon = xem.nguon === 'tu' ? '<span class="nguon tu">Tự ghép</span>' : '<span class="nguon">Gợi ý #' + (xem.i + 1) + '</span>';
    var h = '<div class="xem-dau">' + nguon + '<div class="lon">' + L.chuoi(bars) + ' &nbsp;<span class="num">As = ' + As.toFixed(2) + ' cm²</span>' + them + '</div><div class="phu num">' + phu + '</div></div>';
    if (tdHopLe(k) && k.B > 2 * k.c && k.H > 2 * k.c) h += '<div class="hinh">' + svgDam(bars, k.B, k.H, k.c, a) + '</div>';
    h += '<div class="hang-nut"><button class="btn pri" data-lam="chep">' + ic('chep') + 'Sao chép tổ hợp</button>' +
      '<button class="btn" data-lam="chitiet">' + ic('chep') + 'Sao chép chi tiết</button>' +
      '<button class="btn nhe" data-lam="in" style="margin-left:auto">' + ic('in') + 'In</button></div>';
    $('xemDam').innerHTML = h;

    if (!kq) { $('kiemDam').innerHTML = '<div class="rong" style="padding:14px">Nhập B, H, c hợp lệ để kiểm cấu tạo.</div>'; return; }
    var coLoi = kq.ds.some(function (x) { return x.tt === 'err'; }), coCb = kq.ds.some(function (x) { return x.tt === 'warn'; });
    var tong = coLoi ? ['err', 'Chưa đạt cấu tạo — xem các dòng đỏ'] : coCb ? ['warn', 'Đạt, nhưng có điều kiện cần lưu ý'] : ['ok', 'Đạt toàn bộ điều kiện cấu tạo'];
    $('kiemDam').innerHTML = '<div class="ket ' + tong[0] + '">' + ic(tong[0] === 'ok' ? 'ok' : tong[0] === 'warn' ? 'warn' : 'err') + tong[1] + '</div><div class="kiem">' +
      kq.ds.map(function (x) {
        return '<div class="kd ' + x.tt + '"><span class="dau">' + ic(x.tt) + '</span><span class="m num">' + esc(x.muc) + '</span><span class="g">' + esc(x.ghi) + '</span></div>';
      }).join('') + '</div>';
  }

  function svgDam(bars, B, H, c, a) {
    var tl = Math.min(240 / B, 300 / H), bw = B * tl, bh = H * tl;
    var x0 = 74, y0 = 12, W = x0 + bw + 86, Ht = y0 + bh + 44;
    var s = '<svg viewBox="0 0 ' + W.toFixed(0) + ' ' + Ht.toFixed(0) + '" width="' + W.toFixed(0) + '" height="' + Ht.toFixed(0) + '" font-family="Be Vietnam Pro,Segoe UI,sans-serif">' + defs('D');
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="#F5F8FC"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="url(#htD)" stroke="#2F5F9E" stroke-width="2" rx="1.5"/>';
    s += '<rect x="' + (x0 + c * tl) + '" y="' + (y0 + c * tl) + '" width="' + (bw - 2 * c * tl) + '" height="' + (bh - 2 * c * tl) + '" fill="none" stroke="#8DA6C6" stroke-dasharray="4 3"/>';
    L.toaDoThanh(bars, B, H, c).forEach(function (p) {
      var r = Math.max(2.6, p.d * tl / 2), cx = x0 + p.x * tl, cy = y0 + p.y * tl;
      s += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="url(#rgD)" stroke="#0C3C73" stroke-width=".8"/>';
      if (r >= 8) s += '<text x="' + cx.toFixed(1) + '" y="' + (cy + 3.4).toFixed(1) + '" text-anchor="middle" fill="#fff" font-size="' + Math.min(10, r * .95).toFixed(1) + '" font-weight="700">' + p.d + '</text>';
    });
    if (a != null) {
      var ya = y0 + (H - a) * tl;
      s += '<line x1="' + (x0 - 14) + '" y1="' + ya + '" x2="' + (x0 + bw + 6) + '" y2="' + ya + '" stroke="#D33F49" stroke-dasharray="3 2"/>';
      s += '<text x="' + (x0 - 18) + '" y="' + (ya + 1) + '" text-anchor="end" fill="#D33F49" font-size="11.5" font-weight="700">a = ' + a.toFixed(0) + '</text>';
      s += kt(x0 + bw + 48, y0, x0 + bw + 48, ya, 'h0 = ' + (H - a).toFixed(0), '#1767D8', 13);
    }
    s += '<text x="' + (x0 - 18) + '" y="' + (y0 + bh + 2) + '" text-anchor="end" fill="#7A8BA3" font-size="10" dominant-baseline="hanging">c = ' + c + '</text>';
    s += kt(x0, y0 + bh + 18, x0 + bw, y0 + bh + 18, 'B = ' + B + ' mm');
    s += kt(x0 + bw + 20, y0, x0 + bw + 20, y0 + bh, 'H = ' + H, null, 13);
    return s + '</svg>';
  }

  /* ================================================================ CHỌN THÉP SÀN */
  var kqSan = [], xemSan = { nguon: 'bang', i: 0 };
  var DK_TN = [6, 8, 10, 12, 14, 16, 18, 20];

  function dungSan() {
    noi('sAs', S.san, 'as', function () { goiYBuoc(); xemSan = { nguon: 'bang', i: 0 }; tinhSan(); });
    noi('sH', S.san, 'h', function () { goiYBuoc(); tinhSan(); });
    noi('sC', S.san, 'c', tinhSan);
    $('tnD').innerHTML = DK_TN.map(function (d) { return '<option value="' + d + '">Ø' + d + '</option>'; }).join('');
    $('tnD').value = S.san.tnD;
    $('tnD').onchange = function () { S.san.tnD = this.value; goiYBuoc(); xemSan = { nguon: 'tn' }; luu(); tinhSan(); };
    noi('tnA', S.san, 'tnA', function () { xemSan = { nguon: 'tn' }; tinhSan(); });
    $('locD').innerHTML = L.DK_SAN.map(function (d) { return '<button class="chip" data-d="' + d + '">Ø' + d + '</button>'; }).join('');
    $('locA').innerHTML = L.BUOC_SAN.map(function (b) { return '<button class="chip" data-a="' + b + '">' + b + '</button>'; }).join('') +
      '<button class="chip chon-het" data-het="1">Tất cả</button>';
    $('locD').onclick = function (e) {
      var c = e.target.closest('.chip'); if (!c) return;
      S.san.dk[c.dataset.d] = !S.san.dk[c.dataset.d]; luu(); veLoc(); tinhSan();
    };
    $('locA').onclick = function (e) {
      var c = e.target.closest('.chip'); if (!c) return;
      if (c.dataset.het) {
        var het = L.BUOC_SAN.every(function (b) { return S.san.buoc[b]; });
        L.BUOC_SAN.forEach(function (b) { S.san.buoc[b] = !het; });
      } else S.san.buoc[c.dataset.a] = !S.san.buoc[c.dataset.a];
      luu(); veLoc(); tinhSan();
    };
    $('bangSan').addEventListener('click', function (e) {
      var r = e.target.closest('tr[data-i]'); if (!r) return;
      xemSan = { nguon: 'bang', i: +r.dataset.i }; veBangSan(); veXemSan();
    });
    $('bangSan').addEventListener('dblclick', function (e) {
      var r = e.target.closest('tr[data-i]'); if (r) { var m = kqSan[+r.dataset.i]; chep(L.chuoiSan(m.d, m.buoc)); }
    });
    $('xemSan').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lam]'); if (!b) return;
      var p = pSanXem(); if (!p) return;
      chep(L.chuoiSan(p.d, p.buoc));
    });
    veLoc();
  }

  function veLoc() {
    [].forEach.call($('locD').children, function (c) { c.classList.toggle('on', !!S.san.dk[c.dataset.d]); });
    [].forEach.call($('locA').children, function (c) {
      if (c.dataset.het) c.classList.toggle('on', L.BUOC_SAN.every(function (b) { return S.san.buoc[b]; }));
      else c.classList.toggle('on', !!S.san.buoc[c.dataset.a]);
    });
  }

  function goiYBuoc() {
    var b = L.buocLonNhat(so(S.san.tnD), so(S.san.as), so(S.san.h));
    if (b) { S.san.tnA = String(b); $('tnA').value = S.san.tnA; danhDau($('tnA')); }
  }

  function tinhSan() {
    var As = so(S.san.as), h = so(S.san.h), c = so(S.san.c);
    var dk = L.DK_SAN.filter(function (d) { return S.san.dk[d]; });
    var bc = L.BUOC_SAN.filter(function (b) { return S.san.buoc[b]; });
    kqSan = As > 0 ? L.timThepSan(As, h, null, dk, bc, 20, c) : [];
    if (xemSan.nguon === 'bang') xemSan.i = Math.max(0, Math.min(xemSan.i, kqSan.length - 1));
    veBangSan(); veTN(); veXemSan();
  }

  function veBangSan() {
    var As = so(S.san.as), amax = L.buocToiDaSan(so(S.san.h)), el = $('bangSan');
    if (!(As > 0)) {
      el.innerHTML = '<div class="rong">' + ic('san') + 'Nhập <b>As yêu cầu</b> (cm²/m) ở bảng ① để xem phương án.</div>';
      if (S.trang === 'san') bao('Nhập As yêu cầu > 0 (cm²/m).');
      return;
    }
    if (!kqSan.length) {
      el.innerHTML = '<div class="rong">' + ic('warn') + 'Không có phương án — chọn thêm đường kính lớn hơn hoặc bước nhỏ hơn ở bảng ②.</div>';
      if (S.trang === 'san') bao('Không có phương án.');
      return;
    }
    var maxV = Math.max.apply(null, kqSan.map(function (m) { return m.vuot; })) || 1;
    el.innerHTML = '<div class="khung-bang"><table class="bang"><thead><tr><th style="text-align:left;padding-left:14px">Phương án</th><th>As (cm²/m)</th><th>Vượt</th><th>μ (%)</th><th>Thép (kg/m²)</th></tr></thead><tbody>' +
      kqSan.map(function (m, i) {
        var pt = Math.max(4, m.vuot / maxV * 100);
        return '<tr data-i="' + i + '" class="' + (xemSan.nguon === 'bang' && xemSan.i === i ? 'sel' : '') + '">' +
          '<td class="pa">' + L.chuoiSan(m.d, m.buoc) + (m.buoc > amax ? '<span class="tag" title="Bước lớn hơn bước tối đa ' + amax + ' mm">a &gt; ' + amax + '</span>' : '') + '</td>' +
          '<td class="num">' + m.as.toFixed(2) + '</td>' +
          '<td><span class="vb' + (m.vuot > 25 ? ' cao' : '') + '"><i><b style="width:' + pt + '%"></b></i><span class="num">+' + m.vuot.toFixed(1) + '%</span></span></td>' +
          '<td class="num">' + g(m.mu, 2) + '</td><td class="num">' + m.kl.toFixed(2) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    if (S.trang === 'san') bao(kqSan.length + ' phương án · nháy đúp một dòng để sao chép.');
  }

  function veTN() {
    var d = so(S.san.tnD), a = so(S.san.tnA), el = $('tnKq');
    if (!d || !(a > 0)) { el.className = 'kq'; el.innerHTML = '<small>Nhập bước a &gt; 0</small>'; return; }
    var v = L.asM(d, a), h0 = L.h0San(d, so(S.san.h), null, so(S.san.c)), yc = so(S.san.as);
    var h = '<span class="to num">Ø' + d + 'a' + a + ' → As = ' + v.toFixed(2) + ' cm²/m</span><br>';
    if (h0) h += '<small class="num">h0 = ' + h0.toFixed(0) + ' mm · μ = ' + L.muySan(v, h0).toFixed(2) + '%</small> ';
    var cls = 'kq';
    if (yc > 0) {
      var dat = v >= yc; cls += dat ? ' dat' : ' thieu';
      h += '<span class="dg">' + (dat ? '≥' : '<') + ' yêu cầu (' + ((v / yc - 1) * 100 >= 0 ? '+' : '') + ((v / yc - 1) * 100).toFixed(1) + '%)</span>';
    }
    el.className = cls; el.innerHTML = h;
  }

  function pSanXem() {
    if (xemSan.nguon === 'tn') {
      var d = so(S.san.tnD), a = so(S.san.tnA);
      if (!d || !(a > 0)) return null;
      var v = L.asM(d, a), h0 = L.h0San(d, so(S.san.h), null, so(S.san.c)), yc = so(S.san.as);
      return { d: d, buoc: a, as: v, vuot: yc > 0 ? (v / yc - 1) * 100 : null, kl: L.kl1(d) * 1000 / a, mu: L.muySan(v, h0), h0: h0, tn: true };
    }
    return kqSan[xemSan.i] || null;
  }

  function veXemSan() {
    var p = pSanXem(), el = $('xemSan');
    if (!p) { el.innerHTML = '<div class="rong">' + ic('san') + 'Chọn một phương án ở bảng ③ hoặc dùng ô Kiểm nhanh để xem mặt cắt.</div>'; return; }
    var h = so(S.san.h), c = so(S.san.c), amax = L.buocToiDaSan(h), yc = so(S.san.as);
    var nguon = p.tn ? '<span class="nguon tu">Kiểm nhanh</span>' : '<span class="nguon">Phương án #' + (xemSan.i + 1) + '</span>';
    var vuot = p.vuot == null ? '' : ' <i class="' + (p.vuot < 0 ? 'am' : '') + '">(' + (p.vuot >= 0 ? '+' : '') + p.vuot.toFixed(1) + '%)</i>';
    var s = '<div class="xem-dau">' + nguon + '<div class="lon">' + L.chuoiSan(p.d, p.buoc) + ' &nbsp;<span class="num">As = ' + p.as.toFixed(2) + ' cm²/m</span>' + vuot + '</div>' +
      '<div class="phu num">' + (1000 / p.buoc).toFixed(1) + ' thanh/m · ' + p.kl.toFixed(2) + ' kg/m²' + (p.h0 ? ' · h0 = <b>' + p.h0.toFixed(0) + '</b> mm' : '') + '</div></div>';
    if (h > 0 && c != null && c >= 0 && h > c + p.d) s += '<div class="hinh">' + svgSan(p.d, p.buoc, h, c) + '</div>';
    var ds = [];
    if (yc > 0) ds.push(p.as >= yc ? ['ok', 'As = ' + p.as.toFixed(2) + ' ≥ ' + yc + ' cm²/m', 'đủ thép'] : ['err', 'As = ' + p.as.toFixed(2) + ' < ' + yc + ' cm²/m', 'thiếu thép']);
    ds.push(p.buoc <= amax ? ['ok', 'Bước a = ' + p.buoc + ' mm', '≤ amax = ' + amax + ' mm'] : ['warn', 'Bước a = ' + p.buoc + ' mm', '> amax = ' + amax + ' mm (h ≤ 150: 200; h > 150: 1,5h)']);
    if (p.mu != null) ds.push(p.mu >= 0.1 ? ['ok', 'Hàm lượng μ = ' + p.mu.toFixed(2) + '%', '≥ μmin = 0,1%'] : ['warn', 'Hàm lượng μ = ' + p.mu.toFixed(2) + '%', '< μmin = 0,1%']);
    s += '<div class="kiem" style="margin-top:6px">' + ds.map(function (x) {
      return '<div class="kd ' + x[0] + '"><span class="dau">' + ic(x[0]) + '</span><span class="m num">' + x[1] + '</span><span class="g">' + x[2] + '</span></div>';
    }).join('') + '</div>';
    s += '<div class="hang-nut"><button class="btn pri" data-lam="chep">' + ic('chep') + 'Sao chép ' + L.chuoiSan(p.d, p.buoc) + '</button></div>';
    el.innerHTML = s;
  }

  function svgSan(d, a, h, c) {
    // sơ đồ: chiều ngang 1000 mm theo tỉ lệ, chiều dày phóng to cho dễ nhìn (ghi kích thước thật)
    var tl = 0.38, x0 = 50, y0 = 34, bw = 1000 * tl, k = Math.min(1.1, Math.max(0.55, 110 / h)), bh = h * k;
    var W = x0 + bw + 50, Ht = y0 + bh + 44;
    var s = '<svg viewBox="0 0 ' + W + ' ' + Ht.toFixed(0) + '" width="100%" style="max-width:' + (W * 1.3).toFixed(0) + 'px" font-family="Be Vietnam Pro,Segoe UI,sans-serif">' + defs('S');
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="#F5F8FC"/>';
    s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '" fill="url(#htS)" stroke="#2F5F9E" stroke-width="1.8"/>';
    var y = y0 + (h - c - d / 2) * k, r = Math.max(3.2, d * k / 2), xs = [];
    for (var x = a / 2; x < 1000; x += a) xs.push(x0 + x * tl);
    xs.forEach(function (cx) { s += '<circle cx="' + cx.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="url(#rgS)" stroke="#0C3C73" stroke-width=".8"/>'; });
    if (xs.length > 1) s += kt(xs[0], y0 - 12, xs[1], y0 - 12, 'a = ' + a, '#1767D8', -6);
    s += kt(x0, y0 + bh + 16, x0 + bw, y0 + bh + 16, 'b = 1000 mm');
    s += kt(x0 + bw + 16, y0, x0 + bw + 16, y0 + bh, 'h = ' + h, null, 13);
    s += kt(x0 - 14, y + r, x0 - 14, y0 + bh, '', '#7A8BA3');
    s += '<text x="' + (x0 - 20) + '" y="' + (y0 + bh - 2) + '" text-anchor="end" fill="#7A8BA3" font-size="10.5">c = ' + c + '</text>';
    return s + '</svg>';
  }

  /* ================================================================ VẬT LIỆU */
  // đơn vị ứng suất cho bảng vật liệu: hệ số nhân từ MPa (T, kG là lực, g = 9,80665)
  var VL_DV = [['MPa', 1, 'MPa'], ['kN/m2', 1000, 'kN/m²'], ['T/m2', 1000 / 9.80665, 'T/m²'], ['kG/cm2', 1e6 / 98066.5, 'kG/cm²']];
  function vlHs() { var d = VL_DV.filter(function (x) { return x[0] === S.vlDv; })[0] || VL_DV[0]; return d; }
  function vlSo(v) {
    var d = vlHs(), x = v * d[1];
    if (d[0] === 'MPa') return String(v);
    if (Math.abs(x) >= 1000) return Math.round(x).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
    return String(+x.toPrecision(4));
  }
  function dungVatLieu() {
    ['vlDv1', 'vlDv2'].forEach(function (id) {
      $(id).innerHTML = '<span class="nhan-dv">Đơn vị</span>' + VL_DV.map(function (d) { return '<button class="chip" data-dv="' + d[0] + '">' + d[2] + '</button>'; }).join('');
      $(id).onclick = function (e) { var c = e.target.closest('[data-dv]'); if (!c) return; S.vlDv = c.dataset.dv; luu(); veVatLieu(); };
    });
    $('bangBT').addEventListener('click', function (e) {
      var r = e.target.closest('tr[data-i]'); if (!r) return;
      var x = L.BE_TONG[+r.dataset.i];
      var u = ' ' + vlHs()[2];
      chep(x[0] + ' (' + x[1] + '): Rb = ' + vlSo(x[2]) + u + ', Rbt = ' + vlSo(x[3]) + u + ', Eb = ' + vlSo(x[4]) + u, x[0] + ' (' + x[1] + ')');
    });
    $('bangCT').addEventListener('click', function (e) {
      var r = e.target.closest('tr[data-i]'); if (!r) return;
      var x = L.COT_THEP[+r.dataset.i];
      var u = ' ' + vlHs()[2];
      chep(x[0] + ': Rs = ' + vlSo(x[1]) + u + ', Rsc = ' + vlSo(x[2]) + (x[5] ? ' (' + vlSo(x[5]) + ' khi tác dụng ngắn hạn)' : '') + u + ', Rsw = ' + vlSo(x[3]) + u + ', Es = ' + vlSo(x[4]) + u + ', ξR = ' + xiR(x).toFixed(3) + ', αR = ' + (xiR(x) * (1 - xiR(x) / 2)).toFixed(3), x[0]);
    });
    veVatLieu();
  }
  function veVatLieu() {
    var q = '';
    function khop() { return false; }
    var u = vlHs()[2], mpa = S.vlDv === 'MPa';
    ['vlDv1', 'vlDv2'].forEach(function (id) { [].forEach.call($(id).querySelectorAll('.chip'), function (c) { c.classList.toggle('on', c.dataset.dv === vlHs()[0]); }); });
    $('bangBT').innerHTML = '<thead><tr><th>STT</th><th>Cấp bền</th><th title="Mác tương đương — tham khảo, không thuộc TCVN 5574:2018">Mác ≈</th><th>Rb<br><small>' + u + '</small></th><th>Rbt<br><small>' + u + '</small></th><th>Eb<br><small>' + u + '</small></th></tr></thead><tbody>' +
      L.BE_TONG.map(function (x, i) {
        return '<tr data-i="' + i + '" style="cursor:pointer" class="' + (khop(x) ? 'sang' : '') + '"><td>' + (i + 1) + '</td><td class="ten">' + x[0] + '</td><td>' + x[1] + '</td><td class="num">' + vlSo(x[2]) + '</td><td class="num">' + (mpa ? x[3].toFixed(2).replace(/0$/, '') : vlSo(x[3])) + '</td><td class="num">' + vlSo(x[4]) + '</td></tr>';
      }).join('') + '</tbody>';
    $('bangCT').innerHTML = '<thead><tr><th>STT</th><th>Loại thép</th><th>Rs<br><small>' + u + '</small></th><th>Rsc<br><small>' + u + '</small></th><th>Rsw<br><small>' + u + '</small></th><th>Es<br><small>' + u + '</small></th><th>ξ<sub>R</sub></th><th>α<sub>R</sub></th></tr></thead><tbody>' +
      L.COT_THEP.map(function (x, i) {
        return '<tr data-i="' + i + '" style="cursor:pointer" class="' + (q && boDau(x[0]).indexOf(q) >= 0 ? 'sang' : '') + '"><td>' + (i + 1) + '</td><td class="ten">' + x[0] + '</td><td class="num">' + vlSo(x[1]) + '</td><td class="num">' + vlSo(x[2]) + (x[5] ? ' <small>(' + vlSo(x[5]) + ')</small>' : '') + '</td><td class="num">' + vlSo(x[3]) + '</td><td class="num">' + vlSo(x[4]) + '</td><td class="num r">' + xiR(x).toFixed(3) + '</td><td class="num r">' + (xiR(x) * (1 - xiR(x) / 2)).toFixed(3) + '</td></tr>';
      }).join('') + '</tbody>';
  }
  // TCVN 5574:2018: ξR = 0,8 / (1 + εs,el / εb2), εs,el = Rs/Es, εb2 = 0,0035; αR = ξR(1 − ξR/2)
  function xiR(x) { return 0.8 / (1 + x[1] / x[4] / 0.0035); }

  /* ================================================================ BẢNG DIỆN TÍCH THÉP */
  var BT_D = L.DK_O.concat([36]), BT_N = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  var BT_SD = [6, 8, 10, 12, 14, 16], BT_SA = [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 250];
  function dungBangThep() {
    noi('btAs', S.bt, 'as', veBangThep);
    noi('btAsS', S.bt, 'asS', veBangThep);
    ['bangThep', 'bangThepSan'].forEach(function (id) {
      var t = $(id);
      t.addEventListener('mouseover', function (e) {
        var td = e.target.closest('td'); boSang(t);
        if (!td || td.cellIndex === 0 || td.classList.contains('kg')) return;
        td.classList.add('o-sang'); td.parentNode.classList.add('hang-sang');
        [].forEach.call(t.rows, function (r) { var o = r.cells[td.cellIndex]; if (o && o !== td && r.parentNode.tagName === 'TBODY') o.classList.add('cot-sang'); });
      });
      t.addEventListener('mouseleave', function () { boSang(t); });
      t.addEventListener('click', function (e) {
        var td = e.target.closest('td[data-c]'); if (td) chep(td.dataset.c);
      });
    });
    veBangThep();
  }
  function boSang(t) {
    t.querySelectorAll('.o-sang,.cot-sang,.hang-sang').forEach(function (x) { x.classList.remove('o-sang', 'cot-sang', 'hang-sang'); });
  }
  function veBangThep() {
    var yc = so(S.bt.as), ycS = so(S.bt.asS);
    $('bangThep').innerHTML = '<thead><tr><th>Ø (mm)</th>' + BT_N.map(function (n) { return '<th>' + n + ' thanh</th>'; }).join('') + '<th>kg/m</th></tr></thead><tbody>' +
      BT_D.map(function (d) {
        var dau = true;
        return '<tr><td>Ø' + d + '</td>' + BT_N.map(function (n) {
          var v = n * L.dt1(d), dat = yc > 0 && v >= yc, cls = dat && dau ? 'dat' : '';
          if (dat) dau = false;
          return '<td class="num ' + cls + '" data-c="' + n + 'Ø' + d + ' = ' + v.toFixed(2) + ' cm²" title="' + n + 'Ø' + d + '">' + v.toFixed(2) + '</td>';
        }).join('') + '<td class="num kg">' + L.kl1(d).toFixed(3) + '</td></tr>';
      }).join('') + '</tbody>';
    $('bangThepSan').innerHTML = '<thead><tr><th>Ø (mm)</th>' + BT_SA.map(function (a) { return '<th>a' + a + '</th>'; }).join('') + '</tr></thead><tbody>' +
      BT_SD.map(function (d) {
        var cuoi = -1;
        BT_SA.forEach(function (a, j) { if (ycS > 0 && L.asM(d, a) >= ycS) cuoi = j; });
        return '<tr><td>Ø' + d + '</td>' + BT_SA.map(function (a, j) {
          var v = L.asM(d, a);
          return '<td class="num ' + (j === cuoi ? 'dat' : '') + '" data-c="Ø' + d + 'a' + a + ' = ' + v.toFixed(2) + ' cm²/m" title="Ø' + d + 'a' + a + '">' + v.toFixed(2) + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody>';
  }

  /* ================================================================ ĐỔI ĐƠN VỊ */
  function dungDonVi() {
    $('dvNhom').innerHTML = L.NHOM_DON_VI.map(function (n, i) { return '<button class="chip" data-i="' + i + '">' + n.ten + '</button>'; }).join('');
    $('dvNhom').onclick = function (e) {
      var c = e.target.closest('.chip'); if (!c) return;
      S.dv.nhom = +c.dataset.i;
      var dv = L.NHOM_DON_VI[S.dv.nhom].dv;
      S.dv.tu = dv[0][0]; S.dv.sang = dv[1][0];
      luu(); veChonDV(); doiDV();
    };
    noi('dvGt', S.dv, 'gt', doiDV);
    $('dvTu').onchange = function () { S.dv.tu = this.value; luu(); doiDV(); };
    $('dvSang').onchange = function () { S.dv.sang = this.value; luu(); doiDV(); };
    $('dvDao').onclick = function () { var t = S.dv.tu; S.dv.tu = S.dv.sang; S.dv.sang = t; veChonDV(); luu(); doiDV(); };
    $('dvChep').onclick = function () { var v = $('dvKq').dataset.v; if (v) chep(v); };
    $('dvDs').onclick = function (e) { var b = e.target.closest('button'); if (b) chep(b.dataset.v + ' ' + b.dataset.u); };
    if (!L.NHOM_DON_VI[S.dv.nhom]) S.dv.nhom = 0;
    veChonDV(); doiDV();
  }
  function veChonDV() {
    var dv = L.NHOM_DON_VI[S.dv.nhom].dv;
    [].forEach.call($('dvNhom').children, function (c, i) { c.classList.toggle('on', i === S.dv.nhom); });
    var op = dv.map(function (x) { return '<option>' + x[0] + '</option>'; }).join('');
    $('dvTu').innerHTML = op; $('dvSang').innerHTML = op;
    var ten = dv.map(function (x) { return x[0]; });
    if (ten.indexOf(S.dv.tu) < 0) S.dv.tu = ten[0];
    if (ten.indexOf(S.dv.sang) < 0) S.dv.sang = ten[1];
    $('dvTu').value = S.dv.tu; $('dvSang').value = S.dv.sang;
  }
  function doiDV() {
    var v = so(S.dv.gt), k = $('dvKq'), n = S.dv.nhom;
    if (v == null) {
      k.className = 'kq-lon cho'; k.querySelector('.v').textContent = 'Nhập giá trị'; k.dataset.v = ''; $('dvDs').innerHTML = ''; return;
    }
    var r = L.dinhDang(L.doiDonVi(v, n, S.dv.tu, S.dv.sang));
    k.className = 'kq-lon'; k.dataset.v = r + ' ' + S.dv.sang;
    k.querySelector('.v').innerHTML = '<span class="num">' + esc(r) + '</span> <small>' + esc(S.dv.sang) + '</small>';
    $('dvDs').innerHTML = L.NHOM_DON_VI[n].dv.map(function (x) {
      var y = L.dinhDang(L.doiDonVi(v, n, S.dv.tu, x[0]));
      return '<button class="' + (x[0] === S.dv.sang ? 'la' : '') + '" data-v="' + esc(y) + '" data-u="' + x[0] + '"><b class="num">' + esc(y) + '</b><span>' + x[0] + '</span></button>';
    }).join('');
    if (S.trang === 'donvi') bao(S.dv.gt + ' ' + S.dv.tu + ' = ' + r + ' ' + S.dv.sang);
  }

  /* ================================================================ NỘI SUY */
  var N1 = ['x1', 'y1', 'x2', 'y2', 'x'], N2 = ['x1', 'x2', 'y1', 'y2', 'f11', 'f21', 'f12', 'f22', 'x', 'y'];
  function dungNoiSuy() {
    N1.forEach(function (t) { noi('n1' + t, S.ns1, t, ns1); });
    N2.forEach(function (t) { noi('n2' + t, S.ns2, t, ns2); });
    document.querySelectorAll('[data-chep]').forEach(function (b) {
      b.onclick = function () { chep($(b.dataset.chep).dataset.v || ''); };
    });
    ns1(); ns2();
  }
  function datKq(id, v, loi, cho) {
    var k = $(id);
    if (cho) { k.className = 'kq-lon cho'; k.querySelector('.v').textContent = cho; k.dataset.v = ''; return; }
    if (loi) { k.className = 'kq-lon loi'; k.querySelector('.v').textContent = loi; k.dataset.v = ''; return; }
    var s = L.dinhDang(+v.toPrecision(10));
    k.className = 'kq-lon'; k.dataset.v = s;
    k.querySelector('.v').innerHTML = '<span class="num">' + esc(s) + '</span>';
  }
  function ns1() {
    var v = N1.map(function (t) { return so(S.ns1[t]); });
    $('ns1Ve').innerHTML = '';
    if (v.some(function (x) { return x == null; })) { datKq('ns1Kq', 0, null, 'Nhập đủ 5 số'); return; }
    try {
      var y = L.noiSuy1(v[0], v[1], v[2], v[3], v[4]);
      datKq('ns1Kq', y);
      $('ns1Ve').innerHTML = svgNs1(v[0], v[1], v[2], v[3], v[4], y);
    } catch (e) { datKq('ns1Kq', 0, 'Lỗi: ' + e.message); }
  }
  function ns2() {
    var v = N2.map(function (t) { return so(S.ns2[t]); });
    if (v.some(function (x) { return x == null; })) { datKq('ns2Kq', 0, null, 'Nhập đủ 10 số'); return; }
    try { datKq('ns2Kq', L.noiSuy2.apply(null, v)); } catch (e) { datKq('ns2Kq', 0, 'Lỗi: ' + e.message); }
  }
  function svgNs1(x1, y1, x2, y2, x, y) {
    var xs = [x1, x2, x], ys = [y1, y2, y];
    var xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs), ya = Math.min.apply(null, ys), yb = Math.max.apply(null, ys);
    if (xb === xa) xb = xa + 1; if (yb === ya) yb = ya + 1;
    var W = 420, H = 150, p = 26;
    function X(v) { return p + (v - xa) / (xb - xa) * (W - 2 * p); }
    function Y(v) { return H - p + 6 - (v - ya) / (yb - ya) * (H - 2 * p); }
    var trong = x < Math.min(x1, x2) || x > Math.max(x1, x2);
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" font-family="Be Vietnam Pro,Segoe UI,sans-serif" font-size="11">';
    s += '<line x1="' + p + '" y1="' + (H - p + 6) + '" x2="' + (W - 8) + '" y2="' + (H - p + 6) + '" stroke="#CBD6E4"/>';
    s += '<line x1="' + X(x1) + '" y1="' + Y(y1) + '" x2="' + X(x2) + '" y2="' + Y(y2) + '" stroke="#1767D8" stroke-width="2"/>';
    if (trong) s += '<line x1="' + X(Math.min(x1, x2, x) === x ? x : x1) + '" y1="' + Y(Math.min(x1, x2, x) === x ? y : y1) + '" x2="' + X(Math.max(x1, x2, x) === x ? x : x2) + '" y2="' + Y(Math.max(x1, x2, x) === x ? y : y2) + '" stroke="#1767D8" stroke-dasharray="4 3"/>';
    s += '<line x1="' + X(x) + '" y1="' + Y(y) + '" x2="' + X(x) + '" y2="' + (H - p + 6) + '" stroke="#12925A" stroke-dasharray="3 3"/>';
    [[x1, y1, '1'], [x2, y2, '2']].forEach(function (q) { s += '<circle cx="' + X(q[0]) + '" cy="' + Y(q[1]) + '" r="4" fill="#fff" stroke="#1767D8" stroke-width="2"/>'; });
    s += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="5" fill="#12925A"/>';
    s += '<text x="' + X(x) + '" y="' + (Y(y) - 9) + '" text-anchor="middle" fill="#12925A" font-weight="700">y = ' + L.dinhDang(+y.toPrecision(6)) + '</text>';
    s += '<text x="' + X(x) + '" y="' + (H - 4) + '" text-anchor="middle" fill="#66768B">x = ' + L.dinhDang(x) + '</text>';
    if (trong) s += '<text x="' + (W - 8) + '" y="14" text-anchor="end" fill="#B97A00">ngoại suy (x nằm ngoài [x₁, x₂])</text>';
    return s + '</svg>';
  }

  /* ================================================================ ĐIỀU HƯỚNG + TÌM */
  function dungNav() {
    var h = '', nhom = '';
    TRANG.forEach(function (t) {
      if (t.nhom !== nhom) { nhom = t.nhom; if (nhom) h += '<div class="nhom">' + nhom + '</div>'; }
      h += '<button class="navbtn" data-p="' + t.id + '" style="--c:' + (MAU_IC[t.id] || '#8FB0D8') + '">' + ic(t.id) + '<span>' + t.ten + '</span></button>';
    });
    $('nav').innerHTML = h;
    $('nav').onclick = function (e) { var b = e.target.closest('.navbtn'); if (b) moTrang(b.dataset.p); };
    $('tim').addEventListener('input', locNav);
    $('tim').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var b = $('nav').querySelector('.navbtn:not(.an)'); if (b) { moTrang(b.dataset.p); this.value = ''; locNav(); this.blur(); } }
      if (e.key === 'Escape') { this.value = ''; locNav(); this.blur(); }
    });
  }
  function locNav() {
    var q = boDau($('tim').value.trim()), con = 0;
    $('nav').querySelectorAll('.navbtn').forEach(function (b) {
      var t = TRANG.filter(function (x) { return x.id === b.dataset.p; })[0];
      var ok = !q || q.split(/\s+/).every(function (w) { return boDau(t.ten + ' ' + t.mo + ' ' + t.tu + ' ' + t.nhom).indexOf(w) >= 0; });
      b.classList.toggle('an', !ok); if (ok) con++;
    });
    $('nav').querySelectorAll('.nhom').forEach(function (n) {
      var b = n.nextElementSibling, co = false;
      while (b && b.classList.contains('navbtn')) { if (!b.classList.contains('an')) co = true; b = b.nextElementSibling; }
      n.style.display = co ? '' : 'none';
    });
    $('trongTim').style.display = con ? 'none' : 'block';
  }
  /* ================================================================ TRANG CHỦ: ô icon theo nhóm + gần đây + tiếp tục */
  // tên ngắn trên ô Trang chủ (tên đầy đủ vẫn ở thanh bên và tiêu đề trang)
  var NGAN = { taitrong: 'Tải trọng', bangthep: 'Diện tích thép', vatlieu: 'Bê tông – thép', noiluc: 'Biểu đồ M,\u00a0Q', ktvl: 'Cường độ thép', kthan: 'Liên kết hàn', ktbl: 'Bu lông', ktod: 'Ổn định nén' };
  function dungHome() {
    // ô "Cài app" lấp chỗ trống hàng Công cụ — chỉ hiện trên điện thoại, chưa cài
    var CAI = '<button class="ho ho-cai" id="hoCai" title="Cách cài thành ứng dụng" style="--c:#F472B6"><span class="ho-ic"><svg class="i" viewBox="0 0 24 24"><rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M12 7v7.5M9 11.5l3 3 3-3M10.5 18.5h3"/></svg></span><b>Cài app</b></button>';
    var h = '', nhom = '';
    TRANG.forEach(function (t) {
      if (t.id === 'home') return;
      if (t.nhom !== nhom) { if (nhom) h += '</div></div>'; nhom = t.nhom; h += '<div class="hn"><div class="hn-ten">' + esc(nhom) + '</div><div class="hn-luoi">'; }
      h += '<button class="ho" data-p="' + t.id + '" title="' + esc(t.ten + ' — ' + t.mo) + '" style="--c:' + (MAU_IC[t.id] || '#8FB0D8') + '"><span class="ho-ic">' + ic(t.id) + '</span><b>' + esc(NGAN[t.id] || t.ten) + '</b></button>';
    });
    h += CAI;
    h += '</div></div><div class="trong" id="homeTrong" hidden>Không có mục nào khớp. Thử từ khác, ví dụ "dam", "gio", "rb".</div>';
    $('homeLuoi').innerHTML = h;
    $('homeLuoi').onclick = function (e) { var b = e.target.closest('.ho'); if (!b) return; if (b.id === 'hoCai') { if ($('homeCai').hidden || !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) { $('hopHD').classList.add('on'); $('ndHD').scrollTop = 0; } else goiYCai(true); } else moTrang(b.dataset.p); };
    $('homeTim').addEventListener('input', locHome);
    $('homeTim').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var b = $('homeLuoi').querySelector('.ho[data-p]:not([hidden])'); if (b) { this.value = ''; locHome(); this.blur(); moTrang(b.dataset.p); } }
      if (e.key === 'Escape') { this.value = ''; locHome(); }
    });
    $('homeGan').onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) moTrang(b.dataset.p); };
    $('homeCaiNut').onclick = function () { if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) goiYCai(true); else { $('hopHD').classList.add('on'); $('ndHD').scrollTop = 0; } };
    if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) { $('homeCai').hidden = true; var hc = $('hoCai'); hc.title = 'Hướng dẫn sử dụng'; hc.style.setProperty('--c', '#F59E0B'); hc.innerHTML = '<span class="ho-ic"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.4-2.7 4"/><path d="M12 17.6h.01"/></svg></span><b>Hướng dẫn</b>'; }
  }
  function locHome() {
    var q = boDau($('homeTim').value.trim()), con = 0;
    $('hoCai').hidden = !!q;
    $('homeLuoi').querySelectorAll('.ho[data-p]').forEach(function (b) {
      var t = TRANG.filter(function (x) { return x.id === b.dataset.p; })[0];
      var ok = !q || q.split(/\s+/).every(function (w) { return boDau(t.ten + ' ' + t.mo + ' ' + t.tu + ' ' + t.nhom).indexOf(w) >= 0; });
      b.hidden = !ok; if (ok) con++;
    });
    $('homeLuoi').querySelectorAll('.hn').forEach(function (n) { n.hidden = !n.querySelector('.ho[data-p]:not([hidden])'); });
    $('homeTrong').hidden = con > 0;
  }
  function veHome() {
    var gan = (S.gan || []).map(function (id) { return TRANG.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
    $('homeGan').innerHTML = gan.length ? gan.map(function (t) {
      return '<button class="hg" data-p="' + t.id + '" style="--c:' + (MAU_IC[t.id] || '#8FB0D8') + '"><span class="ho-ic">' + ic(t.id) + '</span><span><b>' + esc(t.ten) + '</b><small>' + esc(t.nhom) + '</small></span>' + ic('mui') + '</button>';
    }).join('') : '<div class="trong">Chưa mở mục nào. Bấm một ô bên cạnh để bắt đầu.</div>';
    bao('Bấm một ô để mở · gõ vào ô tìm để lọc nhanh.');
  }
  function moTrang(id) {
    var t = TRANG.filter(function (x) { return x.id === id; })[0] || TRANG[0];
    S.trang = t.id;
    if (t.id !== 'home') { S.gan = [t.id].concat((S.gan || []).filter(function (x) { return x !== t.id; })).slice(0, 5); }
    luu();
    document.querySelectorAll('.page').forEach(function (p) { p.classList.toggle('on', p.id === 'p-' + t.id); });
    $('nav').querySelectorAll('.navbtn').forEach(function (b) { b.classList.toggle('active', b.dataset.p === t.id); });
    $('tieuDe').innerHTML = ic(t.id) + esc(t.ten);
    $('moTa').textContent = t.mo;
    document.title = t.ten + ' — PVA Tra cứu Xây dựng';
    if (location.hash !== '#' + t.id) history.replaceState(null, '', '#' + t.id);
    $('app').classList.remove('mo-menu');
    $('app').classList.toggle('o-home', t.id === 'home');
    $('noi').scrollTop = 0;
    bao('');
    if (t.id === 'dam') veDS(); else if (t.id === 'san') veBangSan(); else if (t.id === 'donvi') doiDV();
    else if (t.id === 'bangthep') bao('Rê chuột để dò hàng/cột · bấm ô để sao chép.');
    else if (t.id === 'vatlieu') bao('Bấm một dòng để sao chép thông số.');
    else if (t.id === 'noiluc' && trangNL) trangNL.ve();
    else if (t.id === 'tinhsan' && trangTS) trangTS.ve();
    else if (t.id === 'tinhdam' && trangTD) trangTD.ve();
    else if (t.id === 'neo' && trangNeo) trangNeo.ve();
    else if (/^kt/.test(t.id) && trangKT) trangKT.ve(t.id);
    else if (t.id === 'home') veHome();
    else if (t.id === 'taitrong' && trangTT) trangTT.ve();
  }

  /* ================================================================ LƯU / MỞ tệp .chon (cùng định dạng ChonThep) */
  function duLieuTep() {
    var dk = {}, sp = {};
    L.DK_SAN.forEach(function (d) { dk[d] = !!S.san.dk[d]; });
    L.BUOC_SAN.forEach(function (b) { sp[b] = !!S.san.buoc[b]; });
    var st = {};
    Object.keys(S.dam.soThanh).forEach(function (d) { if (S.dam.soThanh[d]) st[d] = S.dam.soThanh[d]; });
    return {
      version: '2.0',
      beam: { as: S.dam.as, B: S.dam.B, H: S.dam.H, c: S.dam.c, vuot: S.dam.vuot, so_thanh: st },
      slab: { as: S.san.as, h: S.san.h, c: S.san.c, phi_vars: dk, spacing_vars: sp },
      // phần riêng của PVA Tra cứu XD: số liệu mọi trang (F3 ChonThep bỏ qua khoá này)
      tracuuxd: { phien_ban: VERSION, du_lieu: (function () { var x = JSON.parse(JSON.stringify(S)); delete x.trang; delete x.gan; return x; })() }
    };
  }
  function napTep(data) {
    // tệp lưu từ Tra cứu XD: nạp số liệu mọi trang rồi tải lại để các trang tự dựng lại
    if (data && data.tracuuxd && data.tracuuxd.du_lieu && typeof data.tracuuxd.du_lieu === 'object') {
      var moi = macDinh(), cu = data.tracuuxd.du_lieu;
      tron(moi, cu); moi.trang = S.trang; moi.gan = S.gan || [];
      try { localStorage.setItem(KHOA, JSON.stringify(moi)); sessionStorage.setItem('pva_tcxd_bao', 'Đã mở tệp: số liệu mọi trang (dầm, sàn, tải trọng…)'); } catch (e) { }
      location.reload();
      return;
    }
    var bd = data.beam || {}, sd = data.slab || {};
    var As = bd.as == null ? '' : String(bd.as);
    if (bd.unit === 'mm²' && so(As) != null) As = String(+(so(As) / 100).toPrecision(6));
    S.dam.as = As;
    [['B', 'B'], ['H', 'H'], ['c', 'c' in bd ? 'c' : 'a'], ['vuot', 'vuot']].forEach(function (p) { if (p[1] in bd) S.dam[p[0]] = String(bd[p[1]]); });
    S.dam.soThanh = {};
    Object.keys(bd.so_thanh || {}).forEach(function (d) { var n = parseInt(bd.so_thanh[d], 10); if (n > 0) S.dam.soThanh[d] = n; });
    var Ass = sd.as == null ? '' : String(sd.as);
    if (sd.unit === 'mm²/m' && so(Ass) != null) Ass = String(+(so(Ass) / 100).toPrecision(6));
    S.san.as = Ass;
    if ('h' in sd) S.san.h = String(sd.h);
    if ('c' in sd) S.san.c = String(sd.c);
    Object.keys(sd.phi_vars || {}).forEach(function (k) { if (L.DK_SAN.indexOf(+k) >= 0) S.san.dk[k] = !!sd.phi_vars[k]; });
    Object.keys(sd.spacing_vars || {}).forEach(function (k) { if (L.BUOC_SAN.indexOf(+k) >= 0) S.san.buoc[k] = !!sd.spacing_vars[k]; });
    luu();
    [['dAs', S.dam.as], ['dB', S.dam.B], ['dH', S.dam.H], ['dC', S.dam.c], ['dV', S.dam.vuot], ['sAs', S.san.as], ['sH', S.san.h], ['sC', S.san.c]]
      .forEach(function (p) { $(p[0]).value = p[1]; danhDau($(p[0])); });
    xem = L.tuDem(S.dam.soThanh).bars.length ? { nguon: 'tu' } : { nguon: 'goiy', i: 0 };
    xemSan = { nguon: 'bang', i: 0 };
    veMauTD(); veLoc(); tinhDam(); tinhSan();
  }
  /* ================================================================ HƯỚNG DẪN */
  var HD_CAI = '<div class="cai-app"><div class="cai-dau">📲 Cài thành ứng dụng trên điện thoại</div>' +
    '<p class="cai-da" hidden>✅ Bạn đang mở bản đã cài — biểu tượng nằm trên màn hình chính, dùng được cả khi không có mạng.</p>' +
    '<button class="btn pri" id="nutCai" hidden>Cài ngay trên máy này</button>' +
    '<div class="cai-2"><div><b>iPhone, iPad</b> (mở bằng <b>Safari</b>)<ol><li>Bấm nút <b>Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới.</li><li>Kéo xuống, chọn <b>Thêm vào MH chính</b>.</li><li>Bấm <b>Thêm</b> — biểu tượng PVA Tra cứu XD hiện trên màn hình chính.</li></ol></div>' +
    '<div><b>Android</b> (mở bằng <b>Chrome</b>)<ol><li>Bấm <b>⋮</b> ở góc trên bên phải.</li><li>Chọn <b>Cài đặt ứng dụng</b> (hoặc <b>Thêm vào màn hình chính</b>).</li><li>Bấm <b>Cài đặt</b> — app mở toàn màn hình như ứng dụng thường.</li></ol></div></div>' +
    '<p class="cai-ghi">Máy tính: Chrome/Edge bấm biểu tượng cài ở cuối thanh địa chỉ. Đã cài vẫn tự cập nhật bản mới khi có mạng; tra cứu được cả khi mất mạng.</p></div>';
  var HD = HD_CAI + '<h3>' + ic('home') + 'Trang chủ</h3><ul><li>Mở app là vào Trang chủ: bấm một ô để vào mục cần dùng, hoặc gõ vào ô tìm (vd. "dầm", "gió", "Rb") rồi Enter. Máy tính có thêm <b>Dùng gần đây</b> (5 mục mở gần nhất). Trên điện thoại, nút <b>ngôi nhà</b> trên thanh đầu trang luôn hiện để về nhanh Trang chủ.</li></ul>' +
    '<p>Số liệu tự lưu trên máy này — mở lại app vẫn còn. Ô số gõ dấu phẩy sẽ tự thành dấu chấm. Gõ vào ô <b>Tìm</b> (Ctrl K) để nhảy nhanh tới mục cần tra.</p>' +
    '<h3>' + ic('dam') + 'Chọn thép dầm</h3><ul>' +
    '<li>Nhập <b>As yêu cầu</b> (cm²), B, H, lớp bảo vệ c (tới mặt thanh) và % vượt cho phép — tổ hợp hiện ngay, không cần bấm nút.</li>' +
    '<li>Tổ hợp đã lọc theo cấu tạo TCVN 5574:2018, xếp ưu tiên: không cảnh báo → ít loại đường kính → sát As yêu cầu. Nhãn <b>cảnh báo</b>: đạt nhưng hàm lượng μ ngoài 0,1–2,5% hoặc quá 2 hàng.</li>' +
    '<li>Bảng ③ tự ghép: bấm ô +1 thanh, bấm nút đỏ hoặc chuột phải −1. <b>Lấy từ gợi ý</b> chép tổ hợp đang xem vào bảng để sửa tiếp.</li>' +
    '<li>Hình ④ vẽ đúng tỉ lệ: a = khoảng cách mép chịu kéo tới trọng tâm thép, h0 = H − a. Bảng ⑤ kiểm Ø max ≤ B/10, μ, số hàng, số thanh/hàng, khoảng hở (≥ max(Ø, 25) mm cho 2 hàng dưới, ≥ max(Ø, 50) từ hàng 3), đối xứng.</li></ul>' +
    '<h3>' + ic('san') + 'Chọn thép sàn</h3><ul>' +
    '<li>Nhập As (cm²/m), chiều dày h, lớp bảo vệ c. Chọn đường kính, bước ở bảng ② — bảng ③ liệt kê phương án As ≥ yêu cầu, dư ít nhất lên trước; nháy đúp để sao chép.</li>' +
    '<li><b>Kiểm nhanh</b>: chọn Ø, bước a tự nhảy về bước thưa nhất vẫn đủ thép; sửa a để thử phương án khác.</li>' +
    '<li>Bước tối đa: 200 mm khi h ≤ 150; 1,5h khi h &gt; 150. μ tính với h0 = h − c − Ø/2 trên dải 1 m.</li></ul>' +
    '<h3>' + ic('tinhsan') + 'Tính thép sàn</h3><ul>' +
    '<li>Nhập l₁, l₂ (m), chiều dày h, lớp bảo vệ c (mm), tĩnh tải và hoạt tải tính toán (kN/m²); chọn bê tông, thép Ø ≤ 8 và Ø &gt; 8. Kết quả hiện ngay.</li>' +
    '<li>l₂/l₁ &lt; 2: bản kê 4 cạnh, chọn 1 trong 11 sơ đồ, hệ số α₁, α₂, β₁, β₂ nội suy theo l₂/l₁; M₁ = α₁·P, M₂ = α₂·P, M<sub>I</sub> = −β₁·P, M<sub>II</sub> = −β₂·P với P = q·l₁·l₂. l₂/l₁ ≥ 2: bản loại dầm, chọn 1 trong 3 sơ đồ dầm. Bỏ chọn <b>Tự phân loại</b> để tự quyết loại bản.</li>' +
    '<li>Thép tính cho dải 1 m: tự chọn Ø nhỏ nhất đủ As với bước 80 – 200 mm (h &gt; 150: tới 1,5h); muốn dùng Ø khác thì chọn ở ô Ø của dòng đó. Lớp thép phương l₂ nằm trong lớp phương l₁ nên h₀ nhỏ hơn.</li>' +
    '<li><b>Thêm vào bảng</b> lưu ô đang tính (trùng tên thì ghi đè); bấm một dòng để nạp lại, <b>Chép bảng</b> để dán sang Excel. Kết quả giống phần mềm RCSc/TTS.</li></ul>' +
    '<h3>' + ic('tinhdam') + 'Tính thép dầm</h3><ul>' +
    '<li>Chọn tiết diện <b>Chữ nhật</b> hoặc <b>Chữ T</b> và dấu mômen: <b>M⁺</b> nhịp (thớ dưới chịu kéo, cánh chữ T chịu nén) hay <b>M⁻</b> gối (thớ trên chịu kéo — cánh nằm vùng kéo nên tính như chữ nhật b × h₀). Nhập b, h, c (tới mặt thanh), M (kN·m), Q (kN), bê tông, thép dọc, thép đai.</li>' +
    '<li>Bảng ②: số thanh × Ø cho lớp 1 và lớp 2; a = trọng tâm thép Σ(Aᵢ·aᵢ)/ΣAᵢ, h₀ = h − a. Kết quả: αm = M/(R<sub>b</sub>bh₀²), ξ = 1 − √(1 − 2αm), A<sub>s</sub> = ξR<sub>b</sub>bh₀/R<sub>s</sub> ≥ 0,1%·bh₀; chữ T so M với M<sub>f</sub> = R<sub>b</sub>b<sub>f</sub>h<sub>f</sub>(h₀ − h<sub>f</sub>/2). αm &gt; αR: tự tính <b>cốt kép</b> với x = ξR·h₀: A<sub>s</sub>′ = (M − αR·R<sub>b</sub>bh₀²)/(R<sub>sc</sub>(h₀ − a′)), A<sub>s</sub> = (ξR·R<sub>b</sub>bh₀ + R<sub>sc</sub>A<sub>s</sub>′)/R<sub>s</sub> (chữ T trục qua sườn cộng thêm phần cánh); nhập thép chịu nén ở hàng <b>Thép chịu nén</b> (a′ = c + Ø/2) hoặc bấm gợi ý.</li>' +
    '<li>Bấm một <b>gợi ý</b> (số thanh ít nhất đủ As cho mỗi Ø) để đặt vào lớp 1; nút <b>Chọn tổ hợp thép</b> đưa As, b, h, c sang trang Chọn thép dầm để ghép nhiều loại Ø và kiểm cấu tạo.</li>' +
    '<li>Cắt (8.1.3.3): Q<sub>b</sub> = 1,5R<sub>bt</sub>bh₀²/c, Q<sub>sw</sub> = 0,75q<sub>sw</sub>c, c lấy theo c₀ trong khoảng 0,5h₀ … 2h₀; Q &lt; 0,5R<sub>bt</sub>bh₀ → đai cấu tạo; kiểm Q &lt; 0,3R<sub>b</sub>bh₀. Kết quả giống phần mềm RCBc-V (PM5).</li></ul>' +
    '<h3>' + ic('neo') + 'Neo &amp; nối thép</h3><ul>' +
    '<li>Chọn bê tông, thép, Ø và thép chịu kéo hay nén. L<sub>0,an</sub> = R<sub>s</sub>·d/(4R<sub>bond</sub>), R<sub>bond</sub> = η₁η₂R<sub>bt</sub> (η₁: trơn 1,5 · kéo nguội có gân 2,0 · cán nóng có gân 2,5; η₂ = 1 khi Ø ≤ 32, 0,9 khi Ø ≥ 36).</li>' +
    '<li>Neo L<sub>an</sub> = α·L<sub>0,an</sub>·A<sub>s,cal</sub>/A<sub>s,ef</sub> (α = 1 kéo, 0,75 nén) ≥ max(0,3L<sub>0,an</sub>; 15d; 200). Nối chồng L<sub>lap</sub> (α = 1,2 kéo khi ≤ 50 % thanh nối, 2,0 khi 100 %, nội suy; 0,9 nén) ≥ max(0,4αL<sub>0,an</sub>; 20d; 250). Kết quả lấy tròn lên 10 mm.</li>' +
    '<li>Bảng tra nhanh cho mọi Ø theo vật liệu đang chọn (đổi mm ↔ theo d); bấm một dòng để xem chi tiết. Thẻ ③: lớp bảo vệ tối thiểu (Bảng 19) và khoảng hở giữa các thanh (10.3.2).</li></ul>' +
    '<h3>' + ic('ktvl') + 'Kết cấu thép (TCVN 5575:2024)</h3><ul>' +
    '<li><b>Cường độ thép</b>: chọn mác (thép theo TCVN γ<sub>m</sub> = 1,05; thép nước ngoài SS400, Q235, Q345, A36… γ<sub>m</sub> = 1,10) và chiều dày t → f<sub>y</sub>, f<sub>u</sub>, f<sub>yd</sub> = f<sub>y</sub>/γ<sub>m</sub>, f<sub>v</sub> = 0,58f<sub>y</sub>/γ<sub>m</sub>, ép mặt (Bảng 2, 3, Phụ lục B, M); kèm E, G, ν (B.1) và hệ số điều kiện làm việc γ<sub>c</sub> (Bảng 1).</li>' +
    '<li><b>Liên kết hàn</b>: hàn góc chịu lực qua trọng tâm — so β<sub>f</sub>f<sub>wf</sub> với β<sub>s</sub>f<sub>ws</sub> để chọn công thức (176) hay (177), L<sub>w</sub> = tổng chiều dài − 10 mm mỗi đoạn; h<sub>f</sub> tối thiểu (Bảng 41), cường độ hàn đối đầu (Bảng 4).</li>' +
    '<li><b>Liên kết bu lông</b>: N<sub>vb</sub> = f<sub>vb</sub>A<sub>b</sub>n<sub>v</sub>γ<sub>b</sub>γ<sub>c</sub>, N<sub>cb</sub> = f<sub>cb</sub>d<sub>b</sub>Σtγ<sub>b</sub>γ<sub>c</sub> (f<sub>cb</sub> theo Bảng C.5), N<sub>tb</sub> = f<sub>tb</sub>A<sub>bn</sub>γ<sub>c</sub>; nhập lực N để ra số bu lông. Liên kết ma sát V<sub>vb</sub> = f<sub>tb</sub>A<sub>bn</sub>μ/γ<sub>h</sub>; khoảng cách bố trí theo Bảng 43.</li>' +
    '<li><b>Ổn định nén</b>: λ = μL/i, λ̄ = λ√(f<sub>yd</sub>/E), φ theo công thức (7), (8) với α, β của loại tiết diện a, b, c (Bảng 7); bảng D.1 nguyên văn và độ mảnh giới hạn (Bảng 33, 34). Nhập A, N để kiểm tra N/(φAf<sub>yd</sub>γ<sub>c</sub>) ≤ 1.</li></ul>' +
    '<h3>' + ic('noiluc') + 'Biểu đồ M, Q dầm</h3><ul>' +
    '<li>Bấm một sơ đồ ở bảng ① (dầm đơn giản, công xôn, ngàm – khớp, ngàm – ngàm) để nạp vào bảng tính; có công thức tra bảng kèm giá trị theo số liệu.</li>' +
    '<li>Bảng ②: chọn liên kết, nhịp L (m), thêm/bớt tải P (kN), q (kN/m — q₁ ≠ q₂ là tải hình thang/tam giác), M (kN·m). Nhiều tải được cộng tác dụng; sơ đồ siêu tĩnh tính theo phương pháp lực, EI không đổi.</li>' +
    '<li>Quy ước: P, q hướng xuống là dương; M tập trung quay theo chiều kim đồng hồ là dương. Biểu đồ M vẽ về phía thớ căng, Q dương vẽ phía trên. Rê chuột / chạm lên hình hoặc nhập x để tra Q, M tại điểm bất kỳ.</li></ul>' +
    '<h3>' + ic('bangthep') + 'Bảng tra</h3><ul><li>Diện tích cốt thép: nhập As để tô màu ô đầu tiên đạt yêu cầu trên mỗi hàng. Bấm ô để sao chép.</li>' +
    '<li>Bê tông – cốt thép: Rb, Rbt (Bảng 7), Eb (Bảng 10), Rs, Rsc (Bảng 13), Rsw (Bảng 14), Es theo TCVN 5574:2018; số trong ngoặc ở Rsc của CB500-V dùng khi tính với tác dụng ngắn hạn. ξ<sub>R</sub>, α<sub>R</sub> theo công thức (31) với ε<sub>b2</sub> = 0,0035 (bê tông nặng ≤ B60). Bảng ③: độ võng giới hạn theo TCVN 2737:2023 Phụ lục G và vết nứt giới hạn theo TCVN 5574:2018 Bảng 17. Nút <b>Đơn vị</b> đổi cả bảng sang kN/m², T/m² hoặc kG/cm² (1 T = 9,80665 kN).</li></ul>' +
    '<h3>' + ic('taitrong') + 'Tải trọng &amp; tác động</h3><ul>' +
    '<li>Trọng lượng vật liệu: bảng γ, γ<sub>f</sub> và ô tính tĩnh tải các lớp sàn (chọn vật liệu, nhập chiều dày) → nút đưa g<sup>tt</sup> sang Tính thép sàn.</li>' +
    '<li>Theo TCVN 2737:2023 và QCVN 03:2022/BXD. Hoạt tải theo mã khu vực (A1…L2, Bảng 4, 2, 5): bấm một dòng để chọn, nút đưa p<sup>tt</sup> sang Tính thép sàn. Gió (gió 3 s): W<sub>k</sub> = 0,852·W<sub>0</sub>·k(z<sub>e</sub>)·c·G<sub>f</sub>, γ<sub>f</sub> = 2,1. Có hệ số tin cậy (Bảng 1, 3), hệ số tổ hợp ψ, hệ số giảm φ, cấp hậu quả và γ<sub>n</sub> (Bảng H.1).</li>' +
    '<li>Số liệu tiêu chuẩn để tra nhanh — khi lập hồ sơ hãy đối chiếu với bản tiêu chuẩn đang áp dụng.</li></ul>' +
    '<h3>' + ic('donvi') + 'Công cụ</h3><ul><li>Đổi đơn vị: chọn nhóm (ứng suất, lực, tải phân bố, mômen…), kết quả quy ra mọi đơn vị cùng nhóm. kG = kilogam-lực, T = tấn-lực (g = 9,80665).</li>' +
    '<li>Nội suy 1 chiều có đồ thị kiểm tra; nội suy 2 chiều song tuyến tính theo 4 góc bảng tra.</li></ul>';

  var trangNL = null, trangTS = null, trangTT = null, trangTD = null, trangNeo = null, trangKT = null;
  /* Tính thép dầm → trang Chọn thép dầm: đưa As (cm²), B, H, c sang rồi mở trang */
  function ganDam(v) {
    S.dam.as = v.as; S.dam.B = v.B; S.dam.H = v.H; S.dam.c = v.c; S.dam.soThanh = {}; luu();
    [['dAs', S.dam.as], ['dB', S.dam.B], ['dH', S.dam.H], ['dC', S.dam.c]].forEach(function (p) { $(p[0]).value = p[1]; danhDau($(p[0])); });
    xem = { nguon: 'goiy', i: 0 }; veMauTD(); tinhDam(); moTrang('dam');
    toast('Đã đưa As = ' + v.as + ' cm², ' + v.B + '×' + v.H + ' sang Chọn thép dầm');
  }
  /* ================================================================ LƯỢT TRUY CẬP (máy chủ Apps Script của pva.edu.vn, giống Bách khoa Toán)
     Mỗi máy cộng tối đa 1 lượt / ngày (làm mới trang không cộng thêm). Máy chủ chưa trả số thì ô đếm tự ẩn. */
  var API_DEM = 'https://script.google.com/macros/s/AKfycbwYV7C4jNhW7FW7OaoOSy6tdjHGSXrBdYUt8PkV8JgzfuXCGoXntu6FuUiPuNJ5aKIv/exec';
  function demLuot() {
    if (location.protocol !== 'https:' || !window.fetch) return;
    var d = new Date(), hn = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), moi = S.demNgay !== hn;
    fetch(API_DEM + '?fn=dem&app=tcxd' + (moi ? '&moi=1' : '')).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok || !j.data) return;
      if (moi) { S.demNgay = hn; luu(); }
      veLuot(j.data);
    }).catch(function () { });
  }
  function veLuot(x) {
    var el = $('homeLuot'); if (!el) return;
    var so = function (n) { return Number(n || 0).toLocaleString('vi-VN'); };
    el.innerHTML = '<svg class="i" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span><b>' + so(x.tong) + '</b> lượt truy cập</span><i></i><span>Hôm nay <b>' + so(x.homnay) + '</b></span>';
    el.hidden = false;
  }
  window.__veLuot = veLuot;   // để kiểm tra giao diện khi chạy thử

  /* ================================================================ KHỞI ĐỘNG */
  function khoiDong() {
    $('phienBan').textContent = 'Phiên bản ' + VERSION;
    $('verChan').textContent = 'Phạm Văn An · 0848 355 888 · v' + VERSION;
    dungNav(); dungDam(); dungSan(); dungVatLieu(); dungBangThep(); dungDonVi(); dungNoiSuy();
    var api = { S: S, so: so, esc: esc, ic: ic, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu, moTrang: function (id) { moTrang(id); } };
    if (window.TRA_TT) { window.TRA_TT.dungGioiHan(api); trangTT = window.TRA_TT.dungTaiTrong(api); }
    if (window.dungTinhSan) trangTS = window.dungTinhSan({ S: S, so: so, esc: esc, ic: ic, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu });
    if (window.dungTinhDam) trangTD = window.dungTinhDam({ S: S, so: so, esc: esc, ic: ic, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu, ganDam: ganDam });
    if (window.dungNeo) trangNeo = window.dungNeo({ S: S, L: L, so: so, esc: esc, ic: ic, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu });
    if (window.dungKetCauThep) trangKT = window.dungKetCauThep({ S: S, so: so, esc: esc, ic: ic, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu });
    if (window.dungNoiLuc) trangNL = window.dungNoiLuc({ S: S, so: so, esc: esc, ic: ic, kt: kt, noi: noi, danhDau: danhDau, chep: chep, bao: bao, toast: toast, luu: luu });
    $('ndHD').innerHTML = HD;
    (function () {
      var daCai = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
      if (daCai) { $('ndHD').querySelector('.cai-da').hidden = false; $('ndHD').querySelector('.cai-2').hidden = true; }
      var nhac = null, nut = $('nutCai');
      // Tự mời cài đúng MỘT lần trên mỗi máy, và chỉ khi chưa cài
      var KHOA_CAI = 'pva_tcxd_daMoiCai';
      function daMoiCai() { try { return !!(localStorage.getItem(KHOA_CAI) || localStorage.getItem('pva_tcxd_hoancai')); } catch (e) { return true; } }
      function ghiDaMoi() { try { localStorage.setItem(KHOA_CAI, '1'); } catch (e) { } }
      function tuGoiYCai() {
        if (daCai) return ghiDaMoi();                       // Android: app và Chrome dùng chung bộ nhớ
        if (daMoiCai() || document.hidden) return;
        if (!navigator.getInstalledRelatedApps) return goiYCai(false);
        navigator.getInstalledRelatedApps().then(function (ds) { return ds.length > 0; }, function () { return false; })
          .then(function (co) { if (co) ghiDaMoi(); else goiYCai(false); });
      }
      window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); nhac = e; nut.hidden = false; });
      window.addEventListener('appinstalled', function () { ghiDaMoi(); nut.hidden = true; var t = $('tamCai'); if (t) t.remove(); toast('Đã cài PVA Tra cứu XD lên máy'); });
      nut.onclick = function () { if (!nhac) return; nhac.prompt(); nhac.userChoice.then(function () { nhac = null; nut.hidden = true; }); };
      // Bảng gợi ý cài app (điện thoại, máy tính bảng): tự nhận iPhone / Android / trình duyệt trong Zalo, Facebook
      goiYCai = function (epHien) {
        var ua = navigator.userAgent || '';
        var dt = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || /Android|iPhone|iPad|iPod/i.test(ua);
        if (daCai || $('tamCai') || (!epHien && (!dt || daMoiCai()))) return;
        var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        var tA = (ua.match(/Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|TikTok|musical_ly|Line\//i) || [])[0];
        var tenApp = !tA ? '' : /zalo/i.test(tA) ? 'Zalo' : /insta/i.test(tA) ? 'Instagram' : /tiktok|musical/i.test(tA) ? 'TikTok' : /line/i.test(tA) ? 'Line' : 'Facebook';
        var chiaSe = '<svg class="i" viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
        var than;
        if (tA) than = '<p>Bạn đang mở trong <b>' + tenApp + '</b> — trình duyệt này không cài được ứng dụng.</p><ol><li>Bấm <b>•••</b> (hoặc <b>⋮</b>) ở góc trên bên phải.</li><li>Chọn <b>Mở bằng trình duyệt</b> (' + (ios ? 'Safari' : 'Chrome') + ').</li><li>Mở lại trang, bảng hướng dẫn cài sẽ hiện ra.</li></ol><button class="tc-nut" id="tcChep">Chép đường link</button>';
        else if (ios) than = '<ol><li>Bấm nút <b>Chia sẻ</b> <span class="k-ic">' + chiaSe + '</span> ở thanh dưới (iPad: góc trên).</li><li>Kéo xuống, chọn <b>Thêm vào MH chính</b>.</li><li>Bấm <b>Thêm</b> — biểu tượng PVA Tra cứu XD xuất hiện trên màn hình.</li></ol>';
        else than = nhac ? '<p>Cài vào máy để mở nhanh như app, tra cứu cả khi <b>không có mạng</b>.</p><button class="tc-nut" id="tcCai">Cài ngay</button>'
          : '<ol><li>Bấm <b>⋮</b> ở góc trên bên phải trình duyệt.</li><li>Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</li><li>Bấm <b>Cài đặt</b> để xác nhận.</li></ol>';
        var el = document.createElement('div');
        el.id = 'tamCai'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cài ứng dụng');
        el.innerHTML = '<div class="tc-hop"><button class="tc-dong" aria-label="Đóng">✕</button><div class="tc-dau"><img src="icon-192.png" alt="" width="52" height="52"><div><b>Cài PVA Tra cứu XD lên máy</b><span>Mở nhanh từ màn hình chính · dùng được khi mất mạng</span></div></div><div class="tc-than">' + than + '</div><button class="tc-sau">Để sau</button></div>';
        document.body.appendChild(el); ghiDaMoi();
        requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('on'); }); });
        function dong() { el.classList.remove('on'); setTimeout(function () { el.remove(); }, 250); }
        el.querySelector('.tc-dong').onclick = dong; el.querySelector('.tc-sau').onclick = dong;
        el.addEventListener('click', function (e) { if (e.target === el) dong(); });
        var c = $('tcCai'); if (c) c.onclick = function () { nhac.prompt(); nhac.userChoice.then(function (r) { nhac = null; nut.hidden = true; if (r && r.outcome === 'accepted') el.remove(); else dong(); }); };
        var l = $('tcChep'); if (l) l.onclick = function () { chep(location.href.split('#')[0], 'đường link — dán vào ' + (ios ? 'Safari' : 'Chrome')); };
      };
      setTimeout(tuGoiYCai, 5000);
    })();
    // mỗi thẻ một màu nhấn theo số ①②③④⑤ (thẻ không đánh số: theo thứ tự trong trang)
    document.querySelectorAll('.page').forEach(function (pg) {
      pg.querySelectorAll('.the').forEach(function (t, i) {
        var n = parseInt((t.querySelector('h3 .so') || {}).textContent, 10);
        t.classList.add('m' + ((n > 0 ? n - 1 : i) % 5 + 1));
      });
    });
    $('nutHome').onclick = function () { moTrang('home'); };
    $('nutHD').onclick = function () { $('hopHD').classList.add('on'); };
    document.querySelectorAll('[data-dong]').forEach(function (b) { b.onclick = function () { $(b.dataset.dong).classList.remove('on'); }; });
    $('hopHD').addEventListener('click', function (e) { if (e.target === this) this.classList.remove('on'); });
    $('nutMenu').onclick = function () { $('app').classList.toggle('mo-menu'); };
    $('app').addEventListener('click', function (e) {
      if (this.classList.contains('mo-menu') && !e.target.closest('#side') && !e.target.closest('#nutMenu')) this.classList.remove('mo-menu');
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('app').classList.add('mo-menu'); $('tim').focus(); }
      if (e.key === 'Escape') { $('hopHD').classList.remove('on'); $('app').classList.remove('mo-menu'); }
    });
    // khoá lăn chuột trên ô chọn: lăn để cuộn trang, không đổi giá trị
    document.addEventListener('wheel', function (e) {
      if (e.target.tagName === 'SELECT' && document.activeElement === e.target) e.target.blur();
    }, { passive: true });
    window.addEventListener('hashchange', function () { moTrang(location.hash.slice(1)); });
    tinhDam(); tinhSan();
    dungHome();
    demLuot();
    try { var bao1 = sessionStorage.getItem('pva_tcxd_bao'); if (bao1) { sessionStorage.removeItem('pva_tcxd_bao'); setTimeout(function () { toast(bao1); }, 300); } } catch (e) { }
    moTrang(location.hash.slice(1) || 'home');
    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      // bản mới cài xong (sw.js mới giành quyền) → tải lại 1 lần để dùng ngay, khỏi phải tự làm mới
      var coSW = !!navigator.serviceWorker.controller, daTai = false;
      navigator.serviceWorker.addEventListener('controllerchange', function () { if (coSW && !daTai) { daTai = true; location.reload(); } });
      navigator.serviceWorker.register('sw.js').then(function (r) {
        var kiem = function () { try { r.update(); } catch (e) { } };
        kiem();
        // tab mở lâu / app chạy nền trên điện thoại: kiểm tra bản mới khi quay lại app và mỗi 30 phút
        document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') kiem(); });
        setInterval(kiem, 30 * 60 * 1000);
      }).catch(function () { });
    }
  }
  khoiDong();
})();
