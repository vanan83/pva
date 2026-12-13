/* PVA Tra cứu Xây dựng — LÕI NỘI LỰC DẦM MỘT NHỊP (không giao diện).
 * Đơn vị: m, kN, kN·m. Quy ước: P, q hướng xuống là dương; mômen tập trung M quay theo chiều
 * kim đồng hồ là dương; mômen uốn M(x) dương khi thớ dưới chịu kéo; Q(x) dương khi phản lực trái hướng lên.
 *
 * Cách giải: mọi trường hợp liên kết đều viết qua 2 ẩn ở đầu trái — RA (lực cắt ngay phải gối trái)
 * và M0 (mômen ngay phải gối trái):  Q(x) = RA + Qtải(x),  M(x) = M0 + RA·x + Mtải(x).
 * Hai điều kiện biên tuỳ liên kết (EI không đổi, đầu ngàm trái: v(0) = v'(0) = 0):
 *   khớp–khớp  : M0 = 0,       M(L) = 0
 *   ngàm–tự do : Q(L) = 0,     M(L) = 0
 *   ngàm–khớp  : M(L) = 0,     ∫(L−x)M dx = 0        (võng tại B = 0)
 *   khớp–ngàm  : M0 = 0,       ∫x·M dx = 0            (v(L) = v'(L) = 0, khử góc xoay đầu trái)
 *   ngàm–ngàm  : ∫(L−x)M = 0,  ∫M dx = 0              (võng, góc xoay tại B = 0)
 *   tự do–ngàm : RA = 0,       M0 = 0
 * M(x) là đa thức từng đoạn bậc ≤ 3 → tích phân Gauss 3 điểm trên từng đoạn là chính xác. */
