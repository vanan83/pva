/* PVA Tra cứu Xây dựng — lõi tính thép sàn đơn (bản kê 4 cạnh 11 sơ đồ + bản loại dầm).
   Chép 1-1 từ PM3 TTS (PM3_Tinh_cot_thep_san.py: interp_coeff, steel_calc, tinh_san); đối chiếu bằng Python.
   M1 = α1·P ; M2 = α2·P ; MI = −β1·P ; MII = −β2·P ; P = q·l1·l2 */
(function () {
  'use strict';
  function R(a) { var o = {}; [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9, 2].forEach(function (r, i) { if (a[i]) o[r.toFixed(2)] = a[i]; }); return o; }
  var COEFF = {
    1: R([[0.0365, 0.0365, 0, 0], [0.0399, 0.0330, 0, 0], [0.0428, 0.0298, 0, 0], [0.0452, 0.0268, 0, 0], [0.0469, 0.0240, 0, 0], [0.0480, 0.0214, 0, 0], [0.0485, 0.0189, 0, 0], [0.0488, 0.0169, 0, 0], [0.0485, 0.0148, 0, 0], [0.0480, 0.0133, 0, 0], [0.0473, 0.0118, 0, 0]]),
    2: R([[0.0334, 0.0273, 0.0892, 0], [0.0349, 0.0231, 0.0892, 0], [0.0357, 0.0196, 0.0872, 0], [0.0359, 0.0165, 0.0843, 0], [0.0357, 0.0140, 0.0808, 0], [0.0350, 0.0119, 0.0772, 0], [0.0341, 0.0101, 0.0735, 0], [0.0333, 0.0086, 0.0701, 0], [0.0326, 0.0075, 0.0668, 0], [0.0316, 0.0064, 0.0638, 0], [0.0303, 0.0056, 0.0610, 0]]),
    3: R([[0.0273, 0.0334, 0, 0.0893], [0.0313, 0.0313, 0, 0.0867], [0.0348, 0.0292, 0, 0.0820], [0.0378, 0.0269, 0, 0.0760], [0.0401, 0.0248, 0, 0.0688], [0.0420, 0.0228, 0, 0.0620], [0.0433, 0.0208, 0, 0.0553], [0.0441, 0.0190, 0, 0.0489], [0.0444, 0.0172, 0, 0.0432], [0.0445, 0.0157, 0, 0.0382], [0.0443, 0.0142, 0, 0.0338]]),
    4: R([[0.0267, 0.0180, 0.0694, 0], [0.0266, 0.0146, 0.0667, 0], [0.0261, 0.0118, 0.0633, 0], [0.0254, 0.0097, 0.0599, 0], [0.0245, 0.0080, 0.0565, 0], [0.0235, 0.0066, 0.0534, 0], [0.0226, 0.0056, 0.0506, 0], [0.0217, 0.0047, 0.0476, 0], [0.0208, 0.0040, 0.0454, 0], [0.0199, 0.0034, 0.0432, 0], [0.0193, 0.0030, 0.0412, 0]]),
    5: R([[0.0180, 0.0267, 0, 0.0694], [0.0218, 0.0262, 0, 0.0708], [0.0254, 0.0254, 0, 0.0707], [0.0287, 0.0242, 0, 0.0689], [0.0316, 0.0229, 0, 0.0660], [0.0341, 0.0214, 0, 0.0621], [0.0362, 0.0200, 0, 0.0577], [0.0376, 0.0186, 0, 0.0531], [0.0388, 0.0172, 0, 0.0484], [0.0396, 0.0158, 0, 0.0439], [0.0400, 0.0146, 0, 0.0397]]),
    6: R([[0.0269, 0.0269, 0.0625, 0.0625], [0.0292, 0.0242, 0.0675, 0.0558], [0.0309, 0.0214, 0.0703, 0.0488], [0.0319, 0.0188, 0.0711, 0.0421], [0.0323, 0.0165, 0.0709, 0.0361], [0.0324, 0.0144, 0.0695, 0.0310], [0.0321, 0.0125, 0.0678, 0.0265], [0.0316, 0.0109, 0.0657, 0.0228], [0.0308, 0.0096, 0.0635, 0.0196], [0.0302, 0.0084, 0.0612, 0.0169], [0.0294, 0.0074, 0.0588, 0.0147]]),
    7: R([[0.0226, 0.0198, 0.0556, 0.0417], [0.0234, 0.0169, 0.0565, 0.0350], [0.0236, 0.0142, 0.0560, 0.0292], [0.0235, 0.0120, 0.0545, 0.0242], [0.0230, 0.0102, 0.0526, 0.0202], [0.0225, 0.0086, 0.0506, 0.0169], [0.0218, 0.0073, 0.0484, 0.0142], [0.0210, 0.0062, 0.0462, 0.0120], [0.0203, 0.0054, 0.0442, 0.0102], [0.0196, 0.0046, 0.0422, 0.0088], [0.0189, 0.0040, 0.0404, 0.0076]]),
    8: R([[0.0198, 0.0226, 0.0417, 0.0556], [0.0226, 0.0212, 0.0481, 0.0530], [0.0249, 0.0198, 0.0530, 0.0491], [0.0266, 0.0181, 0.0565, 0.0447], [0.0279, 0.0162, 0.0588, 0.0400], [0.0285, 0.0146, 0.0597, 0.0354], [0.0289, 0.0130, 0.0599, 0.0312], [0.0290, 0.0116, 0.0594, 0.0274], [0.0288, 0.0103, 0.0583, 0.0240], [0.0284, 0.0092, 0.0570, 0.0212], [0.0280, 0.0081, 0.0555, 0.0187]]),
    9: R([[0.0179, 0.0179, 0.0417, 0.0417], [0.0194, 0.0161, 0.0450, 0.0372], [0.0204, 0.0142, 0.0468, 0.0325], [0.0208, 0.0123, 0.0475, 0.0281], [0.0210, 0.0107, 0.0473, 0.0240], [0.0208, 0.0093, 0.0464, 0.0206], [0.0205, 0.0080, 0.0452, 0.0177], [0.0200, 0.0069, 0.0438, 0.0152], [0.0195, 0.0060, 0.0423, 0.0131], [0.0190, 0.0052, 0.0408, 0.0113], [0.0183, 0.0046, 0.0392, 0.0098]]),
    10: R([[0.0099, 0.0457, 0.0510, 0.0853], [0.0102, 0.0492, 0.0574, 0.0930], [0.0102, 0.0519, 0.0636, 0.1000], [0.0100, 0.0540, 0.0700, 0.1062], [0.0097, 0.0552, 0.0761, 0.1115], [0.0095, 0.0556, 0.0821, 0.1155]]),
    11: R([[0.0457, 0.0090, 0.0855, 0.0510], [0.0421, 0.0094, 0.0777, 0.0448], [0.0389, 0.0087, 0.0712, 0.0397], [0.0362, 0.0079, 0.0658, 0.0354], [0.0336, 0.0070, 0.0609, 0.0315], [0.0311, 0.0059, 0.0562, 0.0279]])
  };
  // (Rb, Rbt, Eb) MPa
  var CONC = { 'B15': [8.5, 0.75, 24000], 'B20': [11.5, 0.9, 27500], 'B22.5': [13, 1.0, 28750], 'B25': [14.5, 1.05, 30000], 'B30': [17, 1.15, 32500] };
  var STEEL = {
    'CB240-T': { Rs: 210, Rsc: 210, alphaR: 0.426, xiR: 0.615 },
    'CB300-V': { Rs: 260, Rsc: 260, alphaR: 0.413, xiR: 0.584 },
    'CB400-V': { Rs: 350, Rsc: 350, alphaR: 0.391, xiR: 0.533 },
    'CB500-V': { Rs: 435, Rsc: 400, alphaR: 0.372, xiR: 0.493 }
  };
  var RHO_MIN = 0.1, PHI_LIST = [6, 8, 10, 12, 14, 16];
  // bản loại dầm: [hệ số nhịp, hệ số gối, chữ nhịp, chữ gối, tên]
  var BEAM = {
    1: [9 / 128, 1 / 8, '9/128', '1/8', '1 đầu ngàm – 1 đầu khớp'],
    2: [1 / 24, 1 / 12, '1/24', '1/12', '2 đầu ngàm'],
    3: [1 / 8, 0, '1/8', '0', '2 đầu khớp']
  };
  // cạnh trái/phải = l1 (cạnh ngắn), trên/dưới = l2 (cạnh dài). ngam = gạch xiên, khop = nét đứt, không có = tự do
  var SO_DO = {
    1: { ngam: [], khop: ['trai', 'phai', 'tren', 'duoi'], ten: '4 cạnh khớp' },
    2: { ngam: ['tren'], khop: ['trai', 'phai', 'duoi'], ten: 'Ngàm 1 cạnh dài' },
    3: { ngam: ['trai'], khop: ['phai', 'tren', 'duoi'], ten: 'Ngàm 1 cạnh ngắn' },
    4: { ngam: ['tren', 'duoi'], khop: ['trai', 'phai'], ten: 'Ngàm 2 cạnh dài' },
    5: { ngam: ['trai', 'phai'], khop: ['tren', 'duoi'], ten: 'Ngàm 2 cạnh ngắn' },
    6: { ngam: ['tren', 'phai'], khop: ['duoi', 'trai'], ten: 'Ngàm 2 cạnh kề' },
    7: { ngam: ['tren', 'duoi', 'phai'], khop: ['trai'], ten: 'Khớp 1 cạnh ngắn' },
    8: { ngam: ['trai', 'phai', 'duoi'], khop: ['tren'], ten: 'Khớp 1 cạnh dài' },
    9: { ngam: ['trai', 'phai', 'tren', 'duoi'], khop: [], ten: '4 cạnh ngàm' },
    10: { ngam: ['trai', 'phai', 'duoi'], khop: [], ten: 'Tự do 1 cạnh dài' },
    11: { ngam: ['tren', 'duoi', 'phai'], khop: [], ten: 'Tự do 1 cạnh ngắn' }
  };

  function f(v, d) { var x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : d; }

  function interp(sch, r) {
    var data = COEFF[sch] || COEFF[9];
    var ks = Object.keys(data).map(Number).sort(function (a, b) { return a - b; });
    var at = function (k) { return data[k.toFixed(2)]; };
    if (r <= ks[0]) return at(ks[0]).slice();
    if (r >= ks[ks.length - 1]) return at(ks[ks.length - 1]).slice();
    for (var i = 0; i < ks.length - 1; i++) {
      var k1 = ks[i], k2 = ks[i + 1];
      if (k1 <= r && r <= k2) {
        var t = (r - k1) / (k2 - k1), a = at(k1), b = at(k2);
        return [0, 1, 2, 3].map(function (j) { return a[j] + t * (b[j] - a[j]); });
      }
    }
    return at(ks[ks.length - 1]).slice();
  }

  function thep(phi, le8, gt8) { return STEEL[phi > 8 ? gt8 : le8] || STEEL['CB400-V']; }

  /* M (kN·m/m) → thép cho dải rộng 1 m. cfg {rb,h,c,le8,gt8}; duoi = Ø lớp thép nằm ngoài (mm) */
  function tinhThep(M, cfg, duoi, chon) {
    var rb = cfg.rb, h = cfg.h, c = cfg.c, b = 1000, Mabs = Math.abs(M) * 1e6;
    duoi = duoi || 0;
    function req(phi) {
      var a = c + Math.max(0, duoi) + Math.max(0, phi) / 2;
      var h0 = Math.max(30, h - a);
      var am = Mabs / Math.max(1, rb * b * h0 * h0);
      var xi = am >= 0.5 ? 1 : 1 - Math.sqrt(Math.max(0, 1 - 2 * am));
      var As = xi * rb * b * h0 / Math.max(thep(phi, cfg.le8, cfg.gt8).Rs, 1);
      var Asmin = RHO_MIN / 100 * b * h0;
      return { h0: h0, am: am, zeta: 1 - xi / 2, As: Math.max(As, Mabs > 0 ? Asmin : 0) };
    }
    function aR(phi) { return thep(phi, cfg.le8, cfg.gt8).alphaR; }
    var smax = h <= 150 ? 200 : Math.min(1.5 * h, 400);
    var phi, s, Asbt, q, syc;
    if (Mabs <= 0) {
      phi = s = syc = Asbt = 0; q = req(0);
    } else if (chon && chon[0]) {
      phi = +chon[0]; q = req(phi);
      var ar = Math.PI * phi * phi / 4;
      syc = ar * 1000 / Math.max(1, q.As);
      // mở rộng (không có ở PM3): chon[1] = 'tu' → bước thưa nhất vẫn đủ As, trong [50; smax]
      s = chon[1] === 'tu' ? Math.max(50, Math.min(smax, Math.floor(syc / 10) * 10)) : chon[1] ? +chon[1] : 0;
      Asbt = s ? ar * 1000 / Math.max(1, s) : 0;
    } else {
      var ung = PHI_LIST.map(function (p) {
        var ar = Math.PI * p * p / 4, r = req(p);
        var s0 = ar * 1000 / Math.max(1, r.As);
        s0 = Math.max(80, Math.min(smax, Math.floor(s0 / 10) * 10));
        return { phi: p, s: s0, Asbt: ar * 1000 / Math.max(1, s0), r: r };
      });
      var hop = ung.filter(function (u) { return u.Asbt >= u.r.As && u.r.am <= aR(u.phi); });
      var u = hop.length ? hop[0] : ung[0];
      phi = u.phi; q = u.r; s = u.s; Asbt = u.Asbt;
      if (!hop.length) { Asbt = 0; s = 0; }
      syc = Math.PI * phi * phi / 4 * 1000 / Math.max(1, q.As);
    }
    var mu = q.h0 > 0 ? Asbt / (b * q.h0) * 100 : 0;
    var ok = Mabs <= 0 || (Asbt >= q.As && q.am <= aR(phi));
    return { am: q.am, zeta: q.zeta, As: q.As, mu: mu, syc: syc, s: s, Asbt: Asbt, h0: q.h0, a: h - q.h0, phi: phi, ok: ok, capKep: Mabs > 0 && q.am > aR(phi), aR: aR(phi), smax: smax };
  }

  /* inp: {l1,l2,h,c,be,le8,gt8,g,p,sd,sdDam,tuDong,laDam,chon:{M1:[phi,s],...}} */
  function tinh(inp) {
    var l1 = f(inp.l1, 3.6), l2 = f(inp.l2, 7.0);
    if (l1 > l2) { var t = l1; l1 = l2; l2 = t; }
    var h = f(inp.h, 100), c = f(inp.c, 20), be = CONC[inp.be] ? inp.be : 'B25';
    var le8 = STEEL[inp.le8] ? inp.le8 : 'CB240-T', gt8 = STEEL[inp.gt8] ? inp.gt8 : 'CB300-V';
    var g = f(inp.g, 4.162), p = f(inp.p, 2.6), sd = Math.round(f(inp.sd, 9));
    var tuDong = inp.tuDong !== false;
    var q = g + p, r = l2 / Math.max(l1, 0.001), P = q * l1 * l2;
    var dam = tuDong ? r >= 2 : !!inp.laDam;
    var a1 = 0, a2 = 0, b1 = 0, b2 = 0, M1, M2, MI, MII, ct = null, sdDam = Math.round(f(inp.sdDam, 1));
    if (!dam) {
      var k = interp(sd, Math.min(r, sd < 10 ? 2 : 1.5));
      a1 = k[0]; a2 = k[1]; b1 = k[2]; b2 = k[3];
      M1 = a1 * P; M2 = a2 * P; MI = -b1 * P; MII = -b2 * P;
    } else {
      var B = BEAM[sdDam] || BEAM[1];
      M1 = B[0] * q * l1 * l1; MI = -B[1] * q * l1 * l1; M2 = 0; MII = 0;
      ct = { M1: B[2] + '·q·l₁²', MI: B[1] ? '−' + B[3] + '·q·l₁²' : '0' };
    }
    var cfg = { rb: CONC[be][0], h: h, c: c, le8: le8, gt8: gt8 }, chon = inp.chon || {};
    var st = {};
    st.M1 = tinhThep(M1, cfg, 0, chon.M1);
    st.M2 = tinhThep(M2, cfg, Math.abs(M1) > 1e-9 ? st.M1.phi : 0, chon.M2);
    st.MI = tinhThep(MI, cfg, 0, chon.MI);
    st.MII = tinhThep(MII, cfg, Math.abs(MI) > 1e-9 ? st.MI.phi : 0, chon.MII);
    var M = { M1: M1, M2: M2, MI: MI, MII: MII }, ok = true;
    Object.keys(st).forEach(function (n) { if (Math.abs(M[n]) > 1e-9) ok = ok && st[n].ok; });
    return { l1: l1, l2: l2, h: h, c: c, r: r, q: q, P: P, g: g, p: p, sd: sd, sdDam: sdDam, be: be, rb: cfg.rb, le8: le8, gt8: gt8,
      dam: dam, loai: dam ? 'Bản loại dầm' : 'Bản kê 4 cạnh', a1: a1, a2: a2, b1: b1, b2: b2, M1: M1, M2: M2, MI: MI, MII: MII, ct: ct, thep: st, ok: ok };
  }

  window.SAN = { COEFF: COEFF, CONC: CONC, STEEL: STEEL, BEAM: BEAM, SO_DO: SO_DO, PHI_LIST: PHI_LIST, interp: interp, tinhThep: tinhThep, tinh: tinh };
})();
