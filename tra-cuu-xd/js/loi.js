/* PVA Tra cứu Xây dựng — LÕI TÍNH (không giao diện).
 * Chép 1-1 từ F3_ChonThep: chon_thep.py + vat_lieu.py (TCVN 5574:2018).
 * Sửa thuật toán ở đây thì đối chiếu lại bằng _kiemtra/so_sanh.js (so với Python).
 * Đơn vị: đường kính mm, diện tích cm², kích thước tiết diện mm. */
(function (goc) {
  'use strict';
  var DK_DAM = [10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36];
  var DK_O = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32];
  var DK_SAN = [6, 8, 10, 12, 14];
  var BUOC_SAN = [];
  for (var b = 100; b <= 250; b += 10) BUOC_SAN.push(b);
  var VUOT_TOI_DA = 0.05, CHENH_DK = 5;

  function dt1(d) { return Math.PI * d * d / 400; }
  function kl1(d) { return dt1(d) * 1e-4 * 7850; }
  function chuoi(bars) { return bars.map(function (x) { return x[0] + 'Ø' + x[1]; }).join(' + '); }
  function tong(bars) { return bars.reduce(function (s, x) { return s + x[0] * dt1(x[1]); }, 0); }
  function sum(a) { return a.reduce(function (s, x) { return s + x; }, 0); }
  function dem(muc) { return sum(muc.map(function (x) { return x[1]; })); }   // muc = [[Ø, n], ...]

  /* ---------------- Dầm ---------------- */
  function thuToHop(As, vuot, chenh) {
    if (vuot == null) vuot = VUOT_TOI_DA;
    if (chenh == null) chenh = CHENH_DK;
    var tran = As * (1 + vuot), kq = [], da = {};
    function them(bars) {
      var k = bars.map(function (x) { return x[0] + 'x' + x[1]; }).join('|');
      if (!da[k]) { da[k] = 1; kq.push(bars); }
    }
    DK_DAM.forEach(function (d1) {
      var a1 = dt1(d1);
      for (var n = 2; n <= 12; n++) {
        var t = n * a1;
        if (t > tran) break;
        if (t >= As) them([[n, d1]]);
      }
      DK_DAM.forEach(function (d2) {
        if (d2 <= d1 || d2 - d1 > chenh) return;
        var a2 = dt1(d2);
        for (var n1 = 2; n1 <= 8; n1++) for (var n2 = 2; n2 <= 8; n2++) {
          if (n1 + n2 < 4 || n1 + n2 > 12 || n1 % 2 !== n2 % 2) continue;
          var t2 = n1 * a1 + n2 * a2;
          if (As <= t2 && t2 <= tran) {
            them([[n1, d1], [n2, d2]].sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; }));
          }
        }
      });
    });
    return kq;
  }

  /* Khoảng hở thông thủy tối thiểu hàng i (0 = dưới cùng): 2 hàng đầu ≥ max(d,25), từ hàng 3 ≥ max(d,50). */
  function kheHo(i, d) { return i < 2 ? Math.max(25, d) : Math.max(50, d); }

  function hangHopLe(hang) {
    var t = hang.map(dem), chan = {};
    t.forEach(function (x) { chan[x % 2] = 1; });
    if (Math.min.apply(null, t) < 2 || Object.keys(chan).length !== 1) return false;
    for (var i = 1; i < t.length; i++) if (t[i] > t[i - 1]) return false;
    return true;
  }

  function chiaHangTham(cacThanh, B, c, tran1) {
    var rong = B - 2 * c, nhom = {};
    cacThanh.forEach(function (d) { nhom[d] = (nhom[d] || 0) + 1; });
    var con = Object.keys(nhom).map(function (d) { return [+d, nhom[d]]; })
      .sort(function (p, q) { return q[0] - p[0]; });
    var hang = [];
    while (con.length) {
      var d = con[0][0], so = con[0][1];
      var s = kheHo(hang.length, d);
      var nCap = Math.max(1, Math.trunc((rong + s) / (d + s)));
      if (tran1 && !hang.length) nCap = Math.min(nCap, tran1);
      var n = Math.min(so, nCap);
      con[0] = [d, so - n];
      if (con[0][1] === 0) con.shift();
      var muc = [[d, n]], trong = nCap - n;
      if (trong > 0 && n % 2 === 0 && con.length && con[0][0] !== d) {
        var d2 = con[0][0], so2 = con[0][1];
        var n2 = Math.min(so2, trong);
        n2 -= n2 % 2;
        if (n2 >= 2) {
          muc.push([d2, n2]);
          con[0] = [d2, so2 - n2];
          if (con[0][1] === 0) con.shift();
        }
      }
      hang.push(muc);
    }
    return hang;
  }

  /* Chia thanh vào các hàng; nếu xếp tham sai cấu tạo thì bớt dần số thanh hàng dưới (không thêm hàng). */
  function chiaHang(cacThanh, B, c) {
    var goc0 = chiaHangTham(cacThanh, B, c);
    if (goc0.length === 1 || hangHopLe(goc0)) return goc0;
    for (var tran = dem(goc0[0]) - 1; tran > 1; tran--) {
      var thu = chiaHangTham(cacThanh, B, c, tran);
      if (thu.length <= goc0.length && hangHopLe(thu)) return thu;
    }
    return goc0;
  }

  function trai(bars) {
    var a = [];
    bars.forEach(function (x) { for (var i = 0; i < x[0]; i++) a.push(x[1]); });
    return a;
  }

  function chonViTri(viTri, n) {
    var m = viTri.length;
    if (n >= m) return viTri.slice();
    if (n <= 0) return [];
    if (n === 1) return [viTri[Math.floor(m / 2)]];
    var buoc = (m - 1) / (n - 1), chiSo = [];
    for (var i = 0; i < n; i++) {
      var k = Math.max(0, Math.min(m - 1, Math.trunc(i * buoc + 0.5)));
      if (chiSo.indexOf(k) < 0) chiSo.push(k);
    }
    while (chiSo.length < n) {
      var con = [];
      for (var j = 0; j < m; j++) if (chiSo.indexOf(j) < 0) con.push(j);
      con.sort(function (p, q) { return Math.abs(p - (m - 1) / 2) - Math.abs(q - (m - 1) / 2); });
      if (!con.length) break;
      chiSo.push(con[0]);
    }
    return chiSo.sort(function (p, q) { return p - q; }).slice(0, n).map(function (i) { return viTri[i]; });
  }

  function chiaDeu(x1, x2, n) {
    if (n === 1) return [(x1 + x2) / 2];
    var a = [];
    for (var i = 0; i < n; i++) a.push(x1 + i * (x2 - x1) / (n - 1));
    return a;
  }

  /* Toạ độ tâm từng thanh: [{x, y, d, hang}] — x từ mép trái, y từ mép TRÊN (mm). */
  function toaDoThanh(bars, B, H, c) {
    var cac = trai(bars);
    if (!cac.length) return [];
    var dMax = Math.max.apply(null, cac);
    var hang = chiaHang(cac, B, c);
    var n0 = dem(hang[0]), d0 = hang[0][0][0];
    var tam0 = chiaDeu(c + d0 / 2, B - c - d0 / 2, n0);
    var kq = [];
    hang.forEach(function (muc, i) {
      var n = dem(muc), d = muc[0][0], tam;
      if (i === 0) tam = tam0;
      else if (n <= tam0.length) tam = chonViTri(tam0, n);
      else tam = chiaDeu(c + d / 2, B - c - d / 2, n);
      var day = [];
      if (muc.length === 1) { for (var k = 0; k < n; k++) day.push(d); }
      else {
        var d1 = muc[0][0], n1 = muc[0][1], d2 = muc[1][0], n2 = muc[1][1], h1 = Math.floor(n1 / 2), q;
        for (q = 0; q < h1; q++) day.push(d1);
        for (q = 0; q < n2; q++) day.push(d2);
        for (q = 0; q < n1 - h1; q++) day.push(d1);
      }
      var y = H - c - dMax / 2 - i * (dMax + Math.max(25, dMax));
      for (var j = 0; j < Math.min(tam.length, day.length); j++) kq.push({ x: tam[j], y: y, d: day[j], hang: i });
    });
    return kq;
  }

  function aTrongTam(bars, B, H, c) {
    var td = toaDoThanh(bars, B, H, c);
    if (!td.length) return null;
    var s = 0, m = 0;
    td.forEach(function (p) { s += dt1(p.d); m += dt1(p.d) * (H - p.y); });
    return m / s;
  }

  function f0(v) { return v.toFixed(0); }

  /* Kiểm cấu tạo: {ds: [{muc, tt: 'ok'|'warn'|'err', ghi}], soHang, hang}. */
  function kiemCauTao(bars, B, H, c) {
    var cac = trai(bars);
    if (!cac.length) throw new Error('Chưa có thanh thép nào để kiểm.');
    var dMax = Math.max.apply(null, cac);
    var hang = chiaHang(cac, B, c), tongHang = hang.map(dem), soHang = hang.length, ds = [];
    function them(muc, tt, ghi) { ds.push({ muc: muc, tt: tt, ghi: ghi }); }
    if (B <= 2 * c || H <= 2 * c + dMax) {
      them('Kích thước tiết diện không hợp lệ', 'err', 'B, H quá nhỏ so với c = ' + f0(c) + ' mm ✗');
      return { ds: ds, soHang: soHang, hang: hang };
    }
    var h0 = H - aTrongTam(bars, B, H, c);
    if (h0 <= 0) {
      them('Kích thước tiết diện không hợp lệ', 'err', 'h0 = H − a = ' + f0(h0) + ' mm ✗');
      return { ds: ds, soHang: soHang, hang: hang };
    }
    var ok = dMax <= B / 10;
    them('Ø max = ' + dMax + ' mm', ok ? 'ok' : 'err', (ok ? '≤ B/10 = ' : '> B/10 = ') + f0(B / 10) + ' mm' + (ok ? '' : ' — tăng B hoặc giảm Ø'));

    var rho = sum(cac.map(function (d) { return dt1(d) * 100; })) / (B * h0) * 100;
    if (rho < 0.1) them('Hàm lượng thép μ = ' + rho.toFixed(2) + '%', 'warn', 'thấp (μmin = 0,1%)');
    else if (rho > 2.5) them('Hàm lượng thép μ = ' + rho.toFixed(2) + '%', 'warn', 'cao (nên ≤ 2,5%)');
    else them('Hàm lượng thép μ = ' + rho.toFixed(2) + '%', 'ok', 'trong 0,1 – 2,5%');

    ok = soHang <= 2;
    them('Số hàng bố trí: ' + soHang, ok ? 'ok' : 'warn', ok ? '≤ 2' : '> 2 — tăng B hoặc giảm As');

    var xau = [];
    tongHang.forEach(function (t, i) { if (t < 2) xau.push('hàng ' + (i + 1) + ' = ' + t); });
    if (xau.length) them('Thanh/hàng: ' + xau.join(', '), 'err', 'mỗi hàng phải ≥ 2 thanh');
    else them('Thanh/hàng: ít nhất ' + Math.min.apply(null, tongHang), 'ok', '≥ 2');

    hang.forEach(function (muc, i) {
      var n = tongHang[i], d = muc[0][0], s = kheHo(i, d);
      if (n > 1) {
        var buoc = ((B - c - d / 2) - (c + d / 2)) / (n - 1);
        var ho = muc.length === 1 ? buoc - d : buoc - (d / 2 + muc[1][0] / 2);
        var dat = ho >= s;
        them('Khoảng hở hàng ' + (i + 1) + ': ' + ho.toFixed(1) + ' mm', dat ? 'ok' : 'err',
          (dat ? '≥ ' : '< ') + f0(s) + ' mm' + (dat ? '' : ' — tăng B'));
      }
    });

    if (soHang >= 2) {
      var chan = {};
      tongHang.forEach(function (t) { chan[t % 2] = 1; });
      ok = Object.keys(chan).length === 1;
      them('Đối xứng các hàng: ' + tongHang.join('/'), ok ? 'ok' : 'err', ok ? 'cùng chẵn / cùng lẻ' : 'các hàng phải cùng chẵn hoặc cùng lẻ');
    }
    for (var i = 1; i < soHang; i++) {
      if (tongHang[i] > tongHang[i - 1]) {
        them('Hàng ' + (i + 1) + '/' + i + ': ' + tongHang[i] + '/' + tongHang[i - 1], 'err', 'hàng trên nhiều thanh hơn hàng dưới');
        break;
      }
    }
    return { ds: ds, soHang: soHang, hang: hang, h0: h0, mu: rho };
  }

  /* Tổ hợp thép dầm cho As (cm²). Có B, H, c thì bỏ tổ hợp vi phạm cấu tạo.
     Xếp: không cảnh báo trước, ít loại đường kính, rồi As nhỏ (sát yêu cầu). */
  function timToHopDam(As, B, H, c, soKq, vuot) {
    if (!As || As <= 0) return [];
    if (soKq == null) soKq = 8;
    var kq = [];
    thuToHop(As, vuot).forEach(function (bars) {
      var t = tong(bars);
      var m = { bars: bars, tong: t, vuot: (t / As - 1) * 100, soThanh: sum(bars.map(function (x) { return x[0]; })), soHang: null, canhBao: false };
      if (B && H && c != null) {
        var r;
        try { r = kiemCauTao(bars, B, H, c); } catch (e) { return; }
        if (r.ds.some(function (x) { return x.tt === 'err'; })) return;
        m.soHang = r.soHang;
        m.canhBao = r.ds.some(function (x) { return x.tt === 'warn'; });
      }
      kq.push(m);
    });
    kq.sort(function (p, q) { return (p.canhBao - q.canhBao) || (p.bars.length - q.bars.length) || (p.tong - q.tong); });
    return kq.slice(0, soKq);
  }

  function tuDem(soThanh) {
    var bars = Object.keys(soThanh).map(Number).sort(function (p, q) { return p - q; })
      .filter(function (d) { return soThanh[d] > 0; }).map(function (d) { return [soThanh[d], d]; });
    return { bars: bars, As: tong(bars) };
  }

  /* ---------------- Sàn ---------------- */
  function asM(d, buoc) { return dt1(d) * 1000 / buoc; }
  function buocToiDaSan(h) { return !h || h <= 150 ? 200 : Math.trunc(1.5 * h); }
  function buocLonNhat(d, As, h, chan) {
    chan = chan || 10;
    if (!d || !As || d <= 0 || As <= 0) return null;
    var buoc = Math.floor(dt1(d) * 1000 / As / chan + 1e-9) * chan;
    buoc = Math.min(buoc, Math.floor(buocToiDaSan(h) / chan) * chan);
    return buoc >= chan ? buoc : null;
  }
  function h0San(d, h, a, c) {
    if (!h) return null;
    var h0;
    if (c != null) h0 = h - c - d / 2;
    else if (a != null) h0 = h - a;
    else return null;
    return h0 > 0 ? h0 : null;
  }
  function muySan(v, h0) { return h0 ? v * 10 / h0 : null; }
  function timThepSan(As, h, a, cacDk, cacBuoc, soKq, c) {
    if (!As || As <= 0) return [];
    cacDk = cacDk || DK_SAN; cacBuoc = cacBuoc || BUOC_SAN; if (soKq == null) soKq = 8;
    var kq = [];
    cacDk.forEach(function (d) {
      var h0 = h0San(d, h, a, c);
      cacBuoc.forEach(function (buoc) {
        var v = asM(d, buoc);
        if (v >= As) kq.push({ d: d, buoc: buoc, as: v, vuot: (v / As - 1) * 100, kl: kl1(d) * 1000 / buoc, mu: muySan(v, h0), h0: h0 });
      });
    });
    kq.sort(function (p, q) { return (p.as - As) - (q.as - As); });
    return kq.slice(0, soKq);
  }
  function chuoiSan(d, buoc) { return 'Ø' + d + 'a' + buoc; }

  /* ---------------- Vật liệu, đơn vị, nội suy (vat_lieu.py) ---------------- */
  var BE_TONG = [
    ['B15', 'M200', 8.5, 0.75, 24000], ['B20', 'M250', 11.5, 0.90, 27500],
    ['B22.5', 'M300', 13, 1.00, 28750], ['B25', 'M350', 14.5, 1.05, 30000],
    ['B30', 'M400', 17, 1.15, 32500], ['B35', 'M450', 19.5, 1.30, 34500],
    ['B40', 'M500', 22, 1.40, 36000], ['B45', 'M600', 25, 1.50, 37000],
    ['B50', 'M700', 27.5, 1.60, 38000], ['B55', 'M700', 30, 1.70, 39000],
    ['B60', 'M800', 33, 1.80, 39500], ['B70', '—', 37, 1.90, 41000], ['B80', '—', 41, 2.10, 42000],
    ['B90', '—', 44, 2.15, 42500], ['B100', '—', 47.5, 2.20, 43000]
  ];  // TCVN 5574:2018 Bảng 7 (Rb, Rbt) + Bảng 10 (Eb) — bê tông nặng; cột mác chỉ là tương đương tham khảo
  // TCVN 5574:2018 Bảng 13 (Rs, Rsc), Bảng 14 (Rsw), 6.2.3.3 (Es). Phần tử [5]: Rsc khi tính với tác dụng ngắn hạn (số trong ngoặc)
  var COT_THEP = [
    ['CB240-T', 210, 210, 170, 200000], ['CB300-T', 260, 260, 210, 200000], ['CB300-V', 260, 260, 210, 200000],
    ['CB400-V', 350, 350, 280, 200000], ['CB500-V', 435, 435, 300, 200000, 400]
  ];
  var G = 9.80665;
  /* Nhóm đơn vị: mỗi đơn vị quy về đơn vị gốc của nhóm (kG = kilogam-lực, T = tấn-lực). */
  var NHOM_DON_VI = [
    { ten: 'Ứng suất – áp lực', goc: 'Pa', dv: [['MPa', 1e6], ['N/mm2', 1e6], ['kN/m2', 1e3], ['kPa', 1e3], ['N/m2', 1], ['kG/cm2', 98066.5], ['kG/m2', G], ['kgf/m2', G], ['T/m2', 1000 * G], ['tf/m2', 1000 * G]] },
    { ten: 'Lực tập trung', goc: 'N', dv: [['N', 1], ['kN', 1e3], ['MN', 1e6], ['kG', G], ['kgf', G], ['T', 1000 * G], ['tf', 1000 * G]] },
    { ten: 'Tải phân bố đường', goc: 'N/m', dv: [['kN/m', 1e3], ['N/m', 1], ['N/mm', 1e3], ['kG/m', G], ['T/m', 1000 * G]] },
    { ten: 'Mômen', goc: 'N·m', dv: [['kN.m', 1e3], ['N.m', 1], ['N.mm', 1e-3], ['kN.cm', 10], ['kG.m', G], ['kG.cm', G / 100], ['T.m', 1000 * G]] },
    { ten: 'Chiều dài', goc: 'm', dv: [['mm', 1e-3], ['cm', 1e-2], ['dm', 0.1], ['m', 1], ['km', 1e3]] },
    { ten: 'Diện tích', goc: 'm²', dv: [['mm2', 1e-6], ['cm2', 1e-4], ['dm2', 1e-2], ['m2', 1], ['ha', 1e4]] }
  ];
  function doiDonVi(gt, nhom, tu, sang) {
    var n = NHOM_DON_VI[nhom], h = {};
    n.dv.forEach(function (x) { h[x[0]] = x[1]; });
    return gt * h[tu] / h[sang];
  }
  /* Dấu chấm thập phân, không phân cách hàng nghìn (F3 dinh_dang). */
  function dinhDang(v) {
    var av = Math.abs(v);
    if (av >= 0.0001 && av < 1e9) {
      if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
      return v.toFixed(6).replace(/0+$/, '').replace(/\.$/, '');
    }
    if (av && av < 0.0001) return v.toExponential(6);
    return v.toFixed(8).replace(/0+$/, '').replace(/\.$/, '');
  }
  function noiSuy1(x1, y1, x2, y2, x) {
    if (x2 === x1) throw new Error('x₁ = x₂');
    return y1 + (x - x1) / (x2 - x1) * (y2 - y1);
  }
  /* Song tuyến tính. f21 = f(x2, y1), f12 = f(x1, y2). */
  function noiSuy2(x1, x2, y1, y2, f11, f21, f12, f22, x, y) {
    if (x2 === x1 || y2 === y1) throw new Error('x₁ = x₂ hoặc y₁ = y₂');
    var t = (x - x1) / (x2 - x1), u = (y - y1) / (y2 - y1);
    return (1 - t) * (1 - u) * f11 + t * (1 - u) * f21 + (1 - t) * u * f12 + t * u * f22;
  }

  var LOI = {
    DK_DAM: DK_DAM, DK_O: DK_O, DK_SAN: DK_SAN, BUOC_SAN: BUOC_SAN, VUOT_TOI_DA: VUOT_TOI_DA,
    dt1: dt1, kl1: kl1, chuoi: chuoi, tong: tong, thuToHop: thuToHop, kheHo: kheHo, chiaHang: chiaHang,
    toaDoThanh: toaDoThanh, aTrongTam: aTrongTam, kiemCauTao: kiemCauTao, timToHopDam: timToHopDam, tuDem: tuDem,
    asM: asM, buocToiDaSan: buocToiDaSan, buocLonNhat: buocLonNhat, h0San: h0San, muySan: muySan,
    timThepSan: timThepSan, chuoiSan: chuoiSan,
    BE_TONG: BE_TONG, COT_THEP: COT_THEP, NHOM_DON_VI: NHOM_DON_VI, doiDonVi: doiDonVi, dinhDang: dinhDang,
    noiSuy1: noiSuy1, noiSuy2: noiSuy2
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LOI;
  else goc.LOI = LOI;
})(this);
