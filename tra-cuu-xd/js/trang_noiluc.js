/* PVA Tra cứu Xây dựng — trang "Biểu đồ M, Q dầm". Lõi: js/noiluc.js (window.NL).
 * app.js gọi window.dungNoiLuc(api) lúc khởi động. */
(function () {
  'use strict';
  window.dungNoiLuc = function (A) {
    var NL = window.NL, $ = function (id) { return document.getElementById(id); };
    var S = A.S, so = A.so, esc = A.esc;
    var LOC = [['all', 'Tất cả'], ['kk', 'Dầm đơn giản'], ['nt', 'Công xôn'], ['nk', 'Ngàm – khớp'], ['nn', 'Ngàm – ngàm']];
    var MAU_TAI = { P: '#D33F49', q: '#E07A10', M: '#7C4DDB' };
    var R = null, hinh = null;

    function so3(v) { return String(+(+v).toFixed(3)); }
    function fm(v) { if (v == null || !isFinite(v)) return '—'; var r = +v.toFixed(2); return (Object.is(r, -0) ? 0 : r).toString(); }
    function fm2(v) { return (v < 0 ? '−' : '') + Math.abs(+v.toFixed(2)).toFixed(2); }

    /* ---------------------------------------------------------- đọc số liệu */
    function docSo() {
      var L = so(S.nl.L), loi = [], tai = [];
      if (!(L > 0)) loi.push('Nhịp L phải > 0');
      S.nl.tai.forEach(function (t, i) {
        var n = i + 1;
        if (t.loai === 'q') {
          var o = { loai: 'q', q1: so(t.q1), q2: so(t.q2), x1: so(t.x1), x2: so(t.x2) };
          if ([o.q1, o.q2, o.x1, o.x2].some(function (v) { return v == null; })) { loi.push('Tải ' + n + ': nhập đủ q₁, q₂, x₁, x₂'); return; }
          if (!(o.x2 > o.x1) || o.x1 < 0 || (L > 0 && o.x2 > L + 1e-9)) { loi.push('Tải ' + n + ': cần 0 ≤ x₁ < x₂ ≤ L'); return; }
          tai.push(o);
        } else {
          var gt = so(t.loai === 'P' ? t.P : t.M), a = so(t.a);
          if (gt == null || a == null) { loi.push('Tải ' + n + ': nhập đủ số'); return; }
          if (a < 0 || (L > 0 && a > L + 1e-9)) { loi.push('Tải ' + n + ': cần 0 ≤ a ≤ L'); return; }
          tai.push(t.loai === 'P' ? { loai: 'P', P: gt, a: a } : { loai: 'M', M: gt, a: a });
        }
      });
      return { L: L, tai: tai, loi: loi };
    }

    /* ---------------------------------------------------------- vẽ sơ đồ (gối + tải) */
    function veGoi(kieu, x, yB, ben, mini) {
      var s = '', c = '#2C3E57', k = mini ? 0.62 : 1;
      if (kieu === 'khop' || kieu === 'lan') {
        var h = 16 * k, w = 11 * k;
        s += '<path d="M' + x + ' ' + (yB + 2) + 'l' + (-w) + ' ' + h + 'h' + (2 * w) + 'z" fill="#fff" stroke="' + c + '" stroke-width="1.5" stroke-linejoin="round"/>';
        var yd = yB + 2 + h + (kieu === 'lan' ? 5 * k : 0);
        if (kieu === 'lan') s += '<circle cx="' + (x - w / 2) + '" cy="' + (yd - 2.4 * k) + '" r="' + 2.4 * k + '" fill="#fff" stroke="' + c + '" stroke-width="1.2"/><circle cx="' + (x + w / 2) + '" cy="' + (yd - 2.4 * k) + '" r="' + 2.4 * k + '" fill="#fff" stroke="' + c + '" stroke-width="1.2"/>';
        s += '<line x1="' + (x - w - 5 * k) + '" y1="' + yd + '" x2="' + (x + w + 5 * k) + '" y2="' + yd + '" stroke="' + c + '" stroke-width="1.5"/>';
        if (!mini) for (var i = 0; i < 5; i++) s += '<line x1="' + (x - w - 2 + i * 6) + '" y1="' + (yd + 1) + '" x2="' + (x - w - 7 + i * 6) + '" y2="' + (yd + 6) + '" stroke="' + c + '"/>';
      } else if (kieu === 'ngam') {
        var hh = 20 * k, d = ben === 'trai' ? -1 : 1;
        s += '<line x1="' + x + '" y1="' + (yB - hh) + '" x2="' + x + '" y2="' + (yB + hh) + '" stroke="' + c + '" stroke-width="2"/>';
        for (var j = 0; j <= (mini ? 4 : 6); j++) {
          var yy = yB - hh + j * (2 * hh) / (mini ? 4 : 6);
          s += '<line x1="' + x + '" y1="' + yy + '" x2="' + (x + d * 6 * k) + '" y2="' + (yy + 6 * k) + '" stroke="' + c + '" stroke-width="1.1"/>';
        }
      }
      return s;
    }
    function muiTen(x1, y1, x2, y2, mau, w) {
      var ang = Math.atan2(y2 - y1, x2 - x1), h = w ? 7 : 5;
      var p1 = [x2 - h * Math.cos(ang - 0.45), y2 - h * Math.sin(ang - 0.45)], p2 = [x2 - h * Math.cos(ang + 0.45), y2 - h * Math.sin(ang + 0.45)];
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x2 - 0.6 * h * Math.cos(ang)) + '" y2="' + (y2 - 0.6 * h * Math.sin(ang)) + '" stroke="' + mau + '" stroke-width="' + (w || 1.3) + '"/>' +
        '<path d="M' + x2 + ' ' + y2 + 'L' + p1[0] + ' ' + p1[1] + 'L' + p2[0] + ' ' + p2[1] + 'z" fill="' + mau + '"/>';
    }
    /* g: {X0, X1, yB, mini} */
    function soDo(goi, L, tai, g) {
      var sx = (g.X1 - g.X0) / L, X = function (x) { return g.X0 + x * sx; }, s = '', mini = g.mini;
      var qMax = Math.max.apply(null, [1e-9].concat(tai.filter(function (t) { return t.loai === 'q'; }).map(function (t) { return Math.max(Math.abs(t.q1), Math.abs(t.q2)); })));
      var hq = mini ? 14 : 30, NH = [];
      tai.forEach(function (t) {
        if (t.loai !== 'q') return;
        var a = X(t.x1), b = X(t.x2), h1 = Math.abs(t.q1) / qMax * hq, h2 = Math.abs(t.q2) / qMax * hq, y0 = g.yB - (mini ? 3 : 5);
        s += '<path d="M' + a + ' ' + y0 + 'L' + a + ' ' + (y0 - h1) + 'L' + b + ' ' + (y0 - h2) + 'L' + b + ' ' + y0 + 'z" fill="' + MAU_TAI.q + '" fill-opacity=".1" stroke="' + MAU_TAI.q + '" stroke-width="1.1"/>';
        var n = Math.max(2, Math.round((b - a) / (mini ? 11 : 18)));
        for (var i = 0; i <= n; i++) {
          var xx = a + (b - a) * i / n, hh = h1 + (h2 - h1) * i / n;
          if (hh > (mini ? 3 : 6)) s += muiTen(xx, y0 - hh, xx, y0, MAU_TAI.q, mini ? 0.9 : 1.1);
        }
        if (!mini) {
          var nhan = Math.abs(t.q1 - t.q2) < 1e-9 ? 'q = ' + fm(t.q1) : 'q = ' + fm(t.q1) + ' → ' + fm(t.q2);
          NH.push({ x: (a + b) / 2, y: y0 - Math.max(h1, h2) - 5, t: nhan + ' kN/m', m: MAU_TAI.q });
        }
      });
      // dầm
      s += '<rect x="' + g.X0 + '" y="' + (g.yB - (mini ? 2 : 3)) + '" width="' + (g.X1 - g.X0) + '" height="' + (mini ? 4 : 6) + '" rx="1" fill="#2C3E57"/>';
      tai.forEach(function (t) {
        var x = X(t.a);
        if (t.loai === 'P') {
          var len = mini ? 20 : 46, top = g.yB - len - (mini ? 3 : 4);
          s += t.P >= 0 ? muiTen(x, top, x, g.yB - (mini ? 3 : 4), MAU_TAI.P, mini ? 1.4 : 2) : muiTen(x, g.yB - (mini ? 3 : 4), x, top, MAU_TAI.P, mini ? 1.4 : 2);
          if (!mini) NH.unshift({ x: x, y: top - 5, t: 'P = ' + fm(t.P) + ' kN', m: MAU_TAI.P });
        } else if (t.loai === 'M') {
          var r = mini ? 8 : 15, a1 = 160 * Math.PI / 180, a2 = 40 * Math.PI / 180;
          var p = 'M' + (r * Math.cos(a1)).toFixed(2) + ' ' + (r * Math.sin(a1)).toFixed(2) + ' A' + r + ' ' + r + ' 0 1 1 ' + (r * Math.cos(a2)).toFixed(2) + ' ' + (r * Math.sin(a2)).toFixed(2);
          var ex = r * Math.cos(a2), ey = r * Math.sin(a2), tx = -Math.sin(a2), ty = Math.cos(a2), hd = mini ? 4 : 6;
          var dau = 'M' + (ex + tx * hd).toFixed(2) + ' ' + (ey + ty * hd).toFixed(2) + 'L' + (ex - ty * hd * 0.55).toFixed(2) + ' ' + (ey + tx * hd * 0.55).toFixed(2) + 'L' + (ex + ty * hd * 0.55).toFixed(2) + ' ' + (ey - tx * hd * 0.55).toFixed(2) + 'z';
          s += '<g transform="translate(' + x + ' ' + g.yB + ')' + (t.M < 0 ? ' scale(-1 1)' : '') + '"><path d="' + p + '" fill="none" stroke="' + MAU_TAI.M + '" stroke-width="' + (mini ? 1.4 : 2) + '"/><path d="' + dau + '" fill="' + MAU_TAI.M + '"/></g>';
          if (!mini) s += '<text x="' + x + '" y="' + (g.yB + r + 14) + '" text-anchor="middle" font-size="' + FS + '" font-weight="700" fill="' + MAU_TAI.M + '" paint-order="stroke" stroke="#fff" stroke-width="3">M = ' + fm(t.M) + ' kN·m</text>';
        }
      });
      // nhãn tải phía trên: nhãn nào đè lên nhãn đã đặt thì đẩy lên một dòng
      var daDat = [];
      NH.forEach(function (n) {
        var w = n.t.length * FS * 0.56, l = Math.max(g.X0 - 30, n.x - w / 2), r = l + w, y = n.y;
        for (var k = 0; k < 8; k++) {
          var dung = daDat.some(function (d) { return l < d.r + 4 && r > d.l - 4 && Math.abs(y - d.y) < FS + 2; });
          if (!dung) break;
          y -= FS + 3;
        }
        daDat.push({ l: l, r: r, y: y });
        s += '<text x="' + (l + w / 2) + '" y="' + y + '" text-anchor="middle" font-size="' + FS + '" font-weight="700" fill="' + n.m + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + n.t + '</text>';
      });
      var G = NL.GOI[goi];
      s += veGoi(G.trai, g.X0, g.yB, 'trai', mini) + veGoi(G.phai, g.X1, g.yB, 'phai', mini);
      if (!mini) {
        if (G.trai !== 'tudo') s += '<text x="' + (g.X0 - (G.trai === 'ngam' ? 14 : 18)) + '" y="' + (g.yB - 8) + '" text-anchor="end" font-size="12" font-weight="800" fill="#2C3E57">A</text>';
        if (G.phai !== 'tudo') s += '<text x="' + (g.X1 + (G.phai === 'ngam' ? 14 : 18)) + '" y="' + (g.yB - 8) + '" font-size="12" font-weight="800" fill="#2C3E57">B</text>';
      }
      return s;
    }

    /* ---------------------------------------------------------- biểu đồ lớn */
    // khung hẹp (điện thoại): hình hẹp hơn + chữ to hơn để vừa màn hình, không phải vuốt ngang
    var HEP = false, FS = 11.5;
    function datKhoHinh() {
      var w = $('nlVe').clientWidth || 640;
      HEP = w < 560; FS = HEP ? 14 : 11.5;
      if (HEP) { W = 430; X0 = 50; X1 = 392; } else { W = 660; X0 = 64; X1 = 612; }
    }
    var W = 660, X0 = 64, X1 = 612, Y = { info: 16, yB: 118, chuoi: 166, tong: 186, q: 268, m: 420 }, HT = 512, BQ = 50, BM = 60;

    function veBieuDo(r, goi, L, tai) {
      var sx = (X1 - X0) / L, X = function (x) { return X0 + x * sx; };
      var s = '<svg id="nlSvg" viewBox="0 0 ' + W + ' ' + HT + '" width="100%" font-family="Be Vietnam Pro,Segoe UI,sans-serif" style="touch-action:pan-y">';
      // nền hai biểu đồ
      s += '<rect x="0" y="' + (Y.q - BQ - 22) + '" width="' + W + '" height="' + (2 * BQ + 40) + '" fill="#F7FAFE"/>';
      s += '<rect x="0" y="' + (Y.m - BM - 22) + '" width="' + W + '" height="' + (2 * BM + 40) + '" fill="#FBF8F4"/>';
      // tên biểu đồ: chữ dọc ở lề trái, không đè lên số
      s += '<text x="24" y="' + Y.q + '" transform="rotate(-90 24 ' + Y.q + ')" text-anchor="middle" font-size="12" font-weight="800" fill="#1767D8">Q (kN)</text>';
      s += '<text x="24" y="' + Y.m + '" transform="rotate(-90 24 ' + Y.m + ')" text-anchor="middle" font-size="12" font-weight="800" fill="#C2410C">M (kN·m)</text>';
      s += soDo(goi, L, tai, { X0: X0, X1: X1, yB: Y.yB });
      // kích thước
      var moc = [0, L];
      tai.forEach(function (t) { if (t.loai === 'q') moc.push(t.x1, t.x2); else moc.push(t.a); });
      moc = moc.filter(function (x) { return x >= 0 && x <= L; }).sort(function (a, b) { return a - b; })
        .filter(function (x, i, a) { return i === 0 || x - a[i - 1] > 1e-9; });
      if (moc.length > 2) for (var i = 0; i + 1 < moc.length; i++) s += A.kt(X(moc[i]), Y.chuoi, X(moc[i + 1]), Y.chuoi, so3(moc[i + 1] - moc[i]), '#7A8BA3', -5);
      s += A.kt(X0, Y.tong, X1, Y.tong, 'L = ' + so3(L) + ' m', '#4A5B73', 15);
      // đường dóng gối
      [X0, X1].forEach(function (x) { s += '<line x1="' + x + '" y1="' + (Y.q - BQ - 22) + '" x2="' + x + '" y2="' + (Y.m + BM + 18) + '" stroke="#D5DEEA" stroke-dasharray="2 3"/>'; });

      s += duongBD(r, 'Q', Y.q, BQ, -1, '#1767D8', '#D33F49', X, sx);
      s += duongBD(r, 'M', Y.m, BM, 1, '#C2410C', '#7C4DDB', X, sx);
      // con trỏ tra cứu
      s += '<g id="nlCT" style="display:none" pointer-events="none"><line id="nlCTl" y1="' + (Y.q - BQ - 20) + '" y2="' + (Y.m + BM + 18) + '" stroke="#0C3C73" stroke-dasharray="3 2"/>' +
        '<circle id="nlCTq" r="4" fill="#1767D8" stroke="#fff" stroke-width="1.5"/><circle id="nlCTm" r="4" fill="#C2410C" stroke="#fff" stroke-width="1.5"/></g>';
      s += '<text id="nlInfo" x="' + W / 2 + '" y="' + Y.info + '" text-anchor="middle" font-size="' + (FS + 0.5) + '" font-weight="600" fill="#66768B">' + (HEP ? 'Chạm lên hình để tra Q, M' : 'Rê chuột (hoặc chạm) lên hình để tra Q, M tại mọi điểm') + '</text>';
      s += '<rect id="nlBat" x="' + (X0 - 8) + '" y="0" width="' + (X1 - X0 + 16) + '" height="' + HT + '" fill="transparent"/>';
      return s + '</svg>';
    }

    /* Biểu đồ Q (chieu = −1: dương vẽ lên) hoặc M (chieu = +1: dương vẽ xuống — phía thớ căng). */
    function duongBD(r, ten, y0, bien, chieu, mauDuong, mauAm, X, sx) {
      var lay = function (p) { return p[ten]; };
      var maxAbs = Math.max(1e-9, Math.max.apply(null, r.mau.map(function (p) { return Math.abs(lay(p)); })));
      var k = maxAbs < 1e-7 ? 0 : bien / maxAbs, Yv = function (v) { return y0 + chieu * v * k; };
      var s = '';
      // gạch đứng kiểu sách cơ học kết cấu
      for (var px = X0 + 3; px < X1; px += 6) {
        var x = (px - X0) / sx, v = ten === 'Q' ? r.Q(x, true) : r.M(x, true);
        if (Math.abs(v * k) < 0.8) continue;
        s += '<line x1="' + px.toFixed(1) + '" y1="' + y0 + '" x2="' + px.toFixed(1) + '" y2="' + Yv(v).toFixed(1) + '" stroke="' + (v >= 0 ? mauDuong : mauAm) + '" stroke-opacity=".35" stroke-width="1"/>';
      }
      var d = 'M' + X0 + ' ' + y0 + r.mau.map(function (p) { return 'L' + X(p.x).toFixed(2) + ' ' + Yv(lay(p)).toFixed(2); }).join('') + 'L' + X1 + ' ' + y0;
      s += '<path d="' + d + 'z" fill="' + mauDuong + '" fill-opacity=".06"/>';
      s += '<path d="' + d + '" fill="none" stroke="' + mauDuong + '" stroke-width="2" stroke-linejoin="round"/>';
      s += '<line x1="' + (X0 - 6) + '" y1="' + y0 + '" x2="' + (X1 + 6) + '" y2="' + y0 + '" stroke="#475569" stroke-width="1.2"/>';
      // dấu (+)(−)
      var coDuong = r.mau.some(function (p) { return lay(p) * k > 2; }), coAm = r.mau.some(function (p) { return lay(p) * k < -2; });
      if (coDuong) s += '<text x="' + (X1 + 22) + '" y="' + (y0 + chieu * 18 + 4) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + mauDuong + '">+</text>';
      if (coAm) s += '<text x="' + (X1 + 22) + '" y="' + (y0 - chieu * 18 + 4) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + mauAm + '">−</text>';
      // nhãn giá trị
      var ung = [];
      r.diem.forEach(function (x) {
        if (x > 0) ung.push({ x: x, v: ten === 'Q' ? r.Q(x, false) : r.M(x, false), ben: -1 });
        if (x < r.L) ung.push({ x: x, v: ten === 'Q' ? r.Q(x, true) : r.M(x, true), ben: 1 });
      });
      if (ten === 'M') { [r.Mmax, r.Mmin].forEach(function (c) { if (c) ung.push({ x: c.x, v: c.v, ben: 0, uu: true }); }); }
      ung = ung.filter(function (u) { return Math.abs(u.v) * k > 1.5 || (u.uu && Math.abs(u.v) > 1e-9); });
      // gộp nhãn trùng (cùng x, cùng giá trị)
      var gop = [];
      ung.forEach(function (u) {
        var t = gop.filter(function (g) { return Math.abs(g.x - u.x) < 1e-9 && Math.abs(g.v - u.v) < 1e-6 * (1 + Math.abs(u.v)); })[0];
        if (t) { t.ben = 0; t.uu = t.uu || u.uu; } else gop.push(u);
      });
      gop.sort(function (a, b) { return (b.uu ? 1 : 0) - (a.uu ? 1 : 0) || Math.abs(b.v) - Math.abs(a.v); });
      var dat = [];
      gop.forEach(function (u) {
        var px = X(u.x) + u.ben * 5, py = Yv(u.v) + (chieu * u.v >= 0 ? 14 : -6);
        if (u.ben === 0 && Math.abs(Yv(u.v) - y0) < 14) py = Yv(u.v) + (chieu * u.v >= 0 ? 14 : -6);
        var anc = u.ben < 0 ? 'end' : u.ben > 0 ? 'start' : 'middle';
        if (px < X0 + 30 && anc === 'end') anc = 'start';
        if (px > X1 - 30 && anc === 'start') anc = 'end';
        var w = 8 * fm(u.v).length + 4, lx = anc === 'end' ? px - w : anc === 'middle' ? px - w / 2 : px;
        var dung = dat.some(function (o) { return lx < o.x2 && lx + w > o.x1 && Math.abs(py - o.y) < 13; });
        if (dung) return;
        dat.push({ x1: lx, x2: lx + w, y: py });
        s += '<text x="' + px.toFixed(1) + '" y="' + py.toFixed(1) + '" text-anchor="' + anc + '" font-size="' + FS + '" font-weight="700" fill="' + (u.v >= 0 ? mauDuong : mauAm) + '" paint-order="stroke" stroke="#fff" stroke-width="3">' + fm(u.v) + '</text>';
      });
      if (!coDuong && !coAm) s += '<text x="' + (X0 + X1) / 2 + '" y="' + (y0 - 6) + '" text-anchor="middle" font-size="' + FS + '" fill="#94A3B8">' + ten + ' = 0</text>';
      return s;
    }

    function ganTroChuot(r) {
      var svg = $('nlSvg'); if (!svg) return;
      var sx = (X1 - X0) / r.L;
      var kQ = BQ / Math.max(1e-9, Math.max.apply(null, r.mau.map(function (p) { return Math.abs(p.Q); })));
      var kM = BM / Math.max(1e-9, Math.max.apply(null, r.mau.map(function (p) { return Math.abs(p.M); })));
      function tra(e) {
        var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        var p = pt.matrixTransform(svg.getScreenCTM().inverse());
        var x = Math.max(0, Math.min(r.L, (p.x - X0) / sx)), px = X0 + x * sx;
        var q = r.Q(x, true), m = r.M(x, true);
        $('nlCT').style.display = '';
        $('nlCTl').setAttribute('x1', px); $('nlCTl').setAttribute('x2', px);
        $('nlCTq').setAttribute('cx', px); $('nlCTq').setAttribute('cy', Y.q - q * kQ);
        $('nlCTm').setAttribute('cx', px); $('nlCTm').setAttribute('cy', Y.m + m * kM);
        var info = $('nlInfo');
        info.textContent = HEP ? 'x = ' + so3(x) + ' · Q = ' + fm(q) + ' · M = ' + fm(m) : 'x = ' + so3(x) + ' m    Q = ' + fm(q) + ' kN    M = ' + fm(m) + ' kN·m';
        info.setAttribute('fill', '#0C3C73');
      }
      var bat = $('nlBat');
      bat.addEventListener('pointermove', tra);
      bat.addEventListener('pointerdown', tra);
      bat.addEventListener('pointerleave', function () { $('nlCT').style.display = 'none'; });
    }

    /* ---------------------------------------------------------- dựng giao diện */
    function veLoc() {
      $('nlLoc').innerHTML = LOC.map(function (x) { return '<button class="chip' + (S.nl.loc === x[0] ? ' on' : '') + '" data-l="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    }
    function veMau() {
      var chon = R && R.mauKhop ? R.mauKhop.id : null;
      $('nlMau').innerHTML = NL.MAU.filter(function (m) { return S.nl.loc === 'all' || m.goi === S.nl.loc; }).map(function (m) {
        var L = 6, tai = m.tai(L);
        return '<button class="mtile' + (m.id === chon ? ' sel' : '') + '" data-m="' + m.id + '" title="' + esc(NL.GOI[m.goi].ten + ' — ' + m.ten) + '">' +
          '<svg viewBox="0 0 150 52">' + soDo(m.goi, L, tai, { X0: 18, X1: 132, yB: 30, mini: true }) + '</svg>' +
          '<b>' + esc(m.ten) + '</b><span>' + esc(NL.GOI[m.goi].ngan) + ' · ' + esc(m.tom) + '</span></button>';
      }).join('');
    }
    function veGoiChon() {
      $('nlGoi').innerHTML = Object.keys(NL.GOI).map(function (k) {
        return '<button class="goi-btn' + (S.nl.goi === k ? ' on' : '') + '" data-g="' + k + '"><svg viewBox="0 0 90 34">' +
          soDo(k, 1, [], { X0: 14, X1: 76, yB: 14, mini: true }) + '</svg>' + NL.GOI[k].ten + '</button>';
      }).join('');
    }
    var TRUONG = {
      P: [['P', 'P (kN)'], ['a', 'Cách A: a (m)']],
      M: [['M', 'M (kN·m)'], ['a', 'Cách A: a (m)']],
      q: [['q1', 'q đầu'], ['q2', 'q cuối'], ['x1', 'Từ x (m)'], ['x2', 'Đến x (m)']],
      qDeu: [['q1', 'q (kN/m)'], ['x1', 'Từ x (m)'], ['x2', 'Đến x (m)']]
    };
    function laDeu(t) { return t.deu != null ? t.deu : so(t.q1) === so(t.q2); }
    // hình nhỏ giải thích ý nghĩa các ô của tải phân bố
    function hinhQ(deu) {
      var c = MAU_TAI.q, s = '<svg class="q-goi" viewBox="0 0 132 54" aria-hidden="true">';
      s += '<path d="' + (deu ? 'M22 12H110V30H22Z' : 'M22 24L110 8V30H22Z') + '" fill="' + c + '" fill-opacity=".14" stroke="' + c + '" stroke-width="1.2"/>';
      [30, 48, 66, 84, 102].forEach(function (x) { var y = deu ? 12 : 24 - (x - 22) * 16 / 88; s += '<path d="M' + x + ' ' + (y + 2) + 'V28" stroke="' + c + '" stroke-width="1"/><path d="M' + (x - 2) + ' 25.5L' + x + ' 29L' + (x + 2) + ' 25.5" fill="none" stroke="' + c + '"/>'; });
      s += '<rect x="4" y="30" width="124" height="3" fill="#2C3E57"/>';
      s += '<text x="22" y="' + (deu ? 9 : 21) + '" font-size="8.5" font-weight="700" fill="' + c + '" text-anchor="middle">' + (deu ? '' : 'q đầu') + '</text>';
      s += '<text x="' + (deu ? 66 : 110) + '" y="' + (deu ? 9 : 6) + '" font-size="8.5" font-weight="700" fill="' + c + '" text-anchor="middle">' + (deu ? 'q' : 'q cuối') + '</text>';
      s += '<path d="M4 41H22M22 37V45M110 37V45M4 37V45" stroke="#7A8BA3"/><text x="13" y="52" font-size="7.5" fill="#66768B" text-anchor="middle">từ x</text>';
      s += '<path d="M4 47.5H110" stroke="#7A8BA3" stroke-dasharray="2 2"/><text x="118" y="45" font-size="7.5" fill="#66768B">đến x</text>';
      s += '<text x="4" y="28" font-size="7.5" font-weight="800" fill="#2C3E57">A</text>';
      return s + '</svg>';
    }
    var TEN_TAI = { P: 'Lực tập trung', q: 'Tải phân bố', M: 'Mômen tập trung' };
    function veTai() {
      if (!S.nl.tai.length) { $('nlTai').innerHTML = '<div class="rong" style="margin-top:10px;padding:14px">Chưa có tải — bấm nút bên dưới để thêm.</div>'; return; }
      $('nlTai').innerHTML = S.nl.tai.map(function (t, i) {
        var deu = t.loai === 'q' && laDeu(t), truong = t.loai === 'q' ? TRUONG[deu ? 'qDeu' : 'q'] : TRUONG[t.loai];
        var dau = '<div class="tai-dau"><span class="tai-loai ' + t.loai + '">' + t.loai + '</span><b>' + TEN_TAI[t.loai] + '</b>' +
          (t.loai === 'q' ? '<label class="chk"><input type="checkbox" data-deu="' + i + '"' + (deu ? ' checked' : '') + '> Tải đều</label>' : '') +
          '<button class="btn nhe do xoa" data-xoa="' + i + '" title="Xoá tải này"><svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13"/></svg></button></div>';
        var o = truong.map(function (f) {
          return '<div class="o"><label>' + f[1] + '</label><input data-k="' + f[0] + '" inputmode="decimal" value="' + esc(t[f[0]] == null ? '' : t[f[0]]) + '"></div>';
        }).join('');
        var ghi = t.loai === 'q' ? '<div class="tai-ghi">' + hinhQ(deu) + '<span>Tải tác dụng trên đoạn <b>từ x đến x</b>, đo từ gối A (cả nhịp: 0 → L). ' +
          (deu ? 'Bỏ chọn <b>Tải đều</b> nếu tải hình thang hoặc tam giác.' : '<b>q đầu</b> tại điểm "từ x", <b>q cuối</b> tại điểm "đến x", đơn vị kN/m (tam giác: một đầu = 0).') + '</span></div>'
          : '<div class="tai-ghi"><span>' + (t.loai === 'P' ? 'Lực hướng xuống là dương' : 'Quay theo chiều kim đồng hồ là dương') + '; a là khoảng cách từ gối A tới điểm đặt.</span></div>';
        return '<div class="tai-dong" data-i="' + i + '">' + dau + '<div class="tai-o">' + o + '</div>' + ghi + '</div>';
      }).join('');
      $('nlTai').querySelectorAll('input').forEach(A.danhDau);
    }

    function tinh() {
      var d = docSo();
      $('nlL').classList.toggle('sai', !(d.L > 0) && S.nl.L.trim() !== '');
      R = null;
      if (!d.loi.length && d.L > 0) {
        try {
          R = NL.giai(S.nl.goi, d.L, d.tai);
          R.mauKhop = d.tai.length ? NL.timMau(S.nl.goi, d.L, d.tai, S.nl.mau) : null;
        } catch (e) { d.loi.push(e.message); }
      }
      if (!R) {
        $('nlVe').innerHTML = '<div class="rong">' + A.ic('warn') + esc(d.loi.join(' · ') || 'Nhập nhịp L') + '</div>';
        $('nlKq').innerHTML = '';
        hinh = null; veMau(); return;
      }
      datKhoHinh();
      $('nlVe').innerHTML = veBieuDo(R, S.nl.goi, d.L, d.tai) +
        '<div class="goi" style="margin-top:4px">Q dương vẽ phía trên trục · M vẽ về phía thớ chịu kéo (M dương — thớ dưới căng — vẽ phía dưới).</div>';
      ganTroChuot(R);
      veKetQua(R, d);
      veMau();
      if (S.trang === 'noiluc') A.bao(R.mauKhop ? 'Sơ đồ: ' + NL.GOI[S.nl.goi].ten + ' — ' + R.mauKhop.ten + ' (có công thức tra bảng).' : 'Sơ đồ tự nhập: ' + d.tai.length + ' tải, tính theo phương pháp lực (EI không đổi).');
    }

    function chieuR(v) { return Math.abs(v) < 1e-9 ? '' : v > 0 ? ' ↑' : ' ↓'; }
    function thoM(v) { return Math.abs(v) < 1e-9 ? '' : v < 0 ? ' <small>thớ trên căng</small>' : ' <small>thớ dưới căng</small>'; }
    function veKetQua(r, d) {
      var G = NL.GOI[S.nl.goi], o = [];
      if (G.trai !== 'tudo') o.push(['Phản lực R<sub>A</sub>', fm2(r.RA) + ' kN' + chieuR(r.RA)]);
      if (G.trai === 'ngam') o.push(['Mômen ngàm M<sub>A</sub>', fm2(r.MA) + ' kN·m' + thoM(r.MA)]);
      if (G.phai !== 'tudo') o.push(['Phản lực R<sub>B</sub>', fm2(r.RB) + ' kN' + chieuR(r.RB)]);
      if (G.phai === 'ngam') o.push(['Mômen ngàm M<sub>B</sub>', fm2(r.MB) + ' kN·m' + thoM(r.MB)]);
      o.push(['M dương lớn nhất', r.Mmax ? fm2(r.Mmax.v) + ' kN·m <small>tại x = ' + so3(r.Mmax.x) + ' m</small>' : '—']);
      o.push(['M âm lớn nhất', r.Mmin ? fm2(r.Mmin.v) + ' kN·m <small>tại x = ' + so3(r.Mmin.x) + ' m</small>' : '—']);
      o.push(['|Q| lớn nhất', fm2(Math.abs(r.Qmax.v)) + ' kN <small>tại x = ' + so3(r.Qmax.x) + ' m</small>']);
      var h = '<div class="nl-kq">' + o.map(function (x) { return '<div class="kqo"><span>' + x[0] + '</span><b class="num">' + x[1] + '</b></div>'; }).join('') + '</div>';
      if (r.mauKhop) {
        var p = NL.thamSo(d.L, d.tai), m = r.mauKhop;
        h += '<div class="ct-bang"><h4>Công thức tra bảng · ' + esc(NL.GOI[m.goi].ten) + ' — ' + esc(m.ten) + '</h4>' +
          '<div class="goi" style="margin:0 0 6px">l = ' + so3(p.L) + ' m' + (p.a ? ' · a = ' + so3(p.a) + ' m · b = ' + so3(p.b) + ' m' : '') + '</div>' +
          m.ct.map(function (c) { return '<div class="ctd"><span class="l">' + c[0] + '</span><span>= ' + c[1] + '</span><span class="v num">' + fm(c[2](p)) + ' ' + c[3] + '</span></div>'; }).join('') + '</div>';
      } else if (d.tai.length) {
        h += '<div class="ct-bang"><h4>Sơ đồ tự nhập</h4><div class="goi" style="margin:0">Không trùng sơ đồ nào trong bảng tra — kết quả tính trực tiếp bằng phương pháp lực (EI không đổi), cộng tác dụng ' + d.tai.length + ' tải.</div></div>';
      }
      h += '<div class="tra-x"><div class="o"><label for="nlX">Tra tại x (m)</label><input id="nlX" inputmode="decimal" value="' + esc(S.nl.x || '') + '"></div><div class="kq" id="nlXkq"></div></div>';
      h += '<div class="hang-nut"><button class="btn pri" id="nlChep">' + A.ic('chep') + 'Sao chép kết quả</button><button class="btn nhe" style="margin-left:auto" onclick="window.print()">' + A.ic('in') + 'In</button></div>';
      $('nlKq').innerHTML = h;
      var ox = $('nlX');
      A.noi('nlX', S.nl, 'x', traX);
      ox.value = S.nl.x || '';
      traX();
      $('nlChep').onclick = function () { A.chep(vanBan(r, d), 'kết quả nội lực'); };
    }
    function traX() {
      var x = so(S.nl.x), el = $('nlXkq'); if (!el || !R) return;
      if (x == null) { el.innerHTML = '<small>Nhập vị trí x từ đầu trái A</small>'; return; }
      if (x < 0 || x > R.L) { el.innerHTML = '<small style="color:var(--red)">x phải trong 0 … ' + so3(R.L) + ' m</small>'; return; }
      var q1 = R.Q(x, false), q2 = R.Q(x, true), m = R.M(x, true), m1 = R.M(x, false);
      el.innerHTML = 'Q = <b>' + (Math.abs(q1 - q2) > 1e-9 && x > 0 && x < R.L ? fm(q1) + ' / ' + fm(q2) : fm(x === 0 ? q2 : x === R.L ? q1 : q2)) + '</b> kN · M = <b>' +
        (Math.abs(m - m1) > 1e-9 && x > 0 && x < R.L ? fm(m1) + ' / ' + fm(m) : fm(x === R.L ? m1 : m)) + '</b> kN·m' +
        ((Math.abs(q1 - q2) > 1e-9 || Math.abs(m - m1) > 1e-9) && x > 0 && x < R.L ? ' <small>(trái / phải)</small>' : '');
    }
    function vanBan(r, d) {
      var G = NL.GOI[S.nl.goi], s = 'Dầm ' + G.ten + ', L = ' + so3(d.L) + ' m';
      d.tai.forEach(function (t) {
        s += '\n  ' + (t.loai === 'P' ? 'P = ' + fm(t.P) + ' kN tại a = ' + so3(t.a) + ' m' : t.loai === 'M' ? 'M = ' + fm(t.M) + ' kN·m tại a = ' + so3(t.a) + ' m' : 'q = ' + fm(t.q1) + ' → ' + fm(t.q2) + ' kN/m trên [' + so3(t.x1) + '; ' + so3(t.x2) + '] m');
      });
      if (G.trai !== 'tudo') s += '\nR_A = ' + fm(r.RA) + ' kN';
      if (G.trai === 'ngam') s += '\nM_A = ' + fm(r.MA) + ' kN·m';
      if (G.phai !== 'tudo') s += '\nR_B = ' + fm(r.RB) + ' kN';
      if (G.phai === 'ngam') s += '\nM_B = ' + fm(r.MB) + ' kN·m';
      if (r.Mmax) s += '\nM max (+) = ' + fm(r.Mmax.v) + ' kN·m tại x = ' + so3(r.Mmax.x) + ' m';
      if (r.Mmin) s += '\nM min (−) = ' + fm(r.Mmin.v) + ' kN·m tại x = ' + so3(r.Mmin.x) + ' m';
      s += '\n|Q| max = ' + fm(Math.abs(r.Qmax.v)) + ' kN tại x = ' + so3(r.Qmax.x) + ' m';
      return s;
    }

    function napMau(id) {
      var m = NL.MAU.filter(function (x) { return x.id === id; })[0]; if (!m) return;
      var L = so(S.nl.L); if (!(L > 0)) L = 6;
      S.nl.goi = m.goi; S.nl.L = so3(L); S.nl.mau = m.id;
      S.nl.tai = m.tai(L).map(function (t) {
        var o = { loai: t.loai };
        Object.keys(t).forEach(function (k) { if (k !== 'loai') o[k] = so3(t[k]); });
        if (t.loai === 'q') o.deu = Math.abs(t.q1 - t.q2) < 1e-12;
        return o;
      });
      $('nlL').value = S.nl.L; A.danhDau($('nlL'));
      A.luu(); veGoiChon(); veTai(); tinh();
    }

    // ---------- sự kiện
    veLoc(); veGoiChon(); veTai();
    $('nlLoc').onclick = function (e) { var c = e.target.closest('.chip'); if (!c) return; S.nl.loc = c.dataset.l; A.luu(); veLoc(); veMau(); };
    $('nlMau').onclick = function (e) {
      var b = e.target.closest('.mtile'); if (!b) return;
      napMau(b.dataset.m);
      // điện thoại: biểu đồ nằm xa bên dưới → tự cuộn tới để thấy ngay kết quả
      if (window.innerWidth < 860) {
        var the = $('nlVe').closest('.the');
        setTimeout(function () { try { the.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { the.scrollIntoView(true); } }, 60);
        A.toast('Đã nạp: ' + (b.title || ''));
      }
    };
    $('nlGoi').onclick = function (e) { var b = e.target.closest('.goi-btn'); if (!b) return; S.nl.goi = b.dataset.g; A.luu(); veGoiChon(); tinh(); };
    var Lcu = so(S.nl.L);
    A.noi('nlL', S.nl, 'L', function () {
      var Lm = so(S.nl.L);
      if (Lcu > 0 && Lm > 0) {         // vị trí đang bằng L (hoặc L/2) thì đi theo L mới
        var doi = false;
        S.nl.tai.forEach(function (t) {
          ['a', 'x1', 'x2'].forEach(function (k) {
            var v = so(t[k]); if (v == null) return;
            if (Math.abs(v - Lcu) < 1e-9 && v > 0) { t[k] = so3(Lm); doi = true; }
            else if (Math.abs(v - Lcu / 2) < 1e-9 && k === 'a') { t[k] = so3(Lm / 2); doi = true; }
          });
        });
        if (doi) veTai();
      }
      if (Lm > 0) Lcu = Lm;
      tinh();
    });
    $('nlTai').addEventListener('input', function (e) {
      var inp = e.target.closest('input[data-k]'); if (!inp) return;
      if (inp.value.indexOf(',') >= 0) { var p = inp.selectionStart; inp.value = inp.value.replace(/,/g, '.'); try { inp.setSelectionRange(p, p); } catch (er) { } }
      var i = +inp.closest('.tai-dong').dataset.i, t = S.nl.tai[i], k = inp.dataset.k;
      if (k === 'q1' && laDeu(t)) t.q2 = inp.value;                 // tải đều: q cuối = q đầu
      t[k] = inp.value; A.danhDau(inp); A.luu(); tinh();
    });
    $('nlTai').addEventListener('focusin', function (e) { var i = e.target.closest('input'); if (i) setTimeout(function () { try { i.select(); } catch (er) { } }, 0); });
    $('nlTai').addEventListener('change', function (e) {
      var c = e.target.closest('[data-deu]'); if (!c) return;
      var t = S.nl.tai[+c.dataset.deu]; t.deu = c.checked;
      if (c.checked) t.q2 = t.q1;
      A.luu(); veTai(); tinh();
    });
    $('nlTai').addEventListener('click', function (e) {
      var b = e.target.closest('[data-xoa]'); if (!b) return;
      S.nl.tai.splice(+b.dataset.xoa, 1); A.luu(); veTai(); tinh();
    });
    $('nlThem').onclick = function (e) {
      var b = e.target.closest('[data-them]'); if (!b) return;
      var L = so(S.nl.L) > 0 ? so(S.nl.L) : 6, k = b.dataset.them;
      S.nl.tai.push(k === 'P' ? { loai: 'P', P: '50', a: so3(L / 2) } : k === 'M' ? { loai: 'M', M: '40', a: so3(L / 2) } : { loai: 'q', q1: '20', q2: '20', x1: '0', x2: so3(L), deu: true });
      A.luu(); veTai(); tinh();
      var cuoi = $('nlTai').lastElementChild; if (cuoi && cuoi.querySelector) { var ip = cuoi.querySelector('input'); if (ip) ip.focus(); }
    };
    $('nlL').value = S.nl.L;
    var hepCu = null, hXoay;
    window.addEventListener('resize', function () {
      clearTimeout(hXoay);
      hXoay = setTimeout(function () { var w = $('nlVe').clientWidth; if (!w) return; var h = w < 560; if (h !== hepCu) { hepCu = h; tinh(); } }, 150);
    });
    tinh();
    return { ve: tinh };
  };
})();
