/* PVA Tra cứu Xây dựng — nhóm "Kết cấu thép" theo TCVN 5575:2024
   4 trang: Cường độ thép (Bảng 2, 3, B.1, B.2 – B.12, M.1, M.2, Bảng 1) · Liên kết hàn (Bảng 4, 41, 42, C.1, 14.1.16)
            Liên kết bu lông (Bảng 5, 43, 44, 45, C.4, C.5, C.6, 14.2.9, 14.3.3) · Ổn định nén (7.1.2.1, Bảng 7, D.1, 33, 34)
   Chỉ tra cứu và tính nhanh một cấu kiện/liên kết — không thay chương trình tính kết cấu. */
(function () {
  'use strict';
  var E = 2.06e5;

  /* ---------------------------------------------------------------- MÁC THÉP
     [tên, nhóm, γm, [[t_max, fy]...], [[t_max, fu]...] hoặc fu, ghi chú]  — fu lấy giá trị nhỏ nhất của khoảng */
  var NHOM = [
    ['vn', 'Thép theo TCVN (γm = 1,05)'],
    ['ng', 'Thép nước ngoài – Phụ lục M (γm = 1,10)']
  ];
  var MAC = [
    ['S235', 'vn', 1.05, [[16, 235], [40, 225], [100, 215]], 360, 'TCVN 9986-2 (B.2)'],
    ['S275', 'vn', 1.05, [[16, 275], [40, 265], [63, 255], [80, 245], [100, 235]], 410, 'TCVN 9986-2 (B.2)'],
    ['S355', 'vn', 1.05, [[16, 355], [40, 345], [63, 335], [80, 325], [100, 315]], 470, 'TCVN 9986-2 (B.2)'],
    ['S450', 'vn', 1.05, [[16, 450], [40, 430], [63, 410], [80, 390], [100, 380]], 550, 'TCVN 9986-2 (B.2) · sản phẩm dài'],
    ['S275N', 'vn', 1.05, [[16, 275], [40, 265], [63, 255], [80, 245], [100, 235]], 370, 'TCVN 9986-3 (B.5) · thường hoá'],
    ['S355N', 'vn', 1.05, [[16, 355], [40, 345], [63, 335], [80, 325], [100, 315]], 470, 'TCVN 9986-3 (B.5) · thường hoá'],
    ['S420N', 'vn', 1.05, [[16, 420], [40, 400], [63, 390], [80, 370], [100, 360]], 520, 'TCVN 9986-3 (B.5) · thường hoá'],
    ['S460N', 'vn', 1.05, [[16, 460], [40, 440], [63, 430], [80, 410], [100, 400]], 540, 'TCVN 9986-3 (B.5) · thường hoá'],
    ['Hình GS400', 'vn', 1.05, [[16, 245], [40, 235]], 400, 'TCVN 7571 (B.8) · AGS, USGS, ISGS, HSGS 400'],
    ['Hình GS490', 'vn', 1.05, [[16, 285], [40, 275]], 490, 'TCVN 7571 (B.8) · AGS, USGS, ISGS, HSGS 490'],
    ['Hình GS540', 'vn', 1.05, [[16, 400], [40, 390]], 540, 'TCVN 7571 (B.8) · AGS, USGS, ISGS, HSGS 540'],
    ['Hình WS400', 'vn', 1.05, [[16, 245], [40, 235]], 400, 'TCVN 7571 (B.9) · thép hình cho kết cấu hàn'],
    ['Hình WS490', 'vn', 1.05, [[16, 325], [40, 315]], 490, 'TCVN 7571 (B.9) · thép hình cho kết cấu hàn'],
    ['Hình WS520', 'vn', 1.05, [[16, 365], [40, 355]], 520, 'TCVN 7571 (B.9) · thép hình cho kết cấu hàn'],
    ['Hình WS570', 'vn', 1.05, [[16, 460], [40, 450]], 570, 'TCVN 7571 (B.9) · thép hình cho kết cấu hàn'],
    ['Hình BS400', 'vn', 1.05, [[40, 235]], 400, 'TCVN 7571 (B.10) · A, B, C — fy nhỏ nhất'],
    ['Tấm HR235', 'vn', 1.05, [[6, 235]], 330, 'TCVN 6522 (B.6) · tấm mỏng cán nóng ≤ 6 mm'],
    ['Tấm HR275', 'vn', 1.05, [[6, 275]], 370, 'TCVN 6522 (B.6) · tấm mỏng cán nóng ≤ 6 mm'],
    ['Tấm HR355', 'vn', 1.05, [[6, 355]], 450, 'TCVN 6522 (B.6) · tấm mỏng cán nóng ≤ 6 mm'],
    ['Tấm HS355', 'vn', 1.05, [[6, 355]], 430, 'TCVN 6523 (B.7) · tấm mỏng giới hạn chảy cao'],
    ['Tấm HS390', 'vn', 1.05, [[6, 390]], 460, 'TCVN 6523 (B.7)'],
    ['Tấm HS420', 'vn', 1.05, [[6, 420]], 490, 'TCVN 6523 (B.7)'],
    ['Tấm HS460', 'vn', 1.05, [[6, 460]], 530, 'TCVN 6523 (B.7)'],
    ['Tấm HS490', 'vn', 1.05, [[6, 490]], 590, 'TCVN 6523 (B.7)'],
    ['Ống S235JRH', 'vn', 1.05, [[16, 235], [40, 225]], [[2.99, 360], [40, 340]], 'TCVN 11228-1 (B.11) · ống, hộp'],
    ['Ống S275J0H', 'vn', 1.05, [[16, 275], [40, 265]], [[2.99, 430], [40, 410]], 'TCVN 11228-1 (B.11) · ống, hộp (cả J2H)'],
    ['Ống S355J0H', 'vn', 1.05, [[16, 355], [40, 345]], [[2.99, 510], [40, 490]], 'TCVN 11228-1 (B.11) · ống, hộp (cả J2H)'],
    ['Ống S275NH', 'vn', 1.05, [[16, 275], [40, 265]], 370, 'TCVN 11228-1 (B.12) · hạt mịn (cả NLH)'],
    ['Ống S355NH', 'vn', 1.05, [[16, 355], [40, 345]], 470, 'TCVN 11228-1 (B.12) · hạt mịn (cả NLH)'],
    ['Ống S460NH', 'vn', 1.05, [[16, 460], [40, 440]], 470, 'TCVN 11228-1 (B.12) · hạt mịn (cả NLH)'],
    ['SS400', 'ng', 1.10, [[16, 245], [40, 235]], 400, 'JIS G 3101 (M.1)'],
    ['SS490', 'ng', 1.10, [[16, 285], [40, 275]], 490, 'JIS G 3101 (M.1)'],
    ['SS540', 'ng', 1.10, [[16, 400], [40, 390]], 540, 'JIS G 3101 (M.1)'],
    ['SM400', 'ng', 1.10, [[40, 245]], 400, 'JIS G 3106 (M.1) · A, B, C'],
    ['SM490', 'ng', 1.10, [[16, 325], [40, 315]], 490, 'JIS G 3106 (M.1) · A, B, C'],
    ['SM490Y', 'ng', 1.10, [[16, 365], [40, 355]], 490, 'JIS G 3106 (M.1) · YA, YB'],
    ['SM520', 'ng', 1.10, [[16, 365], [40, 355]], 520, 'JIS G 3106 (M.1) · B, C'],
    ['SM570', 'ng', 1.10, [[16, 460], [40, 450]], 570, 'JIS G 3106 (M.1)'],
    ['Q235', 'ng', 1.10, [[16, 235], [40, 225]], 375, 'GB 700 (M.1) · A, B, C, D'],
    ['Q345', 'ng', 1.10, [[16, 345], [35, 325], [50, 295]], 470, 'GB/T 1591 (M.2) · A – E'],
    ['Q420', 'ng', 1.10, [[16, 420], [35, 400], [50, 380]], 520, 'GB/T 1591 (M.2) · A – E'],
    ['A36', 'ng', 1.10, [[40, 250]], 400, 'ASTM A36 Grade 250 (M.1)'],
    ['S235JR', 'ng', 1.10, [[16, 235], [40, 225]], 360, 'EN 10025-2 (M.1) · JR, J0'],
    ['S275JR', 'ng', 1.10, [[16, 275], [40, 265]], [[2.99, 430], [40, 410]], 'EN 10025-2 (M.1) · JR, J0'],
    ['S355JR', 'ng', 1.10, [[16, 355], [40, 345]], [[2.99, 510], [40, 470]], 'EN 10025-2 (M.1) · JR, J0']
  ];
  function timMac(ten) { return MAC.filter(function (m) { return m[0] === ten; })[0] || MAC[0]; }
  function theoT(b, t) {
    if (typeof b === 'number') return { v: b, ngoai: false };
    for (var i = 0; i < b.length; i++) if (t <= b[i][0] + 1e-9) return { v: b[i][1], ngoai: false };
    return { v: b[b.length - 1][1], ngoai: true };
  }
  /* cường độ tính toán (Bảng 2): fyd = fy/γm, fud = fu/γm, fv = 0,58fy/γm, fc = fu/γm, fcc = 0,5fu/γm, fcd = 0,025fu/γm */
  function cuongDo(ten, t, gm) {
    var m = timMac(ten), a = theoT(m[3], t), b = theoT(m[4], t), g = gm || m[2];
    return { m: m, ten: m[0], t: t, gm: g, fy: a.v, fu: b.v, ngoai: a.ngoai, tmax: m[3][m[3].length - 1][0],
      fyd: a.v / g, fud: b.v / g, fv: 0.58 * a.v / g, fc: b.v / g, fcc: 0.5 * b.v / g, fcd: 0.025 * b.v / g };
  }

  /* ---------------------------------------------------------------- HÀN */
  var QUE = [['E43', 430, 180], ['E51', 510, 225]];   // Bảng C.1: loại que, fwun, fwf
  // Bảng 42: [phương pháp, vị trí, βf theo 4 khoảng hf, βs theo 4 khoảng hf]; khoảng hf: 3–8 · 9–12 · 14–16 · > 16
  var BETA = [
    ['td', 'Góc bằng', [1.1, 1.1, 1.1, 0.7], [1.15, 1.15, 1.15, 1.0]],
    ['td', 'Bằng', [1.1, 0.9, 0.9, 0.7], [1.15, 1.05, 1.05, 1.0]],
    ['cg', 'Góc bằng', [0.9, 0.9, 0.8, 0.7], [1.05, 1.0, 1.0, 1.0]],
    ['cg', 'Bằng, ngang, leo', [0.9, 0.8, 0.8, 0.7], [1.05, 1.0, 1.0, 1.0]],
    ['tay', 'Góc bằng, ngang, leo, ngửa', [0.7, 0.7, 0.7, 0.7], [1.0, 1.0, 1.0, 1.0]]
  ];
  var PP_HAN = [['tay', 'Hàn tay, cơ giới (d < 1,4 hoặc dây lõi thuốc)'], ['cg', 'Tự động, cơ giới (d = 1,4 ÷ 2)'], ['td', 'Tự động (d = 3 ÷ 5)']];
  function khoangHf(hf) { return hf <= 8 ? 0 : hf <= 12 ? 1 : hf <= 16 ? 2 : 3; }
  // Bảng 41: hf min theo T (bản dày nhất): 4–5 · 6–10 · 11–16 · 17–22 · 23–32 · 33–40
  var HF_T = ['4 – 5', '6 – 10', '11 – 16', '17 – 22', '23 – 32', '33 – 40'];
  var HF_MIN = [[3, 4, 6, 10, 12, 16], [3, 5, 8, 12, 16, 22]];
  function khoangT(T) { return T < 4 ? -1 : T <= 5 ? 0 : T <= 10 ? 1 : T <= 16 ? 2 : T <= 22 ? 3 : T <= 32 ? 4 : T <= 40 ? 5 : 6; }

  /* ---------------------------------------------------------------- BU LÔNG */
  var CAP = [['5.6', 500, 300, 210, 225], ['5.8', 500, 400, 210, 210], ['8.8', 830, 660, 332, 448], ['10.9', 1040, 940, 416, 728], ['12.9', 1220, 1100, 427, 854]];  // C.4: fub, fyb, fvb, ftb
  var DBL = [[16, 2.0, 201, 157], [18, 2.5, 254, 192], [20, 2.5, 314, 245], [22, 2.5, 380, 303], [24, 3.0, 452, 353], [27, 3.0, 572, 459], [30, 3.5, 706, 561], [36, 4.0, 1017, 816], [42, 4.5, 1385, 1120], [48, 5.0, 1809, 1472]];  // C.6: d, bước ren, Ab, Abn
  var FCB = [[360, 560, 475], [370, 580, 485], [380, 590, 500], [390, 610, 515], [430, 670, 565], [440, 685, 580], [450, 700, 595], [460, 720, 605], [470, 735, 620], [480, 750, 630], [490, 765, 645], [510, 795, 670], [540, 845, 710], [570, 890, 750], [590, 920, 775]];  // C.5
  var MU = [['Phun cát thạch anh hoặc bột kim loại', 0.58, 1.35, 1.12], ['Ngọn lửa hơi đốt', 0.42, 1.35, 1.12], ['Bàn chải sắt', 0.35, 1.35, 1.17], ['Không gia công bề mặt', 0.25, 1.70, 1.30]];  // Bảng 45
  function timCap(c) { return CAP.filter(function (x) { return x[0] === c; })[0] || CAP[0]; }
  function timD(d) { return DBL.filter(function (x) { return x[0] === +d; })[0] || DBL[2]; }
  /* fcb theo Bảng C.5 (nội suy theo fu); ngoài khoảng 360 – 590 MPa tính theo Bảng 5: 1,60fud (A) · 1,35fud (B), γm = 1,05 */
  function fcbTra(fu, cx) {
    var k = cx === 'A' ? 1 : 2;
    if (fu < FCB[0][0] || fu > FCB[FCB.length - 1][0]) return { v: (cx === 'A' ? 1.6 : 1.35) * fu / 1.05, cong: true };
    for (var i = 0; i < FCB.length - 1; i++) {
      var a = FCB[i], b = FCB[i + 1];
      if (fu >= a[0] && fu <= b[0]) return { v: a[k] + (b[k] - a[k]) * (fu - a[0]) / (b[0] - a[0]), cong: false };
    }
    return { v: FCB[FCB.length - 1][k], cong: false };
  }

  /* ---------------------------------------------------------------- ỔN ĐỊNH */
  var LOAI = { a: [0.03, 0.06, 3.8], b: [0.04, 0.09, 4.4], c: [0.04, 0.14, 5.8] };   // Bảng 7: α, β; λ̄ giới hạn dùng 7,6/λ̄²
  function phi(lb, loai) {
    var p = LOAI[loai] || LOAI.b;
    if (lb < 0.6 && loai !== 'c') return 1;
    if (lb <= 0) return 1;
    var d = 9.87 * (1 - p[0] + p[1] * lb) + lb * lb;
    var r = 0.5 * (d - Math.sqrt(Math.max(0, d * d - 39.48 * lb * lb))) / (lb * lb);
    if (lb >= p[2] - 1e-9) r = Math.min(r, 7.6 / (lb * lb));
    return Math.min(1, r);
  }
  // Bảng D.1 nguyên văn: λ̄, a, b, c (từ 4,6 trở đi a = b; từ 5,8 trở đi a = b = c)
  var D1 = [[0.4, 1, 1, 0.984], [0.6, 0.994, 0.986, 0.956], [0.8, 0.981, 0.967, 0.929], [1.0, 0.968, 0.948, 0.901], [1.2, 0.953, 0.927, 0.872], [1.4, 0.938, 0.905, 0.842],
    [1.6, 0.92, 0.881, 0.811], [1.8, 0.9, 0.855, 0.778], [2.0, 0.877, 0.826, 0.744], [2.2, 0.851, 0.794, 0.709], [2.4, 0.821, 0.76, 0.672], [2.6, 0.786, 0.723, 0.635],
    [2.8, 0.747, 0.683, 0.598], [3.0, 0.704, 0.643, 0.562], [3.2, 0.66, 0.602, 0.527], [3.4, 0.616, 0.562, 0.493], [3.6, 0.572, 0.524, 0.46], [3.8, 0.526, 0.487, 0.43],
    [4.0, 0.475, 0.453, 0.402], [4.2, 0.431, 0.422, 0.375], [4.4, 0.393, 0.392, 0.351], [4.6, 0.359, 0.359, 0.329], [4.8, 0.33, 0.33, 0.308], [5.0, 0.304, 0.304, 0.289],
    [5.2, 0.281, 0.281, 0.271], [5.4, 0.261, 0.261, 0.255], [5.6, 0.242, 0.242, 0.241], [5.8, 0.226, 0.226, 0.226], [6.0, 0.211, 0.211, 0.211], [6.2, 0.198, 0.198, 0.198],
    [6.4, 0.186, 0.186, 0.186], [6.6, 0.174, 0.174, 0.174], [6.8, 0.164, 0.164, 0.164], [7.0, 0.155, 0.155, 0.155], [7.2, 0.147, 0.147, 0.147], [7.4, 0.139, 0.139, 0.139],
    [7.6, 0.132, 0.132, 0.132], [7.8, 0.125, 0.125, 0.125], [8.0, 0.119, 0.119, 0.119], [8.5, 0.105, 0.105, 0.105], [9.0, 0.094, 0.094, 0.094], [9.5, 0.084, 0.084, 0.084], [10.0, 0.076, 0.076, 0.076]];

  window.KTHEP = { MAC: MAC, cuongDo: cuongDo, phi: phi, D1: D1, fcbTra: fcbTra, BETA: BETA, khoangHf: khoangHf, HF_MIN: HF_MIN, khoangT: khoangT, CAP: CAP, DBL: DBL };

  /* ================================================================ TRANG */
  window.dungKetCauThep = function (A) {
    var S = A.S, $ = function (id) { return document.getElementById(id); };
    var MD = {
      vl: { mac: 'SS400', t: '10', gm: '' },
      han: { que: 'E43', mac: 'SS400', t: '10', pp: 'tay', vt: '0', hf: '6', L: '200', n: '2', gc: '1', T: '12', dang: '0' },
      bl: { cap: '5.6', d: '20', cx: 'B', nv: '1', st: '10', tmin: '8', mac: 'SS400', t: '10', gb: '', dl: '', mu: '3', gh: '0', N: '' },
      od: { mac: 'SS400', t: '10', L: '3', mu: '1', i: '5', loai: 'b', A: '', N: '', gc: '1' }
    };
    if (!S.kt || typeof S.kt !== 'object') S.kt = {};
    Object.keys(MD).forEach(function (k) {
      if (!S.kt[k] || typeof S.kt[k] !== 'object') S.kt[k] = {};
      Object.keys(MD[k]).forEach(function (q) { if (S.kt[k][q] == null) S.kt[k][q] = MD[k][q]; });
    });
    var K = S.kt;
    function pf(v, d) { var x = A.so(v); return x == null ? d : x; }
    function f(x, n) { return x == null || !isFinite(x) ? '—' : (+x).toFixed(n).replace('.', ','); }
    function g(x, n) { return x == null || !isFinite(x) ? '—' : String(+(+x).toFixed(n)).replace('.', ','); }
    function o(nhan, gt, phu, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><span>' + nhan + '</span><b>' + gt + '</b>' + (phu ? '<small>' + phu + '</small>' : '') + '</div>'; }
    function oNhap(id, nhan, cls) { return '<div class="o' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + nhan + '</label><input id="' + id + '" inputmode="decimal"></div>'; }
    function oChon(id, nhan, cls) { return '<div class="o' + (cls ? ' ' + cls : '') + '"><label for="' + id + '">' + nhan + '</label><select id="' + id + '"></select></div>'; }
    function the(so, tieu, nho, than) { return '<div class="the"><h3><span class="so">' + so + '</span>' + tieu + (nho ? ' <small>' + nho + '</small>' : '') + '</h3><div class="than">' + than + '</div></div>'; }
    function optMac() {
      return NHOM.map(function (n) {
        return '<optgroup label="' + n[1] + '">' + MAC.filter(function (m) { return m[1] === n[0]; }).map(function (m) { return '<option value="' + m[0] + '">' + m[0] + '</option>'; }).join('') + '</optgroup>';
      }).join('');
    }
    function bang(cls, dau, than) { return '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b kt-b ' + (cls || '') + '"><thead><tr>' + dau.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + than + '</tbody></table></div>'; }
    function chonVao(id, obj, key, ve, sau) {
      var el = $(id); el.value = obj[key];
      el.onchange = function () { obj[key] = el.value; if (sau) sau(); A.luu(); ve(); };
    }
    function chipVao(id, obj, key, ve) {
      $(id).onclick = function (e) { var c = e.target.closest('[data-v]'); if (!c) return; obj[key] = c.dataset.v; A.luu(); ve(); };
    }
    function chips(id, ds, gt) { $(id).innerHTML = ds.map(function (x) { return '<button class="chip' + (String(gt) === String(x[0]) ? ' on' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join(''); }

    /* ============================================================ 1. CƯỜNG ĐỘ THÉP */
    $('p-ktvl').innerHTML = '<div class="luoi ts-luoi"><div class="cot">' +
      the('1', 'Mác thép &amp; chiều dày', 'TCVN 5575:2024 · Bảng 2, 3',
        '<div class="nhap kt-nhap">' + oChon('kvMac', 'Mác thép', 'lon') + oNhap('kvT', 'Chiều dày t (mm)') + '</div>' +
        '<div class="kt-dong"><span>Hệ số γ<sub>m</sub></span><div class="chips" id="kvGm"></div></div>' +
        '<div class="goi" id="kvNguon"></div>') +
      the('2', 'Cường độ tính toán', 'bấm để sao chép', '<div id="kvKq"></div>') +
      '</div><div class="cot dinh">' +
      the('3', 'Bảng tra các mác thép', 'theo chiều dày đang chọn · bấm dòng để chọn', '<div id="kvBang"></div><div class="nguon" id="kvBangGhi"></div>') +
      the('4', 'Tính chất vật lý &amp; hệ số', 'Bảng B.1, Bảng 3, Bảng 1', '<div id="kvHs"></div>') +
      '</div></div>';

    function veVL() {
      var T = K.vl, t = pf(T.t, 10), r = cuongDo(T.mac, t, pf(T.gm, 0));
      chips('kvGm', [['', 'Tự động (' + g(r.m[2], 2) + ')'], ['1', '1,00'], ['1.05', '1,05'], ['1.1', '1,10']], T.gm);
      $('kvNguon').innerHTML = r.m[5] + (r.ngoai ? ' · <b style="color:#B45309">t = ' + g(t, 1) + ' mm vượt phạm vi bảng (≤ ' + r.tmax + ' mm) — đang lấy giá trị dải cuối</b>' : '');
      $('kvKq').innerHTML = '<div class="ts-tom td-tom kt-tom">' +
        o('Giới hạn chảy f<sub>y</sub>', r.fy + ' MPa', 'tiêu chuẩn, t = ' + g(t, 1) + ' mm') +
        o('Giới hạn bền kéo f<sub>u</sub>', r.fu + ' MPa', 'giá trị nhỏ nhất') +
        o('Kéo, nén, uốn f<sub>yd</sub> = f<sub>y</sub>/γ<sub>m</sub>', f(r.fyd, 1) + ' MPa', 'theo giới hạn chảy', 'nhan') +
        o('Theo giới hạn bền f<sub>ud</sub> = f<sub>u</sub>/γ<sub>m</sub>', f(r.fud, 1) + ' MPa', 'kéo, nén, uốn') +
        o('Trượt f<sub>v</sub> = 0,58f<sub>y</sub>/γ<sub>m</sub>', f(r.fv, 1) + ' MPa', '', 'nhan') +
        o('Ép mặt tì đầu f<sub>c</sub> = f<sub>u</sub>/γ<sub>m</sub>', f(r.fc, 1) + ' MPa', 'khi tì sát') +
        o('Ép trong ổ trục f<sub>cc</sub>', f(r.fcc, 1) + ' MPa', '= 0,5f<sub>u</sub>/γ<sub>m</sub>, tiếp xúc chặt') +
        o('Ép theo đường kính con lăn f<sub>cd</sub>', f(r.fcd, 2) + ' MPa', '= 0,025f<sub>u</sub>/γ<sub>m</sub>') + '</div>' +
        '<div class="goi">γ<sub>m</sub> = ' + g(r.gm, 2) + ' · E = 2,06×10⁵ MPa · khi tính nhân thêm hệ số điều kiện làm việc γ<sub>c</sub> (thẻ ④).</div>';
      var cur = r.m[1];
      $('kvBang').innerHTML = NHOM.map(function (n) {
        return bang('', ['Mác', 'f<sub>y</sub>', 'f<sub>u</sub>', 'f<sub>yd</sub>', 'f<sub>v</sub>'],
          '<tr class="nhom-ht"><td colspan="5">' + n[1] + '</td></tr>' +
          MAC.filter(function (m) { return m[1] === n[0]; }).map(function (m) {
            var x = cuongDo(m[0], t, pf(T.gm, 0));
            var ngoai = x.ngoai ? ' style="opacity:.45" title="t vượt phạm vi của mác này"' : '';
            return '<tr data-mac="' + m[0] + '"' + (m[0] === T.mac ? ' class="sel"' : '') + ngoai + '><td class="ten trai">' + m[0] + '</td><td>' + x.fy + '</td><td>' + x.fu + '</td><td><b>' + f(x.fyd, 1) + '</b></td><td>' + f(x.fv, 1) + '</td></tr>';
          }).join(''));
      }).join('');
      $('kvBangGhi').innerHTML = 'Chiều dày t = ' + g(t, 1) + ' mm · đơn vị MPa · γ<sub>m</sub> ' + (T.gm ? '= ' + g(pf(T.gm, 1), 2) : 'theo nhóm (Bảng 3)') + ' · mác mờ: t vượt phạm vi bảng. f<sub>u</sub> lấy cận dưới của khoảng giới hạn bền.' + (cur ? '' : '');
      A.bao(r.ten + ', t = ' + g(t, 1) + ' mm: fyd = ' + f(r.fyd, 1) + ' MPa, fv = ' + f(r.fv, 1) + ' MPa (γm = ' + g(r.gm, 2) + ')');
    }
    $('kvHs').innerHTML =
      bang('', ['Tính chất (Bảng B.1)', 'Giá trị'],
        '<tr><td class="ten trai">Khối lượng riêng thép cán, đúc thép</td><td>7 850 kg/m³</td></tr>' +
        '<tr><td class="ten trai">Mô đun đàn hồi E (thép cán, đúc thép)</td><td>2,06×10⁵ MPa</td></tr>' +
        '<tr><td class="ten trai">Mô đun trượt G</td><td>0,79×10⁵ MPa</td></tr>' +
        '<tr><td class="ten trai">Hệ số Poát xông ν</td><td>0,3</td></tr>' +
        '<tr><td class="ten trai">Hệ số giãn dài do nhiệt α</td><td>0,12×10⁻⁴ /°C</td></tr>' +
        '<tr><td class="ten trai">Khối đúc bằng gang: ρ · E</td><td>7 200 · 0,85×10⁵</td></tr>') +
      bang('', ['Hệ số độ tin cậy γ<sub>m</sub> (Bảng 3)', 'Giá trị'],
        '<tr><td class="ten trai">Thép cán, thép ống theo tiêu chuẩn này (TCVN)</td><td><b>1,05</b></td></tr>' +
        '<tr><td class="ten trai">Thép ống tạo hình nóng</td><td><b>1,10</b></td></tr>' +
        '<tr><td class="ten trai">Thép cung cấp theo tiêu chuẩn nước ngoài</td><td><b>1,10</b></td></tr>' +
        '<tr><td class="ten trai">Công trình cấp C1 thời hạn hạn chế, ít người lui tới (cừ hố đào, trụ tạm…)</td><td><b>1,00</b></td></tr>') +
      bang('', ['Hệ số điều kiện làm việc γ<sub>c</sub> (Bảng 1)', 'γ<sub>c</sub>'],
        '<tr><td class="ten trai">Dầm đặc, thanh nén của giàn đỡ sàn gian lớn (nhà hát, CLB, rạp, khán đài, cửa hàng, kho sách, kho lưu trữ…) khi tải tạm thời ≤ trọng lượng sàn</td><td><b>0,9</b></td></tr>' +
        '<tr><td class="ten trai">Cột nhà công cộng, nhà ở khi tải thường xuyên ≥ 0,8 tải tính toán; cột nhà nhiều tầng cao đến 150 m; trụ tháp nước</td><td><b>0,95</b></td></tr>' +
        '<tr><td class="ten trai">Cột nhà nhiều tầng cao hơn 150 m: tiết diện chữ I · tiết diện hộp</td><td><b>0,90 · 0,87</b></td></tr>' +
        '<tr><td class="ten trai">Cột nhà công nghiệp một tầng có cầu trục</td><td><b>1,05</b></td></tr>' +
        '<tr><td class="ten trai">Thanh bụng chính chịu nén chữ T từ thép góc đôi trong giàn hàn đỡ mái, sàn khi tính ổn định với λ &gt; 60</td><td><b>0,80</b></td></tr>' +
        '<tr><td class="ten trai">Thanh chịu kéo (thanh căng, neo, dây treo) khi tính bền theo tiết diện không giảm yếu</td><td><b>0,90</b></td></tr>' +
        '<tr><td class="ten trai">Cấu kiện thép f<sub>y</sub> ≤ 440 MPa chịu tải tĩnh, tính bền theo tiết diện giảm yếu bởi lỗ bu lông (trừ liên kết ma sát)</td><td><b>1,10</b></td></tr>' +
        '<tr><td class="ten trai">Thanh bụng chịu nén thép góc đơn liên kết một cánh (kết cấu không gian rỗng): hàn/≥ 2 bu lông · một bu lông, bản mã</td><td><b>0,90 / 0,80 · 0,75</b></td></tr>' +
        '<tr><td class="ten trai">Thanh nén thép góc đơn liên kết một cánh (trường hợp khác, điểm 8)</td><td><b>0,75</b></td></tr>' +
        '<tr><td class="ten trai">Bản đế thép f<sub>y</sub> ≤ 390 MPa, tải tĩnh, dày t ≤ 40 · 40 – 60 · 60 – 80 mm</td><td><b>1,20 · 1,15 · 1,10</b></td></tr>' +
        '<tr><td class="ten trai">Các trường hợp còn lại</td><td><b>1,0</b></td></tr>') +
      '<div class="goi">Các hệ số γ<sub>c</sub> &lt; 1 không lấy đồng thời. Tính bền theo tiết diện giảm yếu bởi lỗ bu lông: kể đồng thời điểm 6 với điểm 1, 2, 3. Xem đủ chú thích trong Bảng 1.</div>';
    $('kvMac').innerHTML = optMac();
    chonVao('kvMac', K.vl, 'mac', veVL);
    A.noi('kvT', K.vl, 't', veVL);
    chipVao('kvGm', K.vl, 'gm', veVL);
    $('kvBang').onclick = function (e) { var r = e.target.closest('tr[data-mac]'); if (!r) return; K.vl.mac = r.dataset.mac; $('kvMac').value = K.vl.mac; A.luu(); veVL(); $('kvKq').closest('.the').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $('kvKq').addEventListener('click', function () {
      var r = cuongDo(K.vl.mac, pf(K.vl.t, 10), pf(K.vl.gm, 0));
      A.chep(r.ten + ' t = ' + g(r.t, 1) + ' mm: fy = ' + r.fy + ', fu = ' + r.fu + ', γm = ' + g(r.gm, 2) + ' → fyd = ' + f(r.fyd, 1) + ', fud = ' + f(r.fud, 1) + ', fv = ' + f(r.fv, 1) + ', fc = ' + f(r.fc, 1) + ' MPa (TCVN 5575:2024 Bảng 2)', 'cường độ ' + r.ten);
    });

    /* ============================================================ 2. LIÊN KẾT HÀN */
    $('p-kthan').innerHTML = '<div class="luoi ts-luoi"><div class="cot">' +
      the('1', 'Đường hàn góc', 'TCVN 5575:2024 · 14.1.16',
        '<div class="nhap kt-nhap">' + oChon('khQue', 'Que hàn') + oChon('khMac', 'Mác thép cơ bản') + oNhap('khT', 't thép (mm)') + '</div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oChon('khPp', 'Phương pháp hàn', 'lon') + oChon('khVt', 'Vị trí đường hàn', 'lon') + '</div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oNhap('khHf', 'h<sub>f</sub> (mm)') + oNhap('khL', 'Tổng chiều dài (mm)') + oNhap('khN', 'Số đoạn hàn') + oNhap('khGc', 'γ<sub>c</sub>') + '</div>' +
        '<div class="goi">L<sub>w</sub> = tổng chiều dài các đoạn − 10 mm cho mỗi đoạn liên tục. Lực N đi qua trọng tâm liên kết.</div>') +
      the('2', 'Khả năng chịu lực', 'bấm để sao chép', '<div id="khKq"></div>') +
      '</div><div class="cot dinh">' +
      the('3', 'Chiều cao đường hàn góc tối thiểu', 'Bảng 41',
        '<div class="nhap kt-nhap">' + oNhap('khTT', 'T bản dày nhất (mm)') + '</div><div class="kt-dong"><span>Dạng liên kết</span><div class="chips" id="khDang"></div></div><div id="khHfMin"></div>') +
      the('4', 'Cường độ tính toán liên kết hàn', 'Bảng 4, C.1, 42', '<div id="khBang"></div>') +
      '</div></div>';
    function veHan() {
      var T = K.han, q = QUE.filter(function (x) { return x[0] === T.que; })[0] || QUE[0];
      var c = cuongDo(T.mac, pf(T.t, 10), 0);
      var ds = BETA.filter(function (b) { return b[0] === T.pp; });
      var vtCu = $('khVt').value;
      $('khVt').innerHTML = ds.map(function (b, i) { return '<option value="' + i + '">' + b[1] + '</option>'; }).join('');
      if (+T.vt >= ds.length) T.vt = '0';
      $('khVt').value = T.vt; if (vtCu == null) { }
      var b = ds[+T.vt] || ds[0], hf = pf(T.hf, 6), k = khoangHf(hf), bf = b[2][k], bs = b[3][k];
      var fwf = q[2], fws = 0.45 * c.fu, Lt = pf(T.L, 0), n = Math.max(1, Math.round(pf(T.n, 1))), Lw = Math.max(0, Lt - 10 * n), gc = pf(T.gc, 1);
      var A1 = bf * fwf, A2 = bs * fws, theoKl = A1 / A2 <= 1;
      var N = (theoKl ? A1 : A2) * hf * Lw * gc / 1000, q1 = (theoKl ? A1 : A2) * hf * gc / 100;  // kN, kN/cm
      $('khKq').innerHTML = '<div class="ts-tom td-tom kt-tom">' +
        o('f<sub>wf</sub> (kim loại đường hàn)', fwf + ' MPa', q[0] + ': f<sub>wun</sub> = ' + q[1] + ' MPa (C.1)') +
        o('f<sub>ws</sub> = 0,45f<sub>u</sub> (biên nóng chảy)', f(fws, 1) + ' MPa', c.ten + ': f<sub>u</sub> = ' + c.fu + ' MPa') +
        o('β<sub>f</sub> · β<sub>s</sub>', g(bf, 2) + ' · ' + g(bs, 2), 'Bảng 42, h<sub>f</sub> = ' + g(hf, 1) + ' mm') +
        o('β<sub>f</sub>f<sub>wf</sub> / β<sub>s</sub>f<sub>ws</sub>', f(A1, 1) + ' / ' + f(A2, 1), theoKl ? 'tỉ số ≤ 1: tính theo kim loại đường hàn (176)' : 'tỉ số &gt; 1: tính theo biên nóng chảy (177)') +
        o('L<sub>w</sub> tính toán', g(Lw, 0) + ' mm', g(Lt, 0) + ' − 10 × ' + n) +
        o('Khả năng chịu lực N', f(N, 1) + ' kN', '= ' + (theoKl ? 'β<sub>f</sub>h<sub>f</sub>L<sub>w</sub>f<sub>wf</sub>γ<sub>c</sub>' : 'β<sub>s</sub>h<sub>f</sub>L<sub>w</sub>f<sub>ws</sub>γ<sub>c</sub>'), 'nhan') +
        o('Mỗi cm đường hàn', f(q1, 2) + ' kN/cm', 'cùng h<sub>f</sub>, γ<sub>c</sub>') + '</div>' +
        (hf > 1.2 * pf(T.t, 10) ? '<div class="ghi canh">h<sub>f</sub> = ' + g(hf, 1) + ' mm lớn hơn 1,2t = ' + g(1.2 * pf(T.t, 10), 1) + ' mm của bản mỏng hơn — xem lại (Bảng 41, CHÚ THÍCH 3).</div>' : '');
      // hf min
      var TT = pf(T.TT, 12), kt = khoangT(TT);
      chips('khDang', [['0', 'Chữ T hàn 2 bên, ghép chồng, góc'], ['1', 'Góc, chữ T hàn 1 bên']], T.dang);
      var hm = kt < 0 ? 'T &lt; 4 mm: ngoài bảng' : kt > 5 ? 'T &gt; 40 mm: h<sub>f</sub> lấy theo tính toán' : HF_MIN[+T.dang][kt] + ' mm';
      $('khHfMin').innerHTML = '<div class="ts-tom td-tom kt-tom">' + o('h<sub>f,min</sub> khi T = ' + g(TT, 1) + ' mm', hm, 'hồ quang tay, tự động, cơ giới', 'nhan') + '</div>' +
        bang('', ['T (mm)', 'Chữ T 2 bên, chồng, góc', 'Góc, chữ T 1 bên'], HF_T.map(function (x, i) {
          return '<tr' + (i === kt ? ' class="sel"' : '') + '><td class="ten">' + x + '</td><td>' + HF_MIN[0][i] + '</td><td>' + HF_MIN[1][i] + '</td></tr>';
        }).join('')) +
        '<div class="goi">Áp dụng khi t ≥ 0,6T (t: bản mỏng nhất). t &lt; 0,6T: h<sub>f</sub> theo tính toán nhưng ≤ 1,2t. Thép f<sub>y</sub> &gt; 590 MPa: theo khuyến nghị công nghệ chế tạo.</div>';
      // bảng cường độ hàn
      $('khBang').innerHTML = bang('', ['Hàn đối đầu (Bảng 4)', 'Công thức', c.ten],
        '<tr><td class="ten trai">Nén, kéo, uốn — có kiểm tra không phá huỷ (theo f<sub>y</sub>)</td><td>f<sub>w</sub> = f<sub>yd</sub></td><td><b>' + f(c.fyd, 1) + '</b></td></tr>' +
        '<tr><td class="ten trai">Như trên, theo giới hạn bền</td><td>f<sub>wu</sub> = f<sub>ud</sub></td><td><b>' + f(c.fud, 1) + '</b></td></tr>' +
        '<tr><td class="ten trai">Kéo, uốn — không kiểm tra không phá huỷ</td><td>f<sub>w</sub> = 0,85f<sub>yd</sub></td><td><b>' + f(0.85 * c.fyd, 1) + '</b></td></tr>' +
        '<tr><td class="ten trai">Trượt</td><td>f<sub>vw</sub> = f<sub>v</sub></td><td><b>' + f(c.fv, 1) + '</b></td></tr>') +
        bang('', ['Hàn góc — que hàn (C.1)', 'f<sub>wun</sub>', 'f<sub>wf</sub>'], QUE.map(function (x) {
          return '<tr' + (x[0] === T.que ? ' class="sel"' : '') + '><td class="ten trai">' + x[0] + ' (TCVN 3223)</td><td>' + x[1] + '</td><td><b>' + x[2] + '</b></td></tr>';
        }).join('')) +
        bang('', ['β<sub>f</sub> / β<sub>s</sub> (Bảng 42)', 'h<sub>f</sub> 3–8', '9–12', '14–16', '&gt; 16'], BETA.map(function (x) {
          var ten = x[0] === 'td' ? 'Tự động d = 3÷5' : x[0] === 'cg' ? 'Tự động, cơ giới d = 1,4÷2' : 'Tay, cơ giới d &lt; 1,4';
          return '<tr' + (x === b ? ' class="sel"' : '') + '><td class="ten trai">' + ten + ' · ' + x[1] + '</td>' + [0, 1, 2, 3].map(function (i) { return '<td>' + g(x[2][i], 2) + ' / ' + g(x[3][i], 2) + '</td>'; }).join('') + '</tr>';
        }).join('')) +
        '<div class="goi">Đơn vị MPa. f<sub>wf</sub> = 0,55f<sub>wun</sub>/γ<sub>wm</sub> (γ<sub>wm</sub> = 1,25 khi f<sub>wun</sub> ≤ 490 MPa; 1,35 khi ≥ 590 MPa), f<sub>ws</sub> = 0,45f<sub>u</sub>. Vị trí đường hàn theo TCVN 6364:2010 (trước đây: trong máng = góc bằng; nằm = bằng; đứng = leo; ngược = ngửa).</div>';
      A.bao('Hàn góc hf = ' + g(hf, 1) + ' mm, Lw = ' + g(Lw, 0) + ' mm: N = ' + f(N, 1) + ' kN (' + (theoKl ? 'theo kim loại đường hàn' : 'theo biên nóng chảy') + ')');
      return { N: N, Lw: Lw, hf: hf, bf: bf, bs: bs, fwf: fwf, fws: fws, theoKl: theoKl };
    }
    $('khQue').innerHTML = QUE.map(function (x) { return '<option>' + x[0] + '</option>'; }).join('');
    $('khMac').innerHTML = optMac();
    $('khPp').innerHTML = PP_HAN.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join('');
    chonVao('khQue', K.han, 'que', veHan); chonVao('khMac', K.han, 'mac', veHan);
    chonVao('khPp', K.han, 'pp', veHan, function () { K.han.vt = '0'; });
    $('khVt').onchange = function () { K.han.vt = $('khVt').value; A.luu(); veHan(); };
    [['khT', 't'], ['khHf', 'hf'], ['khL', 'L'], ['khN', 'n'], ['khGc', 'gc'], ['khTT', 'T']].forEach(function (p) { A.noi(p[0], K.han, p[1], veHan); });
    chipVao('khDang', K.han, 'dang', veHan);
    $('khKq').addEventListener('click', function () {
      var r = veHan();
      A.chep('Hàn góc ' + K.han.que + ', hf = ' + g(r.hf, 1) + ' mm, Lw = ' + g(r.Lw, 0) + ' mm, βf = ' + g(r.bf, 2) + ', βs = ' + g(r.bs, 2) + ', fwf = ' + r.fwf + ', fws = ' + f(r.fws, 1) + ' MPa → N = ' + f(r.N, 1) + ' kN (TCVN 5575:2024 công thức ' + (r.theoKl ? '176' : '177') + ')', 'đường hàn');
    });

    /* ============================================================ 3. BU LÔNG */
    $('p-ktbl').innerHTML = '<div class="luoi ts-luoi"><div class="cot">' +
      the('1', 'Bu lông &amp; cấu kiện liên kết', 'TCVN 5575:2024 · 14.2.9',
        '<div class="nhap kt-nhap">' + oChon('kbCap', 'Cấp độ bền') + oChon('kbD', 'Đường kính') + oChon('kbCx', 'Cấp chính xác') + '</div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oChon('kbMac', 'Mác thép cấu kiện', 'lon') + oNhap('kbT', 't (mm)') + '</div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oNhap('kbNv', 'Số mặt cắt n<sub>v</sub>') + oNhap('kbSt', 'Σt (mm)') + oChon('kbGb', 'γ<sub>b</sub>') + oNhap('kbN', 'Lực N (kN)') + '</div>' +
        '<div class="goi">Σt: tổng chiều dày nhỏ nhất các bản cùng trượt về một phía. γ<sub>b</sub> (Bảng 44): A = 1,0 · B = 0,9 · ép mặt khi a = 1,5d, s = 2d: 0,8. γ<sub>c</sub> = 1. Nhập N để tính số bu lông.</div>') +
      the('2', 'Khả năng chịu lực một bu lông', 'bấm để sao chép', '<div id="kbKq"></div>') +
      the('3', 'Liên kết ma sát', 'bu lông 8.8, 10.9, 12.9 có kiểm soát lực siết · 14.3.3',
        '<div class="nhap kt-nhap">' + oChon('kbMu', 'Gia công bề mặt (μ)', 'lon') + oChon('kbGh', 'γ<sub>h</sub>', 'lon') + '</div><div id="kbMs" style="margin-top:10px"></div>') +
      '</div><div class="cot dinh">' +
      the('4', 'Bảng tra theo đường kính', 'C.4, C.6 · bấm dòng để chọn', '<div id="kbBang"></div><div class="nguon" id="kbBangGhi"></div>') +
      the('5', 'Khoảng cách bố trí bu lông', 'Bảng 43', '<div class="nhap kt-nhap">' + oNhap('kbDl', 'Đường kính lỗ d (mm)') + oNhap('kbTm', 't ngoài mỏng nhất (mm)') + '</div><div id="kbKc" style="margin-top:10px"></div>') +
      the('6', 'Cường độ bu lông &amp; ép mặt', 'Bảng 5, C.4, C.5', '<div id="kbCd"></div>') +
      '</div></div>';
    function lo(T, d) { var x = pf(T.dl, 0); return x > 0 ? x : (T.cx === 'A' ? d : d + 2); }
    function veBL() {
      var T = K.bl, cp = timCap(T.cap), db = timD(T.d), c = cuongDo(T.mac, pf(T.t, 10), 0), cx = T.cx === 'A' ? 'A' : 'B';
      var gb = pf(T.gb, 0) || (cx === 'A' ? 1.0 : 0.9), nv = Math.max(1, Math.round(pf(T.nv, 1))), st = pf(T.st, 10);
      var fc = fcbTra(c.fu, cx), fy540 = c.fy > 540;
      var Nvb = cp[3] * db[2] * nv * gb / 1000, Ncb = fc.v * db[0] * st * gb / 1000, Ntb = cp[4] * db[3] / 1000, Nmin = Math.min(Nvb, Ncb);
      var N = pf(T.N, 0), nb = N > 0 ? Math.ceil(N / Nmin - 1e-9) : 0;
      $('kbKq').innerHTML = '<div class="ts-tom td-tom kt-tom">' +
        o('Chịu cắt N<sub>vb</sub>', f(Nvb, 1) + ' kN', '= f<sub>vb</sub>A<sub>b</sub>n<sub>v</sub>γ<sub>b</sub>γ<sub>c</sub> · ' + cp[3] + ' × ' + db[2] + ' × ' + nv + ' × ' + g(gb, 2), 'nhan') +
        o('Ép mặt N<sub>cb</sub>', f(Ncb, 1) + ' kN', '= f<sub>cb</sub>d<sub>b</sub>Σtγ<sub>b</sub>γ<sub>c</sub> · ' + f(fc.v, 0) + ' × ' + db[0] + ' × ' + g(st, 1) + ' × ' + g(gb, 2), 'nhan') +
        o('Chịu kéo N<sub>tb</sub>', f(Ntb, 1) + ' kN', '= f<sub>tb</sub>A<sub>bn</sub>γ<sub>c</sub> · ' + cp[4] + ' × ' + db[3]) +
        o('N<sub>b,min</sub> (cắt, ép mặt)', f(Nmin, 1) + ' kN', Nvb <= Ncb ? 'quyết định bởi cắt' : 'quyết định bởi ép mặt') +
        (N > 0 ? o('Số bu lông n<sub>b</sub> ≥ N/N<sub>b,min</sub>', nb + ' bu lông', 'N = ' + g(N, 1) + ' kN · công thức (189)', 'nhan') : '') + '</div>' +
        (fy540 ? '<div class="ghi canh">Thép cấu kiện f<sub>y</sub> = ' + c.fy + ' MPa &gt; 540 MPa: f<sub>cb</sub> trong Bảng 5 chỉ áp dụng khi f<sub>y</sub> ≤ 540 MPa.</div>' : '') +
        '<div class="goi">f<sub>cb</sub> = ' + f(fc.v, 0) + ' MPa ' + (fc.cong ? '(f<sub>u</sub> = ' + c.fu + ' ngoài Bảng C.5 — tính ' + (cx === 'A' ? '1,60' : '1,35') + 'f<sub>u</sub>/1,05)' : '(Bảng C.5, ' + c.ten + ' f<sub>u</sub> = ' + c.fu + ' MPa' + (FCB.some(function (x) { return x[0] === c.fu; }) ? '' : ', nội suy') + ')') + '. Chịu cắt và kéo đồng thời: √((N<sub>v</sub>/N<sub>vb</sub>)² + (N<sub>t</sub>/N<sub>tb</sub>)²) ≤ 1 (190). Khoảng cách L giữa bu lông ngoài cùng &gt; 16d: chia n<sub>b</sub> cho β = 1 − 0,005(L/d − 16) ≥ 0,75.</div>';
      // ma sát
      var mu = MU[+T.mu] || MU[3], gh = +T.gh === 1 ? mu[3] : mu[2], cao = /^(8\.8|10\.9|12\.9)$/.test(cp[0]);
      var Vvb = cp[4] * db[3] * mu[1] / gh / 1000, Pb = cp[4] * db[3] / 1000;
      $('kbGh').innerHTML = '<option value="0">Động δ = 3÷6; tĩnh δ = 5÷6 → ' + g(mu[2], 2) + '</option><option value="1">Động δ = 1; tĩnh δ = 1÷4 → ' + g(mu[3], 2) + '</option>';
      $('kbGh').value = T.gh;
      $('kbMs').innerHTML = cao ? '<div class="ts-tom td-tom kt-tom">' +
        o('Lực trượt 1 mặt ma sát V<sub>vb</sub>', f(Vvb, 1) + ' kN', '= f<sub>tb</sub>A<sub>bn</sub>μ/γ<sub>h</sub> · μ = ' + g(mu[1], 2) + ', γ<sub>h</sub> = ' + g(gh, 2), 'nhan') +
        o('Lực siết P<sub>b</sub> = f<sub>tb</sub>A<sub>bn</sub>', f(Pb, 1) + ' kN', cp[0] + ' M' + db[0]) +
        (N > 0 ? o('Số bu lông (1 mặt ma sát, γ<sub>b</sub> = 0,8)', Math.ceil(N / (Vvb * 0.8) - 1e-9) + ' bu lông', 'n<sub>b</sub> ≥ N/(V<sub>vb</sub>n<sub>f</sub>γ<sub>b</sub>γ<sub>c</sub>); γ<sub>b</sub> = 0,8 (n &lt; 5) · 0,9 (5–9) · 1,0 (≥ 10)') : '') + '</div>' +
        '<div class="goi">Kiểm soát lực siết bằng góc quay đai ốc: γ<sub>h</sub> × 0,9. δ = chênh lệch đường kính lỗ và bu lông (mm).</div>'
        : '<div class="ghi canh">Liên kết ma sát dùng bu lông cấp 8.8, 10.9 hoặc 12.9 (5.2.2.2) — chọn lại cấp độ bền ở thẻ ①.</div>';
      // bảng theo đường kính
      $('kbBang').innerHTML = bang('', ['d', 'A<sub>b</sub>', 'A<sub>bn</sub>', 'N<sub>vb</sub>', 'N<sub>tb</sub>', 'V<sub>vb</sub>'], DBL.map(function (x) {
        return '<tr data-d="' + x[0] + '"' + (x[0] === db[0] ? ' class="sel"' : '') + '><td class="ten">M' + x[0] + '</td><td>' + x[2] + '</td><td>' + x[3] + '</td><td><b>' + f(cp[3] * x[2] * gb / 1000, 1) + '</b></td><td>' + f(cp[4] * x[3] / 1000, 1) + '</td><td>' + (cao ? f(cp[4] * x[3] * mu[1] / gh / 1000, 1) : '—') + '</td></tr>';
      }).join(''));
      $('kbBangGhi').innerHTML = 'Bu lông ' + cp[0] + ' · A (mm²), N (kN) · N<sub>vb</sub> một mặt cắt với γ<sub>b</sub> = ' + g(gb, 2) + ' · V<sub>vb</sub> một mặt ma sát (μ = ' + g(mu[1], 2) + ', γ<sub>h</sub> = ' + g(gh, 2) + '). M18, M22, M27 chỉ dùng cho cột điện, cột thiết bị phân phối điện.';
      // khoảng cách
      var d = lo(T, db[0]), tm = pf(T.tmin, 8);
      $('kbDl').placeholder = String(cx === 'A' ? db[0] : db[0] + 2);
      function mm(k) { return '<b>' + g(k * d, 0) + '</b>'; }
      $('kbKc').innerHTML = bang('', ['Khoảng cách (d = ' + g(d, 1) + ' mm, t = ' + g(tm, 1) + ' mm)', 'Quy định', 'mm'],
        '<tr><td class="ten trai">Giữa tâm lỗ — tối thiểu' + (fy540 ? ' (f<sub>y</sub> ≥ 540)' : '') + '</td><td>' + (fy540 ? '3d' : '2,5d') + '</td><td>' + mm(fy540 ? 3 : 2.5) + '</td></tr>' +
        '<tr><td class="ten trai">Giữa tâm lỗ — tối đa, hàng ngoài cùng không có thép góc viền</td><td>min(8d; 12t)</td><td><b>' + g(Math.min(8 * d, 12 * tm), 0) + '</b></td></tr>' +
        '<tr><td class="ten trai">Giữa tâm lỗ — tối đa, hàng giữa (hoặc có thép góc viền): kéo · nén</td><td>min(16d; 24t) · min(12d; 18t)</td><td><b>' + g(Math.min(16 * d, 24 * tm), 0) + ' · ' + g(Math.min(12 * d, 18 * tm), 0) + '</b></td></tr>' +
        '<tr><td class="ten trai">Tâm lỗ tới mép — tối thiểu dọc lực' + (fy540 ? ' (f<sub>y</sub> ≥ 540)' : '') + '</td><td>' + (fy540 ? '2,5d' : '2d') + '</td><td>' + mm(fy540 ? 2.5 : 2) + '</td></tr>' +
        '<tr><td class="ten trai">Tâm lỗ tới mép — tối thiểu vuông góc lực: mép cắt · mép cán</td><td>1,5d · 1,2d</td><td><b>' + g(1.5 * d, 0) + ' · ' + g(1.2 * d, 0) + '</b></td></tr>' +
        '<tr><td class="ten trai">Tâm lỗ tới mép — tối đa</td><td>min(4d; 8t)</td><td><b>' + g(Math.min(4 * d, 8 * tm), 0) + '</b></td></tr>' +
        '<tr><td class="ten trai">Liên kết ma sát — tối thiểu tới mép (mọi phương)</td><td>1,3d</td><td>' + mm(1.3) + '</td></tr>' +
        '<tr><td class="ten trai">Bố trí so le — tối thiểu dọc lực</td><td>u + 1,5d</td><td>u + ' + g(1.5 * d, 0) + '</td></tr>') +
        '<div class="goi">d: đường kính lỗ — cấp chính xác A: d = d<sub>b</sub>; trường hợp khác d = d<sub>b</sub> + 1, 2 hoặc 3 mm (để trống ô = d<sub>b</sub> + 2). t: chiều dày cấu kiện bên ngoài mỏng nhất; u: khoảng cách ngang giữa các hàng lỗ.</div>';
      // cường độ
      $('kbCd').innerHTML = bang('', ['Cấp', 'f<sub>ub</sub>', 'f<sub>yb</sub>', 'f<sub>vb</sub>', 'f<sub>tb</sub>'], CAP.map(function (x) {
        return '<tr' + (x[0] === cp[0] ? ' class="sel"' : '') + '><td class="ten">' + x[0] + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td><td><b>' + x[3] + '</b></td><td><b>' + x[4] + '</b></td></tr>';
      }).join('')) +
        '<div class="goi">f<sub>vb</sub> = 0,42 · 0,41 · 0,4 · 0,4 · 0,35f<sub>ub</sub>; f<sub>tb</sub> = 0,45 · 0,41 · 0,54 · 0,7 · 0,7f<sub>ub</sub> (lần lượt 5.6 · 5.8 · 8.8 · 10.9 · 12.9). Bu lông móng, bu lông neo: f<sub>ba</sub> = 0,8f<sub>y</sub>; bu lông chữ U: 0,85f<sub>y</sub>.</div>' +
        bang('', ['f<sub>u</sub> thép', 'f<sub>cb</sub> cấp A', 'f<sub>cb</sub> cấp B'], FCB.map(function (x) {
          return '<tr' + (x[0] === c.fu ? ' class="sel"' : '') + '><td class="ten">' + x[0] + '</td><td>' + x[1] + '</td><td>' + x[2] + '</td></tr>';
        }).join('')) + '<div class="goi">Bảng C.5, đơn vị MPa · áp dụng cho thép cấu kiện f<sub>y</sub> ≤ 540 MPa.</div>';
      A.bao('Bu lông ' + cp[0] + ' M' + db[0] + ': Nvb = ' + f(Nvb, 1) + ' kN, Ncb = ' + f(Ncb, 1) + ' kN, Ntb = ' + f(Ntb, 1) + ' kN');
      return { cp: cp, db: db, Nvb: Nvb, Ncb: Ncb, Ntb: Ntb, nb: nb, N: N };
    }
    $('kbCap').innerHTML = CAP.map(function (x) { return '<option>' + x[0] + '</option>'; }).join('');
    $('kbD').innerHTML = DBL.map(function (x) { return '<option value="' + x[0] + '">M' + x[0] + '</option>'; }).join('');
    $('kbCx').innerHTML = '<option value="A">A</option><option value="B">B</option>';
    $('kbMac').innerHTML = optMac();
    $('kbGb').innerHTML = '<option value="">Tự động</option><option value="1">1,0</option><option value="0.9">0,9</option><option value="0.8">0,8</option>';
    $('kbMu').innerHTML = MU.map(function (x, i) { return '<option value="' + i + '">' + x[0] + ' — μ = ' + String(x[1]).replace('.', ',') + '</option>'; }).join('');
    [['kbCap', 'cap'], ['kbD', 'd'], ['kbCx', 'cx'], ['kbMac', 'mac'], ['kbGb', 'gb'], ['kbMu', 'mu'], ['kbGh', 'gh']].forEach(function (p) { chonVao(p[0], K.bl, p[1], veBL); });
    [['kbT', 't'], ['kbNv', 'nv'], ['kbSt', 'st'], ['kbN', 'N'], ['kbDl', 'dl'], ['kbTm', 'tmin']].forEach(function (p) { A.noi(p[0], K.bl, p[1], veBL); });
    $('kbBang').onclick = function (e) { var r = e.target.closest('tr[data-d]'); if (!r) return; K.bl.d = r.dataset.d; $('kbD').value = K.bl.d; A.luu(); veBL(); $('kbKq').closest('.the').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    $('kbKq').addEventListener('click', function () {
      var r = veBL();
      A.chep('Bu lông ' + r.cp[0] + ' M' + r.db[0] + ' cấp chính xác ' + K.bl.cx + ': Nvb = ' + f(r.Nvb, 1) + ' kN, Ncb = ' + f(r.Ncb, 1) + ' kN, Ntb = ' + f(r.Ntb, 1) + ' kN' + (r.N > 0 ? '; N = ' + g(r.N, 1) + ' kN → ' + r.nb + ' bu lông' : '') + ' (TCVN 5575:2024 mục 14.2.9)', 'bu lông');
    });

    /* ============================================================ 4. ỔN ĐỊNH NÉN */
    $('p-ktod').innerHTML = '<div class="luoi ts-luoi"><div class="cot">' +
      the('1', 'Thanh chịu nén đúng tâm', 'TCVN 5575:2024 · 7.1.2.1',
        '<div class="nhap kt-nhap">' + oChon('koMac', 'Mác thép', 'lon') + oNhap('koT', 't (mm)') + '</div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oNhap('koL', 'Chiều dài L (m)') + oNhap('koMu', 'Hệ số μ') + oNhap('koI', 'Bán kính i (cm)') + '</div>' +
        '<div class="kt-dong"><span>μ thường gặp</span><div class="chips" id="koMuC"></div></div>' +
        '<div class="kt-dong"><span>Loại tiết diện</span><div class="chips" id="koLoai"></div></div>' +
        '<div class="nhap kt-nhap" style="margin-top:10px">' + oNhap('koA', 'Diện tích A (cm²)') + oNhap('koN', 'Lực nén N (kN)') + oNhap('koGc', 'γ<sub>c</sub>') + '</div>' +
        '<div class="goi">Nhập A, N nếu muốn kiểm tra N/(φAf<sub>yd</sub>γ<sub>c</sub>) ≤ 1 (6). Bán kính quán tính i lấy theo trục tính ổn định.</div>') +
      the('2', 'Hệ số ổn định φ', 'bấm để sao chép', '<div id="koKq"></div>') +
      the('3', 'Loại tiết diện (Bảng 7)', '', '<div id="koLoaiBang"></div>') +
      '</div><div class="cot dinh">' +
      the('4', 'Bảng D.1 — hệ số φ', 'nén đúng tâm', '<div id="koD1"></div>') +
      the('5', 'Độ mảnh giới hạn λ<sub>u</sub>', 'Bảng 33, 34', '<div id="koGh"></div>') +
      '</div></div>';
    function veOD() {
      var T = K.od, c = cuongDo(T.mac, pf(T.t, 10), 0), Lm = pf(T.L, 3), mu = pf(T.mu, 1), i = pf(T.i, 5);
      var lam = i > 0 ? mu * Lm * 100 / i : NaN, lb = lam * Math.sqrt(c.fyd / E), p = phi(lb, T.loai), P = LOAI[T.loai] || LOAI.b;
      chips('koMuC', [['2', '2 (công xôn)'], ['1', '1 (khớp – khớp)'], ['0.7', '0,7 (ngàm – khớp)'], ['0.5', '0,5 (ngàm – ngàm)']], T.mu);
      chips('koLoai', [['a', 'a'], ['b', 'b'], ['c', 'c']], T.loai);
      var Am = pf(T.A, 0), N = pf(T.N, 0), gc = pf(T.gc, 1), Ncr = Am > 0 ? p * Am * 100 * c.fyd * gc / 1000 : 0;
      $('koKq').innerHTML = '<div class="ts-tom td-tom kt-tom">' +
        o('Độ mảnh λ = μL/i', g(lam, 1), 'L<sub>ef</sub> = ' + g(mu * Lm, 3) + ' m, i = ' + g(i, 2) + ' cm') +
        o('Độ mảnh quy ước λ̄ = λ√(f<sub>yd</sub>/E)', f(lb, 3), c.ten + ': f<sub>yd</sub> = ' + f(c.fyd, 1) + ' MPa') +
        o('Hệ số φ (loại ' + T.loai + ')', f(p, 3), 'α = ' + g(P[0], 2) + ', β = ' + g(P[1], 2) + ' · công thức (7), (8)', 'nhan') +
        (Am > 0 ? o('Khả năng chịu nén φAf<sub>yd</sub>γ<sub>c</sub>', f(Ncr, 1) + ' kN', 'A = ' + g(Am, 2) + ' cm², γ<sub>c</sub> = ' + g(gc, 2), 'nhan') : '') +
        (Am > 0 && N > 0 ? o('N/(φAf<sub>yd</sub>γ<sub>c</sub>)', f(N / Ncr, 3), N <= Ncr ? 'đạt ≤ 1' : 'KHÔNG ĐẠT', N <= Ncr ? '' : 'loi') : '') + '</div>' +
        (lb >= P[2] ? '<div class="goi">λ̄ ≥ ' + g(P[2], 1) + ': φ lấy không lớn hơn 7,6/λ̄² = ' + f(7.6 / (lb * lb), 3) + '.</div>' : '') +
        (lb < 0.6 && T.loai !== 'c' ? '<div class="goi">λ̄ &lt; 0,6: lấy φ = 1 với tiết diện loại a, b.</div>' : '') +
        (lam > 120 ? '<div class="ghi canh">λ = ' + g(lam, 0) + ' — đối chiếu độ mảnh giới hạn λ<sub>u</sub> ở thẻ ⑤ (cột chính: 180 − 60α).</div>' : '');
      $('koLoaiBang').innerHTML = bang('', ['Loại', 'Tiết diện điển hình', 'α', 'β'],
        '<tr' + (T.loai === 'a' ? ' class="sel"' : '') + '><td class="ten">a</td><td class="trai">Ống tròn, hộp tạo hình (cán) kín</td><td>0,03</td><td>0,06</td></tr>' +
        '<tr' + (T.loai === 'b' ? ' class="sel"' : '') + '><td class="ten">b</td><td class="trai">Chữ I cán, I hàn (uốn dọc quanh trục khoẻ x–x), hộp hàn, tiết diện tổ hợp bản, chữ thập, thép góc đôi, góc chữ V</td><td>0,04</td><td>0,09</td></tr>' +
        '<tr' + (T.loai === 'c' ? ' class="sel"' : '') + '><td class="ten">c</td><td class="trai">Chữ I, H quanh trục yếu (trục song song bản bụng), chữ U, chữ T, thép góc ghép chữ T</td><td>0,04</td><td>0,14</td></tr>') +
        '<div class="goi">Xem đúng hình vẽ trục x–x, y–y trong Bảng 7. Thép chữ I cán cao hơn 500 mm khi tính ổn định trong mặt phẳng bản bụng lấy loại a.</div>';
      var gan = -1, kc = 1e9;
      D1.forEach(function (r, k) { var d = Math.abs(r[0] - lb); if (d < kc) { kc = d; gan = k; } });
      $('koD1').innerHTML = bang('kt-d1', ['λ̄', 'a', 'b', 'c'], D1.map(function (r, k) {
        return '<tr data-lb="' + r[0] + '"' + (k === gan ? ' class="sel"' : '') + '><td class="ten">' + f(r[0], 1) + '</td><td' + (T.loai === 'a' ? ' class="kt-cot"' : '') + '>' + f(r[1], 3) + '</td><td' + (T.loai === 'b' ? ' class="kt-cot"' : '') + '>' + f(r[2], 3) + '</td><td' + (T.loai === 'c' ? ' class="kt-cot"' : '') + '>' + f(r[3], 3) + '</td></tr>';
      }).join('')) + '<div class="goi">Giá trị nguyên văn Bảng D.1; dòng tô là λ̄ gần nhất với λ̄ đang tính. Với λ̄ ở giữa hai dòng, φ ở thẻ ② tính đúng theo công thức (7).</div>';
      A.bao('λ = ' + g(lam, 1) + ', λ̄ = ' + f(lb, 3) + ' → φ = ' + f(p, 3) + ' (loại ' + T.loai + ', ' + c.ten + ')');
      return { lam: lam, lb: lb, p: p, c: c, Ncr: Ncr };
    }
    $('koGh').innerHTML = bang('', ['Cấu kiện chịu nén (Bảng 33)', 'λ<sub>u</sub>'],
      '<tr><td class="ten trai">Thanh cánh, thanh xiên gối tựa, thanh đứng gối tựa của giàn phẳng, lưới thanh không gian (ống, 2 góc, cao ≤ 50 m)</td><td>180 − 60α</td></tr>' +
      '<tr><td class="ten trai">Như trên, kết cấu không gian rỗng thép góc đơn hoặc cao &gt; 50 m</td><td>120</td></tr>' +
      '<tr><td class="ten trai">Các thanh khác của giàn phẳng, kết cấu không gian (hàn, ống, 2 góc) · góc đơn liên kết bu lông</td><td>210 − 60α · 220 − 40α</td></tr>' +
      '<tr><td class="ten trai">Thanh cánh trên giàn không chống giữ tạm khi lắp dựng</td><td>220</td></tr>' +
      '<tr><td class="ten trai">Cột chính</td><td><b>180 − 60α</b></td></tr>' +
      '<tr><td class="ten trai">Cột phụ (khung tường, cửa trời…), thanh giằng cột rỗng, giằng đứng giữa các cột, dầm và xà gồ có kể làm việc chịu nén</td><td>210 − 60α</td></tr>' +
      '<tr><td class="ten trai">Thanh giằng khác, thanh giảm chiều dài tính toán, thanh không chịu lực</td><td>200</td></tr>' +
      '<tr><td class="ten trai">Thanh chữ T, chữ thập của kết cấu không gian rỗng chịu gió (mặt phẳng thẳng đứng)</td><td>150</td></tr>') +
      '<div class="goi">α = N/(φAf<sub>yd</sub>γ<sub>c</sub>), lấy không nhỏ hơn 0,5.</div>' +
      bang('', ['Cấu kiện chịu kéo (Bảng 34)', 'Động', 'Tĩnh', 'Cầu trục'],
        '<tr><td class="ten trai">Thanh cánh, thanh xiên gối tựa của giàn phẳng, lưới thanh không gian</td><td>250</td><td>400</td><td>250</td></tr>' +
        '<tr><td class="ten trai">Các thanh khác của giàn, lưới thanh không gian</td><td>350</td><td>400</td><td>300</td></tr>' +
        '<tr><td class="ten trai">Cánh dưới dầm (giàn) đỡ cầu trục</td><td>—</td><td>—</td><td>150</td></tr>' +
        '<tr><td class="ten trai">Hệ giằng đứng giữa các cột (dưới dầm cầu trục)</td><td>300</td><td>300</td><td>200</td></tr>' +
        '<tr><td class="ten trai">Các thanh giằng khác</td><td>400</td><td>400</td><td>300</td></tr>') +
      '<div class="goi">Động: tải động đặt trực tiếp lên kết cấu. Giằng có độ võng do trọng lượng bản thân ≤ L/150 chịu tải tĩnh: λ<sub>u</sub> = 500. Kết cấu không chịu tải động: chỉ kiểm tra thanh kéo trong mặt phẳng thẳng đứng. Cột điện xem đủ Bảng 34.</div>';
    $('koMac').innerHTML = optMac();
    chonVao('koMac', K.od, 'mac', veOD);
    [['koT', 't'], ['koL', 'L'], ['koMu', 'mu'], ['koI', 'i'], ['koA', 'A'], ['koN', 'N'], ['koGc', 'gc']].forEach(function (p) { A.noi(p[0], K.od, p[1], veOD); });
    $('koMuC').onclick = function (e) { var c = e.target.closest('[data-v]'); if (!c) return; K.od.mu = c.dataset.v; $('koMu').value = K.od.mu; A.danhDau($('koMu')); A.luu(); veOD(); };
    chipVao('koLoai', K.od, 'loai', veOD);
    $('koKq').addEventListener('click', function () {
      var r = veOD();
      A.chep(r.c.ten + ': λ = ' + g(r.lam, 1) + ', λ̄ = ' + f(r.lb, 3) + ', tiết diện loại ' + K.od.loai + ' → φ = ' + f(r.p, 3) + (r.Ncr ? '; φAfydγc = ' + f(r.Ncr, 1) + ' kN' : '') + ' (TCVN 5575:2024 mục 7.1.2.1)', 'hệ số φ');
    });

    function dongBo() {
      $('kvMac').value = K.vl.mac; $('kvT').value = K.vl.t;
      $('khQue').value = K.han.que; $('khMac').value = K.han.mac; $('khPp').value = K.han.pp;
      $('kbCap').value = K.bl.cap; $('kbD').value = K.bl.d; $('kbCx').value = K.bl.cx; $('kbMac').value = K.bl.mac; $('kbGb').value = K.bl.gb; $('kbMu').value = K.bl.mu;
      $('koMac').value = K.od.mac; $('koMu').value = K.od.mu;
    }
    veVL(); veHan(); veBL(); veOD();
    return {
      ve: function (id) {
        dongBo();
        if (id === 'ktvl') veVL(); else if (id === 'kthan') veHan(); else if (id === 'ktbl') veBL(); else if (id === 'ktod') veOD();
      }
    };
  };
})();