(function (goc) {
  'use strict';

  var GOI = {
    kk: { ten: 'Khớp – khớp', ngan: 'Dầm đơn giản', trai: 'khop', phai: 'lan' },
    nt: { ten: 'Công xôn ngàm trái', ngan: 'Công xôn', trai: 'ngam', phai: 'tudo' },
    tn: { ten: 'Công xôn ngàm phải', ngan: 'Công xôn', trai: 'tudo', phai: 'ngam' },
    nk: { ten: 'Ngàm – khớp', ngan: 'Ngàm – khớp', trai: 'ngam', phai: 'lan' },
    kn: { ten: 'Khớp – ngàm', ngan: 'Khớp – ngàm', trai: 'khop', phai: 'ngam' },
    nn: { ten: 'Ngàm – ngàm', ngan: 'Ngàm – ngàm', trai: 'ngam', phai: 'ngam' }
  };

  var GX = [-Math.sqrt(0.6), 0, Math.sqrt(0.6)], GW = [5 / 9, 8 / 9, 5 / 9];

  /* goi: mã liên kết; L: nhịp (m); tai: [{loai:'P',P,a} | {loai:'q',q1,q2,x1,x2} | {loai:'M',M,a}] */
  function giai(goi, L, tai) {
    if (!GOI[goi]) throw new Error('Liên kết không hợp lệ');
    if (!(L > 0)) throw new Error('Nhịp L phải > 0');

    // nội lực do riêng tải (chưa kể RA, M0); phai = true: giới hạn bên phải tại x (kể tải đặt đúng x)
    function doTai(x, phai) {
      var V = 0, M = 0;
      tai.forEach(function (t) {
        if (t.loai === 'P') {
          if (t.a < x || (phai && t.a === x)) { V -= t.P; M -= t.P * (x - t.a); }
        } else if (t.loai === 'M') {
          if (t.a < x || (phai && t.a === x)) M += t.M;
        } else if (t.loai === 'q') {
          if (!(t.x2 > t.x1) || x <= t.x1) return;
          var u = Math.min(x, t.x2) - t.x1, k = (t.q2 - t.q1) / (t.x2 - t.x1);
          var F = t.q1 * u + k * u * u / 2, Mo = t.q1 * u * u / 2 + k * u * u * u / 3;
          V -= F; M -= (x - t.x1) * F - Mo;
        }
      });
      return { V: V, M: M };
    }

    var diem = [0, L];
    tai.forEach(function (t) {
      if (t.loai === 'q') diem.push(t.x1, t.x2); else diem.push(t.a);
    });
    diem = diem.filter(function (x) { return x >= 0 && x <= L; }).sort(function (p, q) { return p - q; })
      .filter(function (x, i, a) { return i === 0 || x - a[i - 1] > 1e-12; });

    function tichPhan(RA, M0) {           // [∫M, ∫x·M]
      var I1 = 0, Ix = 0;
      for (var i = 0; i + 1 < diem.length; i++) {
        var a = diem[i], b = diem[i + 1], h = (b - a) / 2, c = (a + b) / 2;
        for (var j = 0; j < 3; j++) {
          var x = c + h * GX[j], m = M0 + RA * x + doTai(x, false).M;
          I1 += GW[j] * h * m; Ix += GW[j] * h * x * m;
        }
      }
      return [I1, Ix];
    }
    function dieuKien(RA, M0) {
      var cuoi = doTai(L, true), QL = RA + cuoi.V, ML = M0 + RA * L + cuoi.M;
      switch (goi) {
        case 'kk': return [M0, ML];
        case 'nt': return [QL, ML];
        case 'tn': return [RA, M0];
        case 'nk': var t = tichPhan(RA, M0); return [ML, L * t[0] - t[1]];
        case 'kn': t = tichPhan(RA, M0); return [M0, t[1]];
        case 'nn': t = tichPhan(RA, M0); return [L * t[0] - t[1], t[0]];
      }
    }
    // điều kiện tuyến tính theo (RA, M0) → giải hệ 2×2
    var c0 = dieuKien(0, 0), cR = dieuKien(1, 0), cM = dieuKien(0, 1);
    var a11 = cR[0] - c0[0], a12 = cM[0] - c0[0], a21 = cR[1] - c0[1], a22 = cM[1] - c0[1];
    var det = a11 * a22 - a12 * a21;
    if (Math.abs(det) < 1e-14) throw new Error('Hệ không giải được');
    var RA = (-c0[0] * a22 + c0[1] * a12) / det;
    var M0 = (-a11 * c0[1] + a21 * c0[0]) / det;

    function Q(x, phai) { return RA + doTai(x, phai).V; }
    function M(x, phai) { return M0 + RA * x + doTai(x, phai).M; }
    var tongTai = -doTai(L, true).V;

    // điểm lấy mẫu (giữ bước nhảy tại lực tập trung) + cực trị
    var mau = [];
    for (var i = 0; i + 1 < diem.length; i++) {
      var a = diem[i], b = diem[i + 1], n = Math.max(4, Math.ceil((b - a) / L * 240));
      for (var j = 0; j <= n; j++) {
        var x = a + (b - a) * j / n, ph = j === 0 ? true : j === n ? false : true;
        mau.push({ x: x, Q: Q(x, ph), M: M(x, ph) });
      }
    }
    // M đạt cực trị nơi Q đổi dấu trong một đoạn (Q liên tục trong đoạn) → chia đôi tìm nghiệm
    var ung = mau.slice();
    for (var k = 0; k + 1 < mau.length; k++) {
      var p1 = mau[k], p2 = mau[k + 1];
      if (p2.x > p1.x && p1.Q * p2.Q < 0) {
        var lo = p1.x, hi = p2.x, flo = p1.Q;
        for (var it = 0; it < 60; it++) {
          var mid = (lo + hi) / 2, fm = Q(mid, false);
          if (fm * flo > 0) { lo = mid; flo = fm; } else hi = mid;
        }
        var xr = (lo + hi) / 2;
        ung.push({ x: xr, Q: 0, M: M(xr, false), cucTri: true });
      }
    }
    function lonNhat(f) { return ung.reduce(function (m, p) { return f(p) > f(m) ? p : m; }, ung[0]); }
    var mMax = lonNhat(function (p) { return p.M; }), mMin = lonNhat(function (p) { return -p.M; });
    var qMax = lonNhat(function (p) { return Math.abs(p.Q); });

    return {
      goi: goi, L: L, tai: tai, diem: diem, mau: mau, Q: Q, M: M,
      RA: GOI[goi].trai === 'tudo' ? 0 : RA,
      MA: GOI[goi].trai === 'ngam' ? M0 : 0,
      RB: GOI[goi].phai === 'tudo' ? 0 : tongTai - RA,
      MB: GOI[goi].phai === 'ngam' ? M(L, true) : 0,
      tongTai: tongTai,
      Mmax: mMax.M > 1e-9 ? { x: mMax.x, v: mMax.M } : null,
      Mmin: mMin.M < -1e-9 ? { x: mMin.x, v: mMin.M } : null,
      Qmax: { x: qMax.x, v: qMax.Q }
    };
  }

  /* ---------------- BẢNG TRA SƠ ĐỒ (công thức) ----------------
   * Mỗi dòng công thức: [vế trái, biểu thức HTML, hàm giá trị(p), đơn vị, khoá đối chiếu].
   * Khoá đối chiếu (để kiểm tự động với bộ giải): RA, RB, MA, MB (trị tuyệt đối), Mp (M dương lớn nhất),
   * Mt / Mf (|M| ngay trái / phải điểm đặt tải a). p = {L, a, b, P, q, M}. */
  function F(t, m) { return '<span class="fr"><i>' + t + '</i><i>' + m + '</i></span>'; }
  function P(P, a) { return { loai: 'P', P: P, a: a }; }
  function Q(q1, q2, x1, x2) { return { loai: 'q', q1: q1, q2: q2, x1: x1, x2: x2 }; }
  function Mc(M, a) { return { loai: 'M', M: M, a: a }; }
  var e = 1e-9;
  function mot(tai, loai) { return tai.length === 1 && tai[0].loai === loai; }
  function qDeu(t, L) { return mot(t, 'q') && Math.abs(t[0].q1 - t[0].q2) < e && t[0].q1 !== 0 && Math.abs(t[0].x1) < e && Math.abs(t[0].x2 - L) < e; }
  function pGiua(t, L) { return mot(t, 'P') && Math.abs(t[0].a - L / 2) < e; }
  function pTrong(t, L) { return mot(t, 'P') && t[0].a > 0 && t[0].a < L; }
  function mTrong(t, L) { return mot(t, 'M') && t[0].a > 0 && t[0].a < L; }
  var l2 = 'l²', l3 = 'l³';

  var MAU = [
    // ---------- dầm đơn giản
    { id: 'KK_q', goi: 'kk', ten: 'q phân bố đều', tom: 'M = ql²/8', tai: function (L) { return [Q(20, 20, 0, L)]; }, khop: qDeu,
      ct: [['R<sub>A</sub> = R<sub>B</sub>', F('ql', '2'), function (p) { return p.q * p.L / 2; }, 'kN', 'RA'],
        ['M<sub>max</sub>', F('ql²', '8') + ' <small>giữa nhịp</small>', function (p) { return p.q * p.L * p.L / 8; }, 'kN·m', 'Mp']] },
    { id: 'KK_P2', goi: 'kk', ten: 'P giữa nhịp', tom: 'M = Pl/4', tai: function (L) { return [P(50, L / 2)]; }, khop: pGiua,
      ct: [['R<sub>A</sub> = R<sub>B</sub>', F('P', '2'), function (p) { return p.P / 2; }, 'kN', 'RA'],
        ['M<sub>max</sub>', F('Pl', '4'), function (p) { return p.P * p.L / 4; }, 'kN·m', 'Mp']] },
    { id: 'KK_P', goi: 'kk', ten: 'P tại a', tom: 'M = Pab/l', tai: function (L) { return [P(50, L / 3)]; }, khop: pTrong,
      ct: [['R<sub>A</sub>', F('Pb', 'l'), function (p) { return p.P * p.b / p.L; }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('Pa', 'l'), function (p) { return p.P * p.a / p.L; }, 'kN', 'RB'],
        ['M<sub>max</sub>', F('Pab', 'l') + ' <small>tại x = a</small>', function (p) { return p.P * p.a * p.b / p.L; }, 'kN·m', 'Mp']] },
    { id: 'KK_M', goi: 'kk', ten: 'Mômen M tại a', tom: 'M = Ma/l; Mb/l', tai: function (L) { return [Mc(40, L / 3)]; }, khop: mTrong,
      ct: [['R<sub>A</sub> = R<sub>B</sub>', F('M', 'l') + ' <small>ngược chiều nhau</small>', function (p) { return Math.abs(p.M) / p.L; }, 'kN', 'RA'],
        ['M<sub>trái a</sub>', F('Ma', 'l'), function (p) { return Math.abs(p.M) * p.a / p.L; }, 'kN·m', 'Mt'],
        ['M<sub>phải a</sub>', F('Mb', 'l'), function (p) { return Math.abs(p.M) * p.b / p.L; }, 'kN·m', 'Mf']] },
    { id: 'KK_t', goi: 'kk', ten: 'Tam giác 0 → q', tom: 'M = ql²/9√3', tai: function (L) { return [Q(0, 20, 0, L)]; },
      khop: function (t, L) { return mot(t, 'q') && Math.abs(t[0].q1) < e && t[0].q2 !== 0 && Math.abs(t[0].x1) < e && Math.abs(t[0].x2 - L) < e; },
      ct: [['R<sub>A</sub>', F('ql', '6'), function (p) { return p.q * p.L / 6; }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('ql', '3'), function (p) { return p.q * p.L / 3; }, 'kN', 'RB'],
        ['M<sub>max</sub>', F('ql²', '9√3') + ' <small>tại x = l/√3</small>', function (p) { return p.q * p.L * p.L / (9 * Math.sqrt(3)); }, 'kN·m', 'Mp']] },
    // ---------- công xôn (ngàm trái)
    { id: 'CX_q', goi: 'nt', ten: 'q phân bố đều', tom: 'M = ql²/2', tai: function (L) { return [Q(10, 10, 0, L)]; }, khop: qDeu,
      ct: [['R<sub>A</sub> = Q<sub>max</sub>', 'ql', function (p) { return p.q * p.L; }, 'kN', 'RA'],
        ['M<sub>A</sub>', F('ql²', '2') + ' <small>thớ trên căng</small>', function (p) { return p.q * p.L * p.L / 2; }, 'kN·m', 'MA']] },
    { id: 'CX_P', goi: 'nt', ten: 'P ở đầu tự do', tom: 'M = Pl', tai: function (L) { return [P(20, L)]; },
      khop: function (t, L) { return mot(t, 'P') && Math.abs(t[0].a - L) < e; },
      ct: [['R<sub>A</sub> = Q', 'P', function (p) { return p.P; }, 'kN', 'RA'],
        ['M<sub>A</sub>', 'P·l <small>thớ trên căng</small>', function (p) { return p.P * p.L; }, 'kN·m', 'MA']] },
    { id: 'CX_Pa', goi: 'nt', ten: 'P tại a', tom: 'M = Pa', tai: function (L) { return [P(20, L / 2)]; }, khop: function (t, L) { return mot(t, 'P') && t[0].a > 0 && t[0].a <= L; },
      ct: [['R<sub>A</sub> = Q', 'P <small>(đoạn 0 – a)</small>', function (p) { return p.P; }, 'kN', 'RA'],
        ['M<sub>A</sub>', 'P·a', function (p) { return p.P * p.a; }, 'kN·m', 'MA']] },
    { id: 'CX_M', goi: 'nt', ten: 'M ở đầu tự do', tom: 'M = hằng số', tai: function (L) { return [Mc(30, L)]; },
      khop: function (t, L) { return mot(t, 'M') && Math.abs(t[0].a - L) < e; },
      ct: [['M<sub>A</sub> = M(x)', 'M <small>không đổi suốt nhịp</small>', function (p) { return Math.abs(p.M); }, 'kN·m', 'MA'],
        ['Q', '0', function () { return 0; }, 'kN', 'RA']] },
    { id: 'CX_t', goi: 'nt', ten: 'Tam giác, q tại ngàm', tom: 'M = ql²/6', tai: function (L) { return [Q(20, 0, 0, L)]; },
      khop: function (t, L) { return mot(t, 'q') && Math.abs(t[0].q2) < e && t[0].q1 !== 0 && Math.abs(t[0].x1) < e && Math.abs(t[0].x2 - L) < e; },
      ct: [['R<sub>A</sub>', F('ql', '2'), function (p) { return p.q * p.L / 2; }, 'kN', 'RA'],
        ['M<sub>A</sub>', F('ql²', '6') + ' <small>thớ trên căng</small>', function (p) { return p.q * p.L * p.L / 6; }, 'kN·m', 'MA']] },
    // ---------- ngàm – khớp (ngàm A bên trái)
    { id: 'NK_q', goi: 'nk', ten: 'q phân bố đều', tom: 'M_A = ql²/8', tai: function (L) { return [Q(20, 20, 0, L)]; }, khop: qDeu,
      ct: [['M<sub>A</sub>', F('ql²', '8'), function (p) { return p.q * p.L * p.L / 8; }, 'kN·m', 'MA'],
        ['R<sub>A</sub>', F('5ql', '8'), function (p) { return 5 * p.q * p.L / 8; }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('3ql', '8'), function (p) { return 3 * p.q * p.L / 8; }, 'kN', 'RB'],
        ['M<sub>nhịp</sub>', F('9ql²', '128') + ' <small>tại x = 5l/8</small>', function (p) { return 9 * p.q * p.L * p.L / 128; }, 'kN·m', 'Mp']] },
    { id: 'NK_P2', goi: 'nk', ten: 'P giữa nhịp', tom: 'M_A = 3Pl/16', tai: function (L) { return [P(50, L / 2)]; }, khop: pGiua,
      ct: [['M<sub>A</sub>', F('3Pl', '16'), function (p) { return 3 * p.P * p.L / 16; }, 'kN·m', 'MA'],
        ['R<sub>A</sub>', F('11P', '16'), function (p) { return 11 * p.P / 16; }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('5P', '16'), function (p) { return 5 * p.P / 16; }, 'kN', 'RB'],
        ['M<sub>dưới P</sub>', F('5Pl', '32'), function (p) { return 5 * p.P * p.L / 32; }, 'kN·m', 'Mp']] },
    { id: 'NK_P', goi: 'nk', ten: 'P tại a', tom: 'M_A = Pab(l+b)/2l²', tai: function (L) { return [P(50, L / 3)]; }, khop: pTrong,
      ct: [['M<sub>A</sub>', F('Pab(l + b)', '2' + l2), function (p) { return p.P * p.a * p.b * (p.L + p.b) / (2 * p.L * p.L); }, 'kN·m', 'MA'],
        ['R<sub>A</sub>', F('Pb(3l² − b²)', '2' + l3), function (p) { return p.P * p.b * (3 * p.L * p.L - p.b * p.b) / (2 * Math.pow(p.L, 3)); }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('Pa²(3l − a)', '2' + l3), function (p) { return p.P * p.a * p.a * (3 * p.L - p.a) / (2 * Math.pow(p.L, 3)); }, 'kN', 'RB'],
        ['M<sub>dưới P</sub>', 'R<sub>B</sub>·b', function (p) { return p.P * p.a * p.a * (3 * p.L - p.a) / (2 * Math.pow(p.L, 3)) * p.b; }, 'kN·m', 'Mt']] },
    { id: 'NK_M', goi: 'nk', ten: 'Mômen M tại a', tom: 'M_A = M(l²−3b²)/2l²', tai: function (L) { return [Mc(40, L / 2)]; }, khop: mTrong,
      ct: [['M<sub>A</sub>', F('M(l² − 3b²)', '2' + l2), function (p) { return Math.abs(p.M * (p.L * p.L - 3 * p.b * p.b) / (2 * p.L * p.L)); }, 'kN·m', 'MA'],
        ['R<sub>A</sub> = R<sub>B</sub>', F('3M(l² − b²)', '2' + l3), function (p) { return Math.abs(3 * p.M * (p.L * p.L - p.b * p.b) / (2 * Math.pow(p.L, 3))); }, 'kN', 'RA']] },
    // ---------- ngàm – ngàm
    { id: 'NN_q', goi: 'nn', ten: 'q phân bố đều', tom: 'M = ql²/12', tai: function (L) { return [Q(20, 20, 0, L)]; }, khop: qDeu,
      ct: [['M<sub>A</sub> = M<sub>B</sub>', F('ql²', '12') + ' <small>thớ trên căng</small>', function (p) { return p.q * p.L * p.L / 12; }, 'kN·m', 'MA'],
        ['R<sub>A</sub> = R<sub>B</sub>', F('ql', '2'), function (p) { return p.q * p.L / 2; }, 'kN', 'RA'],
        ['M<sub>nhịp</sub>', F('ql²', '24'), function (p) { return p.q * p.L * p.L / 24; }, 'kN·m', 'Mp']] },
    { id: 'NN_P2', goi: 'nn', ten: 'P giữa nhịp', tom: 'M = Pl/8', tai: function (L) { return [P(50, L / 2)]; }, khop: pGiua,
      ct: [['M<sub>A</sub> = M<sub>B</sub>', F('Pl', '8'), function (p) { return p.P * p.L / 8; }, 'kN·m', 'MA'],
        ['R<sub>A</sub> = R<sub>B</sub>', F('P', '2'), function (p) { return p.P / 2; }, 'kN', 'RA'],
        ['M<sub>nhịp</sub>', F('Pl', '8'), function (p) { return p.P * p.L / 8; }, 'kN·m', 'Mp']] },
    { id: 'NN_P', goi: 'nn', ten: 'P tại a', tom: 'M_A = Pab²/l²', tai: function (L) { return [P(50, L / 3)]; }, khop: pTrong,
      ct: [['M<sub>A</sub>', F('Pab²', l2), function (p) { return p.P * p.a * p.b * p.b / (p.L * p.L); }, 'kN·m', 'MA'],
        ['M<sub>B</sub>', F('Pa²b', l2), function (p) { return p.P * p.a * p.a * p.b / (p.L * p.L); }, 'kN·m', 'MB'],
        ['R<sub>A</sub>', F('Pb²(l + 2a)', l3), function (p) { return p.P * p.b * p.b * (p.L + 2 * p.a) / Math.pow(p.L, 3); }, 'kN', 'RA'],
        ['R<sub>B</sub>', F('Pa²(l + 2b)', l3), function (p) { return p.P * p.a * p.a * (p.L + 2 * p.b) / Math.pow(p.L, 3); }, 'kN', 'RB'],
        ['M<sub>dưới P</sub>', F('2Pa²b²', l3), function (p) { return 2 * p.P * p.a * p.a * p.b * p.b / Math.pow(p.L, 3); }, 'kN·m', 'Mt']] },
    { id: 'NN_M', goi: 'nn', ten: 'Mômen M tại a', tom: 'M_A = Mb(2a−b)/l²', tai: function (L) { return [Mc(40, L / 3)]; }, khop: mTrong,
      ct: [['M<sub>A</sub>', F('Mb(2a − b)', l2), function (p) { return Math.abs(p.M * p.b * (2 * p.a - p.b) / (p.L * p.L)); }, 'kN·m', 'MA'],
        ['M<sub>B</sub>', F('Ma(2b − a)', l2), function (p) { return Math.abs(p.M * p.a * (2 * p.b - p.a) / (p.L * p.L)); }, 'kN·m', 'MB'],
        ['R<sub>A</sub> = R<sub>B</sub>', F('6Mab', l3), function (p) { return Math.abs(6 * p.M * p.a * p.b / Math.pow(p.L, 3)); }, 'kN', 'RA']] }
  ];

  /* Tham số p cho công thức từ tải đơn (đã khớp mẫu). */
  function thamSo(L, tai) {
    var t = tai[0], p = { L: L, a: 0, b: L, P: 0, q: 0, M: 0 };
    if (t.loai === 'P') { p.P = t.P; p.a = t.a; p.b = L - t.a; }
    else if (t.loai === 'M') { p.M = t.M; p.a = t.a; p.b = L - t.a; }
    else p.q = Math.abs(t.q1) > Math.abs(t.q2) ? t.q1 : t.q2;
    return p;
  }
  /* Mẫu công thức áp dụng được: ưu tiên mẫu đang chọn, rồi mẫu khác cùng liên kết. */
  function timMau(goi, L, tai, uuTien) {
    var ds = MAU.filter(function (m) { return m.goi === goi; });
    ds.sort(function (x, y) { return (y.id === uuTien) - (x.id === uuTien); });
    for (var i = 0; i < ds.length; i++) if (ds[i].khop(tai, L)) return ds[i];
    return null;
  }

  var NL = { GOI: GOI, MAU: MAU, giai: giai, thamSo: thamSo, timMau: timMau };
  if (typeof module !== 'undefined' && module.exports) module.exports = NL;
  else goc.NL = NL;
})(this);
