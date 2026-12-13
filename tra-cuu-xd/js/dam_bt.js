/* PVA Tra cứu Xây dựng — lõi "Tính thép dầm": chép 1-1 phần tính của PM5 RCBc-V (PM5_Kiem_tra_dam_BTCT.py, App.calculate)
   TCVN 5574:2018 — uốn tiết diện chữ nhật / chữ T (sơ đồ khối αm → ξ → As), kiểm tra cắt theo 8.1.3.3 (công thức 90, 91).
   Khác PM5: (1) tiết diện chữ T dùng một bề rộng sườn b cho cả uốn, As,min và cắt (PM5 có ô b riêng bị khoá khi chọn chữ T);
   (2) bổ sung CỐT KÉP khi αm > αR (PM5 chỉ báo "không áp dụng cốt đơn"): lấy x = ξR·h₀,
       As' = (M − αR·Rb·b·h₀² − Rb(bf−b)hf(h₀−hf/2)) / (Rsc(h₀ − a')),  As = (ξR·Rb·b·h₀ + Rb(bf−b)hf + Rsc·As') / Rs
       (số hạng cánh chỉ có khi chữ T, M⁺, trục trung hoà qua sườn). Các kết quả cốt đơn (asReq, okUon) giữ nguyên như PM5. */
(function () {
  'use strict';
  var CONC = { B15: [8.5, 0.75], B20: [11.5, 0.90], 'B22.5': [13.0, 1.0], B25: [14.5, 1.05], B30: [17.0, 1.15], B35: [19.5, 1.30], B40: [22.0, 1.40] };
  // Rs, Rsc, αR, ξR — khớp PM3/PM5 (ξR = 0,8/(1 + Rs/Es/0,0035))
  var STEEL = {
    'CB240-T': [210, 210, 0.426, 0.615], 'CB300-V': [260, 260, 0.413, 0.584],
    'CB400-V': [350, 350, 0.391, 0.533], 'CB500-V': [435, 400, 0.372, 0.493]
  };
  var DAI = { 'CB240-T': 170, 'CB300-V': 210, 'CB400-V': 280 };
  var PHI = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32], PHI_DAI = [6, 8, 10, 12];
  var RHO_MIN = 0.1, PHI_B2 = 1.5, PHI_SW = 0.75;

  function pf(v, d) { var x = parseFloat(String(v == null ? '' : v).trim().replace(',', '.')); return isFinite(x) ? x : d; }
  function aPhi(p) { return Math.PI * p * p / 4; }
  function aThanh(n, p) { return n * aPhi(p); }

  function flexRect(m, b, h0, rb, rs) {
    if (h0 <= 0 || rb <= 0 || rs <= 0 || b <= 0) return [0, 0, 0];
    var am = m / Math.max(rb * b * h0 * h0, 1e-9);
    var xi = am >= 0.5 ? 1 : 1 - Math.sqrt(1 - 2 * am);
    return [xi * rb * b * h0 / rs, am, xi];
  }
  function flexT(m, bw, h0, bf, hf, rb, rs) {
    var mf = rb * bf * hf * (h0 - hf / 2);
    if (m <= mf) return flexRect(m, bf, h0, rb, rs);
    var am = (m - rb * (bf - bw) * hf * (h0 - hf / 2)) / Math.max(rb * bw * h0 * h0, 1e-9);
    var xi = am >= 0.5 ? 1 : 1 - Math.sqrt(1 - 2 * am);
    return [(xi * rb * bw * h0 + rb * (bf - bw) * hf) / rs, am, xi];
  }

  /* o: {be, thep, dai, tiet:'cn'|'t', mom:'+'|'-', b, h, c, gap, bf, hf, M, Q, n1,p1,n2,p2,n3,p3,n4,p4, pd, sd, nh} */
  function tinh(o) {
    var r = {};
    var cb = CONC[o.be] || CONC.B25, sp = STEEL[o.thep] || STEEL['CB400-V'];
    var b = pf(o.b, 250), h = pf(o.h, 500), rb = cb[0], rbt = cb[1], rs = sp[0];
    var aR = sp[2], xR = sp[3];
    var Mn = Math.abs(pf(o.M, 0)) * 1e6, Q = Math.abs(pf(o.Q, 0));
    function as(n, p) { n = Math.max(0, Math.floor(pf(n, 0))); return n > 0 ? aThanh(n, pf(p, 18)) : 0; }
    var aL1 = as(o.n1, o.p1) + as(o.n2, o.p2), aL2 = as(o.n3, o.p3) + as(o.n4, o.p4), asBt = aL1 + aL2;
    var c = pf(o.c, 25), gap = pf(o.gap, 25);
    var ph1 = pf(o.p1, 18); if (pf(o.n2, 0) > 0) ph1 = Math.max(ph1, pf(o.p2, 18));
    var ph2 = pf(o.p3, 18); if (pf(o.n4, 0) > 0) ph2 = Math.max(ph2, pf(o.p4, 18));
    var a1 = c + ph1 / 2, aEq;
    if (aL2 > 0) { var a2 = c + ph1 + gap + ph2 / 2; aEq = (aL1 * a1 + aL2 * a2) / (aL1 + aL2); } else aEq = a1;
    var h0 = Math.max(1, h - aEq);
    var duong = o.mom !== '-', asMin = RHO_MIN / 100 * b * h0, k, mf = null, caseT = '';
    if (o.tiet === 't') {
      var bf = pf(o.bf, 1000), hf = pf(o.hf, 100);
      if (duong) {
        k = flexT(Mn, b, h0, bf, hf, rb, rs);
        mf = rb * bf * hf * (h0 - hf / 2) / 1e6;
        caseT = Mn <= rb * bf * hf * (h0 - hf / 2) ? 'canh' : 'suon';
      } else { k = flexRect(Mn, b, h0, rb, rs); caseT = 'am'; }
    } else k = flexRect(Mn, b, h0, rb, rs);
    var asReq = Math.max(k[0], asMin), am = k[1], xi = k[2];
    var canhBao = am > aR, okUon = asBt >= asReq && !canhBao, mu = asBt / Math.max(b * h0, 1) * 100;

    // cốt kép (chỉ khi αm > αR)
    var rsc = sp[1], nc = Math.max(0, Math.floor(pf(o.nc, 0))), pc = pf(o.pc, 14), aP = c + pc / 2, asNen = nc > 0 ? aThanh(nc, pc) : 0;
    var asP = null, asK = null, okKep = false, kepLoi = '';
    if (canhBao) {
      var bE = b, fl = 0, mFl = 0;
      if (o.tiet === 't' && duong) {
        var bf2 = pf(o.bf, 1000), hf2 = pf(o.hf, 100);
        if (caseT === 'canh') bE = bf2; else { fl = rb * (bf2 - b) * hf2; mFl = fl * (h0 - hf2 / 2); }
      }
      if (h0 - aP <= 0) kepLoi = 'h₀ ≤ a\'';
      else {
        asP = Math.max(0, (Mn - mFl - xR * (1 - xR / 2) * rb * bE * h0 * h0) / (rsc * (h0 - aP)));  // αR = ξR(1 − ξR/2) cho khớp x = ξR·h₀
        asK = Math.max((xR * rb * bE * h0 + fl + rsc * asP) / rs, asMin);
        okKep = asBt >= asK && asNen >= asP;
      }
    }

    // cắt
    var pd = pf(o.pd, 8), s = Math.max(1, pf(o.sd, 150)), nh = Math.max(2, Math.floor(pf(o.nh, 2))), rsw = DAI[o.dai] || 170;
    var asw = nh * aPhi(pd), qsw = asw * rsw / s, Qb, Vs, c0 = null, cc = null;
    if (qsw > 0) {
      c0 = h0 * Math.sqrt(PHI_B2 * rbt * b / (PHI_SW * qsw));
      cc = Math.max(0.5 * h0, Math.min(c0, 2 * h0));
      Qb = PHI_B2 * rbt * b * h0 * h0 / cc / 1000;
      Vs = PHI_SW * qsw * cc / 1000;
    } else { Qb = 0.6 * rbt * b * h0 / 1000; Vs = 0; }
    var Qcap = Qb + Vs, Qbmin = 0.5 * rbt * b * h0 / 1000, Qusc = 0.3 * rb * b * h0 / 1000;
    var okCat = Qcap >= Q, nenChinh = Q < Qusc;
    var cat = !okCat ? 'khong' : Q < Qbmin ? 'cautao' : 'dat';

    // gợi ý: mỗi Ø từ 14 số thanh nhỏ nhất (2…11) đủ As yêu cầu
    function goi(dich) {
      var g = [];
      [14, 16, 18, 20, 22, 25, 28, 32].forEach(function (p) {
        for (var n = 2; n < 12; n++) if (aThanh(n, p) >= dich) { g.push([n, p, aThanh(n, p)]); break; }
      });
      return g;
    }
    var goiY = goi(canhBao && asK != null ? asK : asReq), goiYNen = canhBao && asP != null ? goi(asP) : [];

    // khoảng hở thông thủy lớp 1 (bổ sung so với PM5, chỉ để tham khảo)
    var n1 = Math.max(0, Math.floor(pf(o.n1, 0))), n2 = Math.max(0, Math.floor(pf(o.n2, 0))), nL1 = n1 + n2;
    var hoL1 = nL1 > 1 ? (b - 2 * c - n1 * pf(o.p1, 18) - n2 * pf(o.p2, 18)) / (nL1 - 1) : null;

    r = {
      b: b, h: h, rb: rb, rbt: rbt, rs: rs, rsw: rsw, aR: aR, xR: xR, M: Mn / 1e6, Q: Q,
      aL1: aL1, aL2: aL2, asBt: asBt, aEq: aEq, h0: h0, asMin: asMin, asReq: asReq, am: am, xi: xi, zeta: 1 - xi / 2,
      mf: mf, caseT: caseT, canhBao: canhBao, okUon: okUon, mu: mu, duong: duong,
      asw: asw, qsw: qsw, c0: c0, c: cc, Qb: Qb, Vs: Vs, Qcap: Qcap, Qbmin: Qbmin, Qusc: Qusc, okCat: okCat, nenChinh: nenChinh, cat: cat,
      rsc: rsc, aP: aP, asNen: asNen, asP: asP, asK: asK, okKep: okKep, kepLoi: kepLoi, goiYNen: goiYNen,
      goiY: goiY, hoL1: hoL1, hoMin: Math.max(25, ph1), ph1: ph1, ph2: ph2
    };
    r.okThep = canhBao ? okKep : okUon;
    r.ok = r.okThep && okCat && nenChinh;
    return r;
  }
  window.DAMBT = { CONC: CONC, STEEL: STEEL, DAI: DAI, PHI: PHI, PHI_DAI: PHI_DAI, tinh: tinh, aThanh: aThanh };
})();
