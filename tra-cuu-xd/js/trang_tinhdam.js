/* PVA Tra cứu Xây dựng — trang "Tính thép dầm" (uốn + cắt, TCVN 5574:2018). Lõi ở js/dam_bt.js (window.DAMBT, chép PM5 RCBc-V). */
(function () {
  'use strict';
  window.dungTinhDam = function (A) {
    var D = window.DAMBT, S = A.S, esc = A.esc, T = S.td, kq = null;
    var $ = function (id) { return document.getElementById(id); };
    function f(x, n) { return x == null || !isFinite(x) ? '—' : String(+(+x).toFixed(n)); }
    function vn(x) { return String(x).replace('.', ','); }
    function thepChu(o) {
      var p = [];
      [['n1', 'p1'], ['n2', 'p2'], ['n3', 'p3'], ['n4', 'p4']].forEach(function (k, i) {
        var n = Math.floor(parseFloat(o[k[0]]) || 0); if (n > 0) p.push((i === 2 && p.length ? '/ ' : '') + n + 'Ø' + o[k[1]]);
      });
      return p.length ? p.join(' + ').replace('+ /', '/') : '—';
    }
    function daiChu(o) { return 'Ø' + o.pd + 'a' + o.sd + (+o.nh > 2 ? ' (' + o.nh + ' nhánh)' : ''); }

    // ---------- hình mặt cắt (tỉ lệ thật; cánh chữ T vẽ tối đa 2,6b)
    function hinh() {
      var r = kq, b = r.b, h = r.h, laT = T.tiet === 't', bf = laT ? Math.max(b, +T.bf || b) : b, hf = laT ? Math.min(+T.hf || 0, h * 0.6) : 0;
      var bfV = laT ? Math.min(bf, b * 2.6) : b, W = 260, H = 230, k = Math.min((W - 70) / bfV, (H - 50) / h);
      var cx = W / 2 + 6, y0 = 16, x0 = cx - b * k / 2, s = '';
      var duong = r.duong, sTen = '#0C3C73';
      // bê tông
      if (laT) {
        var fx = cx - bfV * k / 2;
        s += '<path d="M' + fx + ' ' + y0 + 'h' + bfV * k + 'v' + hf * k + 'H' + (x0 + b * k) + 'V' + (y0 + h * k) + 'H' + x0 + 'V' + (y0 + hf * k) + 'H' + fx + 'Z" fill="#EAF3FF" stroke="#16243A" stroke-width="1.4"/>';
        if (bfV < bf) s += '<text x="' + (fx - 3) + '" y="' + (y0 + hf * k / 2 + 4) + '" font-size="12" text-anchor="end" fill="#7A8BA3">≈</text><text x="' + (fx + bfV * k + 3) + '" y="' + (y0 + hf * k / 2 + 4) + '" font-size="12" fill="#7A8BA3">≈</text>';
      } else s += '<rect x="' + x0 + '" y="' + y0 + '" width="' + b * k + '" height="' + h * k + '" fill="#EAF3FF" stroke="#16243A" stroke-width="1.4"/>';
      // vùng nén (gạch nhạt) — ξ·h0 phía nén
      var xN = Math.min(r.xi * r.h0, h) * k;
      if (!r.canhBao && r.M > 0) {
        var yN = duong ? y0 : y0 + h * k - xN;
        if (laT && duong && r.caseT === 'canh') s += '<rect x="' + (cx - bfV * k / 2) + '" y="' + yN + '" width="' + bfV * k + '" height="' + Math.min(xN, hf * k) + '" fill="#FFB86B" opacity=".35"/>';
        else s += '<rect x="' + x0 + '" y="' + yN + '" width="' + b * k + '" height="' + xN + '" fill="#FFB86B" opacity=".35"/>';
      }
      // đai
      var c = +T.c || 25, pd = +T.pd || 8, od = Math.max(c - pd / 2, 4) * k;
      s += '<rect x="' + (x0 + od) + '" y="' + (y0 + od) + '" width="' + (b * k - 2 * od) + '" height="' + (h * k - 2 * od) + '" rx="' + (3 * k + 2) + '" fill="none" stroke="#1767D8" stroke-width="' + Math.max(1.2, pd * k * 0.8) + '"/>';
      // thép chịu kéo
      function lop(n1, p1, n2, p2, a) {
        var ds = [], i; n1 = Math.max(0, Math.floor(+n1 || 0)); n2 = Math.max(0, Math.floor(+n2 || 0));
        for (i = 0; i < n1; i++) ds.push(+p1);
        var giua = Math.floor(ds.length / 2);
        for (i = 0; i < n2; i++) ds.splice(giua, 0, +p2);
        if (!ds.length) return '';
        var xa = x0 + (c + ds[0] / 2) * k, xb = x0 + b * k - (c + ds[ds.length - 1] / 2) * k, y = duong ? y0 + (h - a) * k : y0 + a * k, t = '';
        ds.forEach(function (p, j) {
          var x = ds.length === 1 ? cx : xa + (xb - xa) * j / (ds.length - 1);
          t += '<circle cx="' + x + '" cy="' + y + '" r="' + Math.max(2.2, p * k / 2) + '" fill="' + (p === +p1 ? '#D33F49' : '#E07A10') + '" stroke="#16243A" stroke-width=".8"/>';
        });
        return t;
      }
      var a1 = c + r.ph1 / 2, a2 = c + r.ph1 + (+T.gap || 25) + r.ph2 / 2;
      s += lop(T.n1, T.p1, T.n2, T.p2, a1) + lop(T.n3, T.p3, T.n4, T.p4, a2);
      // thép phía nén (ô "Thép chịu nén"; bỏ trống thì vẽ 2 thanh cấu tạo)
      var nN = Math.max(0, Math.floor(+T.nc || 0)), pN = +T.pc || 14, coN = nN > 0;
      if (!coN) { nN = 2; pN = 12; }
      for (var j = 0; j < nN; j++) {
        var xa2 = x0 + (c + pN / 2) * k, xb2 = x0 + b * k - (c + pN / 2) * k, x = nN === 1 ? cx : xa2 + (xb2 - xa2) * j / (nN - 1), y = duong ? y0 + (c + pN / 2) * k : y0 + (h - c - pN / 2) * k;
        s += '<circle cx="' + x + '" cy="' + y + '" r="' + Math.max(1.8, pN * k / 2) + '" fill="' + (coN ? '#1767D8' : '#fff') + '" stroke="' + (coN ? '#16243A' : '#7A8BA3') + '" stroke-width="' + (coN ? .8 : 1) + '"/>';
      }
      // kích thước
      var yd = y0 + h * k + 16;
      s += '<g stroke="#7A8BA3" stroke-width="1"><line x1="' + x0 + '" y1="' + yd + '" x2="' + (x0 + b * k) + '" y2="' + yd + '"/><line x1="' + (x0 - 3) + '" y1="' + (yd + 3) + '" x2="' + (x0 + 3) + '" y2="' + (yd - 3) + '"/><line x1="' + (x0 + b * k - 3) + '" y1="' + (yd + 3) + '" x2="' + (x0 + b * k + 3) + '" y2="' + (yd - 3) + '"/></g>';
      s += '<text x="' + cx + '" y="' + (yd + 14) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + sTen + '">b = ' + f(b, 0) + '</text>';
      var xd = Math.min(cx - (laT ? bfV : b) * k / 2, x0) - 12;
      s += '<g stroke="#7A8BA3" stroke-width="1"><line x1="' + xd + '" y1="' + y0 + '" x2="' + xd + '" y2="' + (y0 + h * k) + '"/><line x1="' + (xd - 3) + '" y1="' + (y0 + 3) + '" x2="' + (xd + 3) + '" y2="' + (y0 - 3) + '"/><line x1="' + (xd - 3) + '" y1="' + (y0 + h * k + 3) + '" x2="' + (xd + 3) + '" y2="' + (y0 + h * k - 3) + '"/></g>';
      s += '<text x="' + (xd - 5) + '" y="' + (y0 + h * k / 2) + '" font-size="12" font-weight="700" text-anchor="middle" fill="' + sTen + '" transform="rotate(-90 ' + (xd - 5) + ' ' + (y0 + h * k / 2) + ')">h = ' + f(h, 0) + '</text>';
      if (laT) s += '<text x="' + cx + '" y="' + (y0 - 4) + '" font-size="11.5" font-weight="700" text-anchor="middle" fill="' + sTen + '">b<tspan font-size="9" dy="2">f</tspan><tspan dy="-2"> = ' + f(bf, 0) + ' · h</tspan><tspan font-size="9" dy="2">f</tspan><tspan dy="-2"> = ' + f(+T.hf, 0) + '</tspan></text>';
      s += '<text x="' + (W - 4) + '" y="' + (duong ? y0 + h * k - 4 : y0 + 12) + '" font-size="11" text-anchor="end" fill="#D33F49" font-weight="700">' + (duong ? 'kéo ↓' : 'kéo ↑') + '</text>';
      return '<svg viewBox="0 ' + (laT ? -2 : 4) + ' ' + W + ' ' + (H + 6) + '" width="100%">' + s + '</svg>';
    }

    function o(nhan, gt, phu, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><span>' + nhan + '</span><b>' + gt + '</b>' + (phu ? '<small>' + phu + '</small>' : '') + '</div>'; }
    function veKq() {
      var r = kq;
      var tCase = T.tiet !== 't' ? '' : '<div class="td-tc ' + (r.caseT === 'canh' ? 'xanh' : r.caseT === 'suon' ? 'lam' : 'do') + '">' +
        (r.caseT === 'canh' ? 'M ≤ M<sub>f</sub> = ' + f(r.mf, 2) + ' kN·m → trục trung hoà qua cánh, tính như chữ nhật b<sub>f</sub> × h₀'
          : r.caseT === 'suon' ? 'M &gt; M<sub>f</sub> = ' + f(r.mf, 2) + ' kN·m → trục trung hoà qua sườn, tính theo công thức chữ T'
            : 'M⁻: cánh nằm vùng kéo, không có tác dụng chữ T → tính như chữ nhật b × h₀') + '</div>';
      var uon = '<h4 class="tieu">Cốt thép dọc chịu uốn</h4>' + tCase + '<div class="ts-tom td-tom">' +
        o('h₀ = h − a', f(r.h0, 0) + ' mm', 'a = ' + f(r.aEq, 1) + ' mm') +
        o('α<sub>m</sub> / α<sub>R</sub>', f(r.am, 4) + ' / ' + f(r.aR, 3), r.canhBao ? '<i class="do">αm &gt; αR</i>' : 'ζ = ' + f(r.zeta, 4)) +
        o('ξ / ξ<sub>R</sub>', f(r.xi, 4) + ' / ' + f(r.xR, 3), 'R<sub>b</sub> ' + vn(r.rb) + ' · R<sub>s</sub> ' + r.rs + ' MPa') +
        (r.canhBao ? '' : o('A<sub>s</sub> yêu cầu', f(r.asReq, 1) + ' mm²', f(r.asReq / 100, 2) + ' cm² · min ' + f(r.asMin, 0), 'nhan') +
        o('A<sub>s</sub> bố trí', f(r.asBt, 1) + ' mm²', thepChu(T))) +
        o('μ = A<sub>s</sub>/(b·h₀)', f(r.mu, 2) + ' %', 'μ<sub>min</sub> = 0,1 %') + '</div>';
      if (r.canhBao) {
        uon += '<div class="ts-ket lam">' + A.ic('warn') + 'αm = ' + f(r.am, 4) + ' &gt; αR = ' + f(r.aR, 3) + ' → tính CỐT KÉP (x = ξ<sub>R</sub>·h₀, thép chịu nén R<sub>sc</sub> = ' + r.rsc + ' MPa)</div>';
        if (r.asP == null) uon += '<div class="ts-ket err">' + A.ic('err') + 'Không tính được cốt kép (' + r.kepLoi + ') — tăng tiết diện</div>';
        else {
          var thieuN = r.asNen < r.asP, thieuK = r.asBt < r.asK;
          uon += '<div class="ts-tom td-tom td-kep">' +
            o('A<sub>s</sub>\' chịu nén yêu cầu', f(r.asP, 1) + ' mm²', 'a\' = ' + f(r.aP, 1) + ' mm · ' + vn(f(r.asP / 100, 2)) + ' cm²', 'nhan') +
            o('A<sub>s</sub>\' bố trí', f(r.asNen, 1) + ' mm²', (+T.nc > 0 ? T.nc + 'Ø' + T.pc : 'chưa nhập') + (thieuN ? ' · <i class="do">thiếu</i>' : ' ✓')) +
            o('A<sub>s</sub> chịu kéo yêu cầu', f(r.asK, 1) + ' mm²', vn(f(r.asK / 100, 2)) + ' cm²', 'nhan') +
            o('A<sub>s</sub> bố trí', f(r.asBt, 1) + ' mm²', thepChu(T) + (thieuK ? ' · <i class="do">thiếu</i>' : ' ✓')) + '</div>';
          uon += '<div class="ts-ket ' + (r.okKep ? 'ok' : 'err') + '">' + A.ic(r.okKep ? 'ok' : 'err') + (r.okKep ? 'UỐN ĐẠT (cốt kép) — As ' + f(r.asBt, 0) + ' ≥ ' + f(r.asK, 0) + ' · As\' ' + f(r.asNen, 0) + ' ≥ ' + f(r.asP, 0) + ' mm²'
            : 'UỐN CHƯA ĐẠT — ' + [thieuK ? 'thiếu As ' + f(r.asK - r.asBt, 0) + ' mm²' : '', thieuN ? 'thiếu As\' ' + f(r.asP - r.asNen, 0) + ' mm²' : ''].filter(Boolean).join(', ')) + '</div>';
          if (r.asP > 0.5 * r.asK) uon += '<div class="ghi canh">As\' lớn (&gt; 50% As): nên cân nhắc tăng chiều cao dầm hoặc cấp bê tông thay vì dùng nhiều thép chịu nén.</div>';
          uon += '<div class="td-goi"><span>Gợi ý thép chịu nén (bấm để dùng):</span>' + r.goiYNen.map(function (g) {
            var dang = +T.nc === g[0] && +T.pc === g[1];
            return '<button class="chip' + (dang ? ' on' : '') + '" data-gn="' + g[0] + ',' + g[1] + '">' + g[0] + 'Ø' + g[1] + ' <small>' + f(g[2], 0) + '</small></button>';
          }).join('') + '</div>';
          uon += '<div class="td-goi"><span>Gợi ý thép chịu kéo (bấm để dùng cho lớp 1):</span>' + r.goiY.map(function (g) {
            var dang = +T.n1 === g[0] && +T.p1 === g[1] && !(+T.n2) && !(+T.n3) && !(+T.n4);
            return '<button class="chip' + (dang ? ' on' : '') + '" data-gy="' + g[0] + ',' + g[1] + '">' + g[0] + 'Ø' + g[1] + ' <small>' + f(g[2], 0) + '</small></button>';
          }).join('') + '</div>';
        }
      } else uon += '<div class="ts-ket ' + (r.okUon ? 'ok' : 'err') + '">' + A.ic(r.okUon ? 'ok' : 'err') + (r.okUon ? 'UỐN ĐẠT — As bố trí ' + f(r.asBt, 0) + ' ≥ ' + f(r.asReq, 0) + ' mm²' : 'UỐN CHƯA ĐẠT — thiếu ' + f(r.asReq - r.asBt, 0) + ' mm², chọn gợi ý bên dưới') + '</div>';
      if (r.hoL1 != null && r.hoL1 < r.hoMin) uon += '<div class="ghi canh">Lớp 1: khoảng hở giữa các thanh ' + f(r.hoL1, 0) + ' mm &lt; ' + f(r.hoMin, 0) + ' mm — nên chuyển bớt thanh lên lớp 2.</div>';
      if (!r.canhBao && r.M > 0) {
        uon += '<div class="td-goi"><span>Gợi ý (bấm để dùng cho lớp 1):</span>' + r.goiY.map(function (g) {
          var dang = +T.n1 === g[0] && +T.p1 === g[1] && !(+T.n2) && !(+T.n3) && !(+T.n4);
          return '<button class="chip' + (dang ? ' on' : '') + '" data-gy="' + g[0] + ',' + g[1] + '">' + g[0] + 'Ø' + g[1] + ' <small>' + f(g[2], 0) + '</small></button>';
        }).join('') + '</div>';
        uon += '<div class="hang-nut"><button class="btn" id="tdSangDam">' + A.ic('dam') + 'Chọn tổ hợp thép cho As = ' + vn(f(r.asReq / 100, 2)) + ' cm²</button></div>';
      }
      var catCls = r.cat === 'khong' ? 'err' : r.cat === 'cautao' ? 'lam' : 'ok';
      var cat = '<h4 class="tieu">Cốt đai chịu cắt <small>8.1.3.3 · φ<sub>b2</sub> = 1,5 · φ<sub>sw</sub> = 0,75</small></h4><div class="ts-tom td-tom">' +
        o('q<sub>sw</sub> = R<sub>sw</sub>·A<sub>sw</sub>/s', f(r.qsw, 1) + ' N/mm', 'A<sub>sw</sub> = ' + f(r.asw, 1) + ' mm² · R<sub>sw</sub> ' + r.rsw) +
        o('c (0,5h₀ … 2h₀)', r.c == null ? '—' : f(r.c, 0) + ' mm', r.c0 == null ? '' : 'c₀ = ' + f(r.c0, 0) + ' mm') +
        o('Q<sub>b</sub> bê tông', f(r.Qb, 1) + ' kN', 'φ<sub>b2</sub>R<sub>bt</sub>bh₀²/c') +
        o('Q<sub>sw</sub> cốt đai', f(r.Vs, 1) + ' kN', 'φ<sub>sw</sub>·q<sub>sw</sub>·c') +
        o('Q khả năng = Q<sub>b</sub> + Q<sub>sw</sub>', f(r.Qcap, 1) + ' kN', 'Q tác dụng = ' + f(r.Q, 1) + ' kN', 'nhan') +
        o('Q<sub>b,min</sub> = 0,5R<sub>bt</sub>bh₀', f(r.Qbmin, 1) + ' kN', 'Q &lt; Q<sub>b,min</sub>: đai cấu tạo') +
        o('0,3R<sub>b</sub>bh₀ (nén chính)', f(r.Qusc, 1) + ' kN', r.nenChinh ? 'Q &lt; 0,3R<sub>b</sub>bh₀ ✓' : '<i class="do">Q ≥ 0,3R<sub>b</sub>bh₀</i>') + '</div>';
      cat += '<div class="ts-ket ' + catCls + '">' + A.ic(r.cat === 'khong' ? 'err' : 'ok') + (r.cat === 'khong' ? 'CẮT CHƯA ĐẠT — Q = ' + f(r.Q, 1) + ' &gt; ' + f(r.Qcap, 1) + ' kN: giảm bước đai, tăng Ø hoặc số nhánh' : r.cat === 'cautao' ? 'CẮT: Q &lt; Q<sub>b,min</sub> — đặt đai theo cấu tạo' : 'CẮT ĐẠT — Q = ' + f(r.Q, 1) + ' ≤ ' + f(r.Qcap, 1) + ' kN') + '</div>';
      if (!r.nenChinh) cat += '<div class="ts-ket err">' + A.ic('err') + 'Không đảm bảo ứng suất nén chính: Q ≥ 0,3R<sub>b</sub>bh₀ — tăng tiết diện hoặc cấp bê tông</div>';
      $('tdKq').innerHTML = uon + cat + '<div class="goi">Bấm vào khung kết quả để sao chép tóm tắt. Cùng công thức phần mềm RCBc-V (PM5).</div>';
      $('tdNhanh').innerHTML = '<span>A<sub>s</sub> yêu cầu</span>' + (r.canhBao ? '<b class="do">αm &gt; αR</b><small>không tính được cốt kép</small>'
        : '<b>' + f(r.asReq, 1) + ' mm²</b><small>' + vn(f(r.asReq / 100, 2)) + ' cm² · h₀ = ' + f(r.h0, 0) + ' · αm = ' + f(r.am, 3) + '</small>');
      if (r.canhBao && r.asP != null) $('tdNhanh').innerHTML = '<span>Cốt kép · A<sub>s</sub> / A<sub>s</sub>\'</span><b>' + f(r.asK, 0) + ' / ' + f(r.asP, 0) + ' mm²</b><small>αm = ' + f(r.am, 3) + ' &gt; αR = ' + f(r.aR, 3) + '</small>';
      $('tdNhanh').className = 'td-nhanh ' + (r.okThep ? 'ok' : r.canhBao && r.asP == null ? 'err' : 'thieu');
      $('tdHinh').innerHTML = hinh();
      $('tdTCanh').hidden = T.tiet !== 't';
      [].forEach.call($('tdTiet').children, function (c) { c.classList.toggle('on', c.dataset.tiet === (T.tiet || 'cn')); });
      [].forEach.call($('tdMom').children, function (c) { c.classList.toggle('on', c.dataset.mom === (T.mom || '+')); });
      $('tdAsL').innerHTML = 'Kéo — lớp 1: <b>' + f(r.aL1, 1) + '</b> · lớp 2: <b>' + f(r.aL2, 1) + '</b> · tổng: <b>' + f(r.asBt, 1) + '</b> mm² · Nén: <b>' + f(r.asNen, 1) + '</b> mm²';
    }

    function tomTatChu() {
      var r = kq;
      return T.ten + ' (' + f(r.b, 0) + 'x' + f(r.h, 0) + (T.tiet === 't' ? ', chữ T bf = ' + T.bf + ', hf = ' + T.hf : '') + ', ' + T.be + ', ' + T.thep + '): M = ' + f(r.M, 2) + ' kN.m; h0 = ' + f(r.h0, 0) + ' mm; am = ' + f(r.am, 4) + '; ' + (r.canhBao ? 'cốt kép: As yc = ' + f(r.asK, 1) + ' mm2, As\' yc = ' + f(r.asP, 1) + ' mm2 (bố trí nén ' + (+T.nc > 0 ? T.nc + 'Ø' + T.pc : '—') + ' = ' + f(r.asNen, 1) + ' mm2)' : 'As yc = ' + f(r.asReq, 1) + ' mm2') +
        '; bố trí kéo ' + thepChu(T) + ' = ' + f(r.asBt, 1) + ' mm2 (' + (r.okThep ? 'đạt' : 'chưa đạt') + '). Q = ' + f(r.Q, 1) + ' kN; đai ' + daiChu(T) + ' ' + T.dai + ': Qb + Qsw = ' + f(r.Qcap, 1) + ' kN (' + (r.cat === 'khong' ? 'chưa đạt' : r.cat === 'cautao' ? 'cấu tạo' : 'đạt') + ').';
    }

    // ---------- bảng nhiều dầm
    var KHOA = ['ten', 'be', 'thep', 'dai', 'tiet', 'mom', 'b', 'h', 'c', 'gap', 'bf', 'hf', 'M', 'Q', 'n1', 'p1', 'n2', 'p2', 'n3', 'p3', 'n4', 'p4', 'nc', 'pc', 'pd', 'sd', 'nh'];
    function banSao() { var x = {}; KHOA.forEach(function (k) { x[k] = T[k]; }); return x; }
    function veBang() {
      var b = T.bang || [];
      $('tdSoD').textContent = b.length ? b.length + ' dầm' : '';
      if (!b.length) { $('tdBang').innerHTML = '<div class="trong">Chưa có dầm nào. Nhập số liệu rồi bấm <b>Thêm vào bảng</b> — mỗi tên dầm một dòng, trùng tên thì ghi đè.</div>'; $('tdChepBang').disabled = true; return; }
      $('tdChepBang').disabled = false;
      $('tdBang').innerHTML = '<div class="khung-bang" style="max-height:none"><table class="bang td-bang"><thead><tr><th>Dầm</th><th>b × h</th><th>M</th><th>As yc</th><th>Thép dọc</th><th>Q</th><th>Đai</th><th>KQ</th><th></th></tr></thead><tbody>' +
        b.map(function (x, i) {
          var r = D.tinh(x);
          return '<tr data-i="' + i + '"' + (x.ten === T.ten ? ' class="sel"' : '') + '><td class="ten">' + esc(x.ten) + '</td><td>' + f(r.b, 0) + '×' + f(r.h, 0) + (x.tiet === 't' ? ' T' : '') + '</td><td>' + f(r.M, 1) + (x.mom === '-' ? '⁻' : '') + '</td>' +
            '<td>' + (r.canhBao ? (r.asP == null ? 'αm&gt;αR' : f(r.asK, 0) + ' / ' + f(r.asP, 0) + '′') : f(r.asReq, 0)) + '</td><td>' + esc(thepChu(x)) + '</td><td>' + f(r.Q, 1) + '</td><td>' + esc(daiChu(x)) + '</td>' +
            '<td>' + (r.ok ? '<span class="tt ok">' + A.ic('ok') + '</span>' : '<span class="tt err">' + A.ic('err') + '</span>') + '</td>' +
            '<td><button class="btn nhe xoa-o" data-x="' + i + '" title="Xoá dầm này">' + A.ic('err') + '</button></td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    function tinh() {
      kq = D.tinh(T);
      veKq(); veBang();
      A.bao(T.ten + ': ' + (kq.canhBao ? (kq.asP == null ? 'αm > αR — tăng tiết diện' : 'cốt kép As = ' + f(kq.asK, 0) + ', As\' = ' + f(kq.asP, 0) + ' mm²') + ' · uốn ' + (kq.okThep ? 'đạt' : 'chưa đạt') : 'As yc = ' + f(kq.asReq, 0) + ' mm² · uốn ' + (kq.okUon ? 'đạt' : 'chưa đạt') + ' · cắt ' + (kq.cat === 'khong' ? 'chưa đạt' : kq.cat === 'cautao' ? 'cấu tạo' : 'đạt')));
    }

    // ---------- dựng ô nhập
    function opt(ds, pre) { return ds.map(function (v) { return '<option value="' + v + '">' + (pre || '') + v + '</option>'; }).join(''); }
    $('tdLop').innerHTML = [1, 2].map(function (l) {
      var a = l * 2 - 1, b = l * 2;
      return '<div class="td-lop"><span class="td-nl">Lớp ' + l + '</span>' +
        '<span class="td-g"><input id="tdN' + a + '" inputmode="numeric" aria-label="Số thanh"><select id="tdP' + a + '" aria-label="Đường kính">' + opt(D.PHI, 'Ø') + '</select></span>' +
        '<span class="td-g td-g2"><em>+</em><input id="tdN' + b + '" inputmode="numeric" aria-label="Số thanh"><select id="tdP' + b + '" aria-label="Đường kính">' + opt(D.PHI, 'Ø') + '</select></span></div>';
    }).join('') + '<div class="td-lop td-nen"><span class="td-nl">Thép chịu nén</span><span class="td-g"><input id="tdNc" inputmode="numeric" aria-label="Số thanh chịu nén"><select id="tdPc" aria-label="Đường kính thép nén">' + opt(D.PHI, 'Ø') + '</select></span><span class="td-ghi">dùng khi cần cốt kép</span></div>';
    $('tdBe').innerHTML = opt(Object.keys(D.CONC)); $('tdThep').innerHTML = opt(Object.keys(D.STEEL)); $('tdDai').innerHTML = opt(Object.keys(D.DAI)); $('tdPd').innerHTML = opt(D.PHI_DAI, 'Ø');
    var O = [['tdB', 'b'], ['tdH', 'h'], ['tdC', 'c'], ['tdBf', 'bf'], ['tdHf', 'hf'], ['tdM', 'M'], ['tdQ', 'Q'], ['tdGap', 'gap'], ['tdN1', 'n1'], ['tdN2', 'n2'], ['tdN3', 'n3'], ['tdN4', 'n4'], ['tdNc', 'nc'], ['tdSd', 'sd'], ['tdNh', 'nh']];
    var SEL = [['tdBe', 'be'], ['tdThep', 'thep'], ['tdDai', 'dai'], ['tdPd', 'pd'], ['tdP1', 'p1'], ['tdP2', 'p2'], ['tdP3', 'p3'], ['tdP4', 'p4'], ['tdPc', 'pc']];
    O.forEach(function (p) { A.noi(p[0], T, p[1], tinh); });
    SEL.forEach(function (p) { var el = $(p[0]); el.value = T[p[1]]; el.onchange = function () { T[p[1]] = el.value; A.luu(); tinh(); }; });
    function dongBo() {
      $('tdTen').value = T.ten || '';
      O.forEach(function (p) { $(p[0]).value = T[p[1]] == null ? '' : T[p[1]]; A.danhDau($(p[0])); });
      SEL.forEach(function (p) { $(p[0]).value = T[p[1]]; });
    }
    $('tdTen').value = T.ten || '';
    $('tdTen').addEventListener('input', function () { T.ten = this.value; A.luu(); tinh(); });
    $('tdTen').addEventListener('focus', function () { var el = this; setTimeout(function () { try { el.select(); } catch (x) { } }, 0); });
    $('tdTiet').onclick = function (e) { var c = e.target.closest('[data-tiet]'); if (!c) return; T.tiet = c.dataset.tiet; A.luu(); tinh(); };
    $('tdMom').onclick = function (e) { var c = e.target.closest('[data-mom]'); if (!c) return; T.mom = c.dataset.mom; A.luu(); tinh(); };
    $('tdKq').addEventListener('click', function (e) {
      var gn = e.target.closest('[data-gn]');
      if (gn) { var w = gn.dataset.gn.split(','); T.nc = w[0]; T.pc = w[1]; dongBo(); A.luu(); tinh(); A.toast('Thép chịu nén = ' + w[0] + 'Ø' + w[1]); return; }
      var g = e.target.closest('[data-gy]');
      if (g) {
        var v = g.dataset.gy.split(','); T.n1 = v[0]; T.p1 = v[1]; T.n2 = '0'; T.n3 = '0'; T.n4 = '0';
        dongBo(); A.luu(); tinh(); A.toast('Lớp 1 = ' + v[0] + 'Ø' + v[1]); return;
      }
      if (e.target.closest('#tdSangDam')) {
        if (A.ganDam) A.ganDam({ as: String(+(kq.asReq / 100).toFixed(2)), B: String(kq.b), H: String(kq.h), c: String(T.c) });
        return;
      }
      if (e.target.closest('button,select,input')) return;
      if (e.target.closest('.ts-tom,.ts-ket')) A.chep(tomTatChu(), 'tóm tắt dầm ' + T.ten);
    });
    $('tdThem').onclick = function () {
      var ten = String(T.ten || '').trim();
      if (!ten) { A.toast('Nhập tên dầm trước (vd. D1)'); $('tdTen').focus(); return; }
      T.bang = T.bang || [];
      var i = -1; T.bang.forEach(function (x, j) { if (x.ten === ten) i = j; });
      if (i >= 0) T.bang[i] = banSao(); else T.bang.push(banSao());
      var m = /^(.*?)(\d+)$/.exec(ten);
      if (i < 0 && m) { T.ten = m[1] + (+m[2] + 1); $('tdTen').value = T.ten; }
      A.luu(); tinh();
      A.toast((i >= 0 ? 'Đã cập nhật ' : 'Đã thêm ') + ten);
    };
    $('tdBang').addEventListener('click', function (e) {
      var x = e.target.closest('.xoa-o');
      if (x) { var d = T.bang[+x.dataset.x]; if (confirm('Xoá dầm ' + d.ten + ' khỏi bảng?')) { T.bang.splice(+x.dataset.x, 1); A.luu(); tinh(); } return; }
      var r = e.target.closest('tr[data-i]'); if (!r) return;
      var o2 = JSON.parse(JSON.stringify(T.bang[+r.dataset.i]));
      Object.keys(o2).forEach(function (k) { T[k] = o2[k]; });
      dongBo(); A.luu(); tinh();
      A.toast('Đã nạp ' + T.ten);
      $('tdTen').closest('.the').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('tdChepBang').onclick = function () {
      var dong = [['Dầm', 'Tiết diện', 'b (mm)', 'h (mm)', 'Bê tông', 'Thép', 'M (kN.m)', 'h0 (mm)', 'alpha_m', 'As yc (mm2)', 'Thép dọc', 'As bt (mm2)', 'As\' yc (mm2)', 'Thép nén', 'mu (%)', 'Q (kN)', 'Đai', 'Qb+Qsw (kN)', 'Uốn', 'Cắt'].join('\t')];
      (T.bang || []).forEach(function (x) {
        var r = D.tinh(x);
        dong.push([x.ten, x.tiet === 't' ? 'Chữ T' : 'Chữ nhật', f(r.b, 0), f(r.h, 0), x.be, x.thep, (x.mom === '-' ? '-' : '') + f(r.M, 2), f(r.h0, 0), f(r.am, 4), r.canhBao ? (r.asK == null ? 'am>aR' : f(r.asK, 1)) : f(r.asReq, 1), thepChu(x), f(r.asBt, 1), r.canhBao && r.asP != null ? f(r.asP, 1) : '', +x.nc > 0 ? x.nc + 'Ø' + x.pc : '', f(r.mu, 2), f(r.Q, 1), daiChu(x), f(r.Qcap, 1), r.okThep ? 'Đạt' : 'Chưa đạt', r.cat === 'khong' ? 'Chưa đạt' : r.cat === 'cautao' ? 'Cấu tạo' : 'Đạt'].join('\t'));
      });
      A.chep(dong.join('\n'), 'bảng ' + T.bang.length + ' dầm (dán vào Excel)');
    };
    tinh();
    return { ve: function () { dongBo(); tinh(); } };
  };
})();
