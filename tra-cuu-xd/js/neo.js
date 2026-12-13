/* PVA Tra cứu Xây dựng — "Neo & nối thép" theo TCVN 5574:2018 mục 10.3.5 (neo), 10.3.6 (nối chồng),
   kèm Bảng 19 (lớp bê tông bảo vệ) và 10.3.2 (khoảng hở tối thiểu). Cốt thép không ứng suất trước.
   L0,an = Rs·As/(Rbond·us) = Rs·d/(4·Rbond)            (255)   Rbond = η1·η2·Rbt        (256)
   Lan   = α·L0,an·As,cal/As,ef ≥ max(0,3·L0,an; 15d; 200)   (257)   α = 1,0 kéo · 0,75 nén
   Llap  = α·L0,an·As,cal/As,ef ≥ max(0,4·α·L0,an; 20d; 250) (259)   α = 1,2 kéo (≤ 50 % thanh nối, thép trơn ≤ 25 %) → 2,0 khi 100 % (nội suy) · 0,9 nén */
(function () {
  'use strict';
  var PHI = [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36, 40];
  function pf(v, d) { var x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : d; }
  function lamTron(x) { return Math.ceil(x / 10 - 1e-9) * 10; }
  function laTron(thep) { return /-T$/.test(thep); }   // CB240-T, CB300-T: thép thanh tròn trơn (TCVN 1651-1)

  function heSoNoi(pt, tron) {
    var a0 = tron ? 25 : 50;
    if (pt <= a0) return 1.2;
    if (pt >= 100) return 2.0;
    return 1.2 + 0.8 * (pt - a0) / (100 - a0);
  }
  /* o: {rbt, rs, thep, d, eta1 (tuỳ chọn), ty (As,cal/As,ef), pt (% thanh nối trong 1 tiết diện)} */
  function tinh(o) {
    var d = pf(o.d, 20), rbt = pf(o.rbt, 1.05), rs = pf(o.rs, 350), tron = laTron(o.thep);
    var e1 = pf(o.eta1, 0) || (tron ? 1.5 : 2.5), e2 = d <= 32 ? 1.0 : 0.9;
    var rbond = e1 * e2 * rbt, L0 = rs * d / (4 * rbond);
    var ty = Math.min(1, Math.max(0.01, pf(o.ty, 1))), pt = Math.min(100, Math.max(0, pf(o.pt, 50)));
    function neo(a) { var tt = a * L0 * ty, mn = Math.max(0.3 * L0, 15 * d, 200); return { a: a, tt: tt, min: mn, L: Math.max(tt, mn) }; }
    function noi(a) { var tt = a * L0 * ty, mn = Math.max(0.4 * a * L0, 20 * d, 250); return { a: a, tt: tt, min: mn, L: Math.max(tt, mn) }; }
    var aK = heSoNoi(pt, tron);
    return {
      d: d, e1: e1, e2: e2, rbt: rbt, rs: rs, rbond: rbond, L0: L0, ty: ty, pt: pt, tron: tron,
      neoK: neo(1.0), neoN: neo(0.75), noiK: noi(aK), noiN: noi(0.9), noiK100: noi(2.0), noiK50: noi(heSoNoi(tron ? 25 : 50, tron))
    };
  }
  window.NEO = { tinh: tinh, lamTron: lamTron, PHI: PHI, heSoNoi: heSoNoi };

  /* ================================================================ TRANG */
  window.dungNeo = function (A) {
    var S = A.S, L = A.L, T = S.neo, $ = function (id) { return document.getElementById(id); };
    function f(x, n) { return x == null || !isFinite(x) ? '—' : String(+(+x).toFixed(n)).replace('.', ','); }
    function vatLieu() {
      var be = L.BE_TONG.filter(function (x) { return x[0] === T.be; })[0] || L.BE_TONG[3];
      var th = L.COT_THEP.filter(function (x) { return x[0] === T.thep; })[0] || L.COT_THEP[3];
      return { rbt: be[3], rs: th[1] };
    }
    function vao(d) { var v = vatLieu(); return { rbt: v.rbt, rs: v.rs, thep: T.thep, d: d, eta1: T.eta1, ty: T.ty, pt: T.pt }; }
    function o(nhan, gt, phu, cls) { return '<div' + (cls ? ' class="' + cls + '"' : '') + '><span>' + nhan + '</span><b>' + gt + '</b>' + (phu ? '<small>' + phu + '</small>' : '') + '</div>'; }
    function mm(x, d) { return T.dv === 'd' ? Math.ceil(lamTron(x) / d) + 'd' : String(lamTron(x)); }

    function ve() {
      var r = tinh(vao(T.d)), d = r.d;
      [].forEach.call($('neoTT').children, function (c) { c.classList.toggle('on', c.dataset.tt === T.tt); });
      [].forEach.call($('neoDv').children, function (c) { c.classList.toggle('on', c.dataset.dv === (T.dv || 'mm')); });
      $('neoE1').innerHTML = [['', 'Tự động'], ['1.5', 'Trơn 1,5'], ['2', 'Kéo nguội có gân 2,0'], ['2.5', 'Cán nóng có gân 2,5']].map(function (x) {
        return '<button class="chip' + (String(T.eta1 || '') === x[0] ? ' on' : '') + '" data-e1="' + x[0] + '">' + x[1] + '</button>';
      }).join('');
      var keo = T.tt !== 'nen', nb = keo ? r.neoK : r.neoN, nn = keo ? r.noiK : r.noiN;
      var kq = '<div class="ts-tom td-tom">' +
        o('R<sub>bond</sub> = η₁·η₂·R<sub>bt</sub>', f(r.rbond, 3) + ' MPa', 'η₁ = ' + f(r.e1, 1) + ' · η₂ = ' + f(r.e2, 1) + ' · R<sub>bt</sub> = ' + f(r.rbt, 2)) +
        o('L<sub>0,an</sub> = R<sub>s</sub>·d/(4R<sub>bond</sub>)', f(r.L0, 0) + ' mm', '= ' + f(r.L0 / d, 1) + 'd · R<sub>s</sub> = ' + r.rs + ' MPa') +
        o('Chiều dài neo L<sub>an</sub> (' + (keo ? 'kéo' : 'nén') + ')', lamTron(nb.L) + ' mm', '≈ ' + Math.ceil(lamTron(nb.L) / d) + 'd · α = ' + f(nb.a, 2) + ' · tính ' + f(nb.tt, 0) + ', min ' + f(nb.min, 0), 'nhan') +
        o('Nối chồng L<sub>lap</sub> (' + (keo ? 'kéo, ' + f(r.pt, 0) + '% thanh nối' : 'nén') + ')', lamTron(nn.L) + ' mm', '≈ ' + Math.ceil(lamTron(nn.L) / d) + 'd · α = ' + f(nn.a, 2) + ' · tính ' + f(nn.tt, 0) + ', min ' + f(nn.min, 0), 'nhan') + '</div>';
      if (r.tron) kq += '<div class="ghi canh">Thép trơn (' + T.thep + '): neo chịu kéo phải uốn móc, chữ U hoặc hàn thép ngang (10.3.5.2); nối chồng phải có móc/chữ U, số thanh nối trong một tiết diện ≤ 25 %.</div>';
      kq += '<div class="goi">Lấy tròn lên 10 mm. Có chi tiết neo bổ sung (hàn thép ngang, uốn đầu thanh có gân) được giảm tối đa 30 %, nhưng không nhỏ hơn giá trị min. Tại gối tự do ngoài cùng khi Q ≤ Q<sub>b,1</sub>: đoạn kéo vào gối ≥ 5d (10.3.5.7).</div>';
      $('neoKq').innerHTML = kq;
      $('neoNhanh').innerHTML = '<span>Ø' + d + ' · ' + T.be + ' · ' + T.thep + '</span><b>Neo ' + lamTron(r.neoK.L) + ' · Nối ' + lamTron(r.noiK.L) + ' mm</b><small>kéo; nén: neo ' + lamTron(r.neoN.L) + ', nối ' + lamTron(r.noiN.L) + ' mm</small>';
      // bảng tra nhanh theo Ø
      var phi = [10, 12, 14, 16, 18, 20, 22, 25, 28, 32];
      $('neoBang').innerHTML = '<div class="khung-bang" style="max-height:none"><table class="bang tra neo-b"><thead><tr><th>Ø</th><th>Neo<br><small>kéo</small></th><th>Neo<br><small>nén</small></th><th>Nối kéo<br><small>' + (r.tron ? '≤25%' : '≤50%') + '</small></th><th>Nối kéo<br><small>100%</small></th><th>Nối<br><small>nén</small></th></tr></thead><tbody>' +
        phi.map(function (p) {
          var x = tinh(Object.assign(vao(p), { ty: 1 }));
          return '<tr data-phi="' + p + '"' + (+T.d === p ? ' class="sel"' : '') + '><td class="ten">Ø' + p + '</td><td>' + mm(x.neoK.L, p) + '</td><td>' + mm(x.neoN.L, p) + '</td><td><b>' + mm(x.noiK50.L, p) + '</b></td><td>' + mm(x.noiK100.L, p) + '</td><td>' + mm(x.noiN.L, p) + '</td></tr>';
        }).join('') + '</tbody></table></div>';
      $('neoBangGhi').innerHTML = T.be + ' · ' + T.thep + ' · A<sub>s,cal</sub>/A<sub>s,ef</sub> = 1 · ' + (T.dv === 'd' ? 'đơn vị: số lần đường kính d' : 'đơn vị mm, đã lấy tròn lên 10 mm') + ' · bấm dòng để chọn Ø.';
      A.bao('Ø' + d + ': neo kéo ' + lamTron(r.neoK.L) + ' mm, nối kéo ' + lamTron(r.noiK.L) + ' mm (' + T.be + ', ' + T.thep + ')');
    }
    // dựng ô chọn
    $('neoBe').innerHTML = L.BE_TONG.map(function (x) { return '<option>' + x[0] + '</option>'; }).join('');
    $('neoThep').innerHTML = L.COT_THEP.map(function (x) { return '<option>' + x[0] + '</option>'; }).join('');
    $('neoD').innerHTML = PHI.map(function (p) { return '<option value="' + p + '">Ø' + p + '</option>'; }).join('');
    [['neoBe', 'be'], ['neoThep', 'thep'], ['neoD', 'd']].forEach(function (p) {
      var el = $(p[0]); el.value = T[p[1]];
      el.onchange = function () { T[p[1]] = el.value; if (p[1] === 'thep') T.eta1 = ''; A.luu(); ve(); };
    });
    A.noi('neoTy', T, 'ty', ve); A.noi('neoPt', T, 'pt', ve);
    $('neoTT').onclick = function (e) { var c = e.target.closest('[data-tt]'); if (c) { T.tt = c.dataset.tt; A.luu(); ve(); } };
    $('neoDv').onclick = function (e) { var c = e.target.closest('[data-dv]'); if (c) { T.dv = c.dataset.dv; A.luu(); ve(); } };
    $('neoE1').onclick = function (e) { var c = e.target.closest('[data-e1]'); if (c) { T.eta1 = c.dataset.e1; A.luu(); ve(); } };
    $('neoBang').onclick = function (e) {
      var r = e.target.closest('tr[data-phi]'); if (!r) return;
      T.d = r.dataset.phi; $('neoD').value = T.d; A.luu(); ve();
      $('neoKq').closest('.the').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    $('neoKq').addEventListener('click', function () {
      var r = tinh(vao(T.d));
      A.chep('Ø' + r.d + ' ' + T.thep + ', ' + T.be + ': L0,an = ' + f(r.L0, 0) + ' mm; neo kéo ' + lamTron(r.neoK.L) + ' mm, neo nén ' + lamTron(r.neoN.L) + ' mm; nối kéo (' + f(r.pt, 0) + '%) ' + lamTron(r.noiK.L) + ' mm, nối nén ' + lamTron(r.noiN.L) + ' mm (TCVN 5574:2018 mục 10.3.5, 10.3.6)', 'neo, nối Ø' + r.d);
    });
    function dongBo() { $('neoBe').value = T.be; $('neoThep').value = T.thep; $('neoD').value = T.d; $('neoTy').value = T.ty; $('neoPt').value = T.pt; }
    ve();
    return { ve: function () { dongBo(); ve(); } };
  };
})();
