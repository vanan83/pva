/* PVA Tra cứu Xây dựng — trang "Tính thép sàn" (bản kê 4 cạnh / bản loại dầm). Lõi ở js/san.js (window.SAN). */
(function () {
  'use strict';
  window.dungTinhSan = function (A) {
    var SAN = window.SAN, S = A.S, so = A.so, esc = A.esc;
    var $ = function (id) { return document.getElementById(id); };
    var T = S.ts, kq = null;
    var TEN_M = {
      M1: ['M₁', 'Nhịp · phương l₁', 'thép dưới, cạnh ngắn'],
      M2: ['M₂', 'Nhịp · phương l₂', 'thép dưới, cạnh dài'],
      MI: ['M<sub>I</sub>', 'Gối · phương l₁', 'thép trên, cạnh ngắn'],
      MII: ['M<sub>II</sub>', 'Gối · phương l₂', 'thép trên, cạnh dài']
    };
    function f(x, n) { return x == null || !isFinite(x) ? '—' : (+x).toFixed(n); }
    function chuThep(t) { return t.capKep ? 'Cần cốt kép' : t.phi && t.s ? 'Ø' + t.phi + 'a' + t.s : '—'; }

    // ---------- hình sơ đồ ô bản (cạnh đứng = l1, cạnh ngang = l2)
    function hinhO(sd, W, H, lon) {
      var m = SAN.SO_DO[sd], x0 = lon ? 34 : 13, y0 = lon ? 22 : 9, x1 = W - (lon ? 22 : 13), y1 = H - (lon ? 30 : 9);
      var s = '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" fill="#EAF3FF"/>';
      var canh = { trai: [x0, y0, x0, y1], phai: [x1, y0, x1, y1], tren: [x0, y0, x1, y0], duoi: [x0, y1, x1, y1] };
      Object.keys(canh).forEach(function (k) {
        var c = canh[k], ng = m.ngam.indexOf(k) >= 0, kh = m.khop.indexOf(k) >= 0;
        if (ng) {
          s += '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[2] + '" y2="' + c[3] + '" stroke="#16243A" stroke-width="2.4"/>';
          var st = lon ? 9 : 6, d = lon ? 6 : 4;
          if (k === 'trai' || k === 'phai') for (var y = y0; y < y1 - 1; y += st) s += '<line x1="' + c[0] + '" y1="' + (y + d) + '" x2="' + (c[0] + (k === 'trai' ? -d : d)) + '" y2="' + y + '" stroke="#16243A" stroke-width="1"/>';
          else for (var x = x0; x < x1 - 1; x += st) s += '<line x1="' + x + '" y1="' + c[1] + '" x2="' + (x + d) + '" y2="' + (c[1] + (k === 'tren' ? -d : d)) + '" stroke="#16243A" stroke-width="1"/>';
        } else if (kh) {
          s += '<line x1="' + c[0] + '" y1="' + c[1] + '" x2="' + c[2] + '" y2="' + c[3] + '" stroke="#1767D8" stroke-width="2" stroke-dasharray="4 3"/>';
        }
      });
      if (lon) {
        var r = kq, fs = 'font-size="12" font-weight="700" fill="#0C3C73"';
        s += '<text x="' + (x0 - 13) + '" y="' + (y0 + y1) / 2 + '" ' + fs + ' text-anchor="middle" transform="rotate(-90 ' + (x0 - 13) + ' ' + (y0 + y1) / 2 + ')">l₁ = ' + f(r.l1, 2) + ' m</text>';
        s += '<text x="' + (x0 + x1) / 2 + '" y="' + (y1 + 20) + '" ' + fs + ' text-anchor="middle">l₂ = ' + f(r.l2, 2) + ' m</text>';
        s += '<text x="' + (x0 + x1) / 2 + '" y="' + ((y0 + y1) / 2 + 5) + '" font-size="15" font-weight="800" fill="#D33F49" text-anchor="middle">' + esc(T.ten || '') + '</text>';
      }
      return s;
    }
    function hinhDam(k, W, H) {
      var B = SAN.BEAM[k], y = H / 2 + 4, x0 = 12, x1 = W - 12, s = '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="#16243A" stroke-width="3"/>';
      function ngam(x, tr) { s += '<line x1="' + x + '" y1="' + (y - 10) + '" x2="' + x + '" y2="' + (y + 10) + '" stroke="#16243A" stroke-width="2"/>'; for (var i = -10; i < 10; i += 4) s += '<line x1="' + x + '" y1="' + (i + 4 + y) + '" x2="' + (x + (tr ? -4 : 4)) + '" y2="' + (i + y) + '" stroke="#16243A"/>'; }
      function khop(x) { s += '<path d="M' + x + ' ' + (y + 1.5) + 'l-5 8h10z" fill="#fff" stroke="#16243A" stroke-width="1.3"/>'; }
      if (k === 3) { khop(x0); khop(x1); } else if (k === 2) { ngam(x0, true); ngam(x1, false); } else { ngam(x0, true); khop(x1); }
      for (var i = 0; i <= 6; i++) { var xx = x0 + 6 + i * (x1 - x0 - 12) / 6; s += '<line x1="' + xx + '" y1="' + (y - 15) + '" x2="' + xx + '" y2="' + (y - 5) + '" stroke="#E07A10" stroke-width="1.1"/><path d="M' + xx + ' ' + (y - 3) + 'l-2.4 -4h4.8z" fill="#E07A10"/>'; }
      s += '<line x1="' + (x0 + 6) + '" y1="' + (y - 15) + '" x2="' + (x1 - 6) + '" y2="' + (y - 15) + '" stroke="#E07A10" stroke-width="1.1"/>';
      return s;
    }

    // ---------- vẽ ô nhập + sơ đồ
    function veChon() {
      var r = kq;
      $('tsLoai').innerHTML =
        '<label class="chk-o"><input type="checkbox" id="tsTuDong"' + (T.tuDong ? ' checked' : '') + '> Tự phân loại theo l₂/l₁</label>' +
        (T.tuDong ? '' : '<span class="chips" style="display:inline-flex"><button class="chip' + (!T.laDam ? ' on' : '') + '" data-dam="0">Bản kê 4 cạnh</button><button class="chip' + (T.laDam ? ' on' : '') + '" data-dam="1">Bản loại dầm</button></span>');
      $('tsTiSo').innerHTML = 'l₂/l₁ = <b>' + f(r.r, 2) + '</b> → <b class="' + (r.dam ? 'cam' : 'xanh') + '">' + r.loai + '</b>' +
        (T.tuDong ? '<small>' + (r.dam ? 'l₂/l₁ ≥ 2: tính như dầm theo phương cạnh ngắn' : 'l₂/l₁ &lt; 2: làm việc 2 phương, tra hệ số α, β') + '</small>' : '');
      if (!r.dam) {
        $('tsSoDo').className = 'ts-sd';
        $('tsSoDo').innerHTML = Object.keys(SAN.SO_DO).map(function (k) {
          var n = +k;
          return '<button class="sd-o' + (n === r.sd ? ' on' : '') + '" data-sd="' + n + '" title="' + esc(SAN.SO_DO[n].ten) + '"><svg viewBox="0 0 84 56">' + hinhO(n, 84, 56) + '</svg><b>SĐ ' + n + '</b><span>' + esc(SAN.SO_DO[n].ten) + '</span></button>';
        }).join('');
      } else {
        $('tsSoDo').className = 'ts-sd dam';
        $('tsSoDo').innerHTML = [1, 2, 3].map(function (n) {
          var B = SAN.BEAM[n];
          return '<button class="sd-o' + (n === r.sdDam ? ' on' : '') + '" data-sdd="' + n + '"><svg viewBox="0 0 120 40">' + hinhDam(n, 120, 40) + '</svg><b>' + esc(B[4]) + '</b><span>M nhịp = ' + B[2] + '·ql₁²' + (B[1] ? ' · M gối = ' + B[3] + '·ql₁²' : '') + '</span></button>';
        }).join('');
      }
    }

    // ---------- kết quả
    function veKq() {
      var r = kq;
      var tom = '<div class="ts-tom">' +
        '<div><span>q = g + p</span><b>' + f(r.q, 3) + '</b><small>kN/m²</small></div>' +
        (r.dam ? '<div><span>M nhịp</span><b>' + r.ct.M1 + '</b><small>tính theo l₁</small></div>'
          : '<div><span>P = q·l₁·l₂</span><b>' + f(r.P, 2) + '</b><small>kN</small></div>' +
          '<div><span>α₁ · α₂</span><b>' + f(r.a1, 4) + ' · ' + f(r.a2, 4) + '</b><small>sơ đồ ' + r.sd + '</small></div>' +
          '<div><span>β₁ · β₂</span><b>' + f(r.b1, 4) + ' · ' + f(r.b2, 4) + '</b><small>nội suy theo l₂/l₁</small></div>') +
        '</div>';
      var ds = ['M1', 'M2', 'MI', 'MII'].filter(function (n) { return !r.dam || n === 'M1' || n === 'MI'; });
      var hang = ds.map(function (n) {
        var t = r.thep[n], M = r[n], co = Math.abs(M) > 1e-9, ch = (T.chon || {})[n];
        var ten = r.dam ? (n === 'M1' ? ['M<sub>nhịp</sub>', 'Nhịp · phương l₁', 'thép dưới'] : ['M<sub>gối</sub>', 'Gối · phương l₁', 'thép trên']) : TEN_M[n];
        var trangThai = !co ? '<span class="tt0">không cần</span>' : t.ok ? '<span class="tt ok">' + A.ic('ok') + 'Đạt</span>' : '<span class="tt err">' + A.ic('err') + (t.capKep ? 'αm > αR' : 'Chưa đạt') + '</span>';
        return '<div class="ts-h' + (co ? '' : ' mo') + '" data-m="' + n + '">' +
          '<div class="ts-ten"><b>' + ten[0] + '</b><span>' + ten[1] + '</span><small>' + ten[2] + '</small></div>' +
          '<div class="ts-so"><span>M</span><b>' + f(M, 3) + '</b><small>kN·m/m</small></div>' +
          '<div class="ts-so"><span>As yêu cầu</span><b>' + (co ? (t.capKep ? '—' : f(t.As, 0)) : '—') + '</b><small>mm²/m</small></div>' +
          '<div class="ts-thep">' + (co ? '<select data-phi="' + n + '" aria-label="Đường kính">' +
            '<option value="">Tự chọn Ø</option>' + SAN.PHI_LIST.map(function (p) { return '<option value="' + p + '"' + (ch && +ch[0] === p ? ' selected' : '') + '>Ø' + p + '</option>'; }).join('') +
            '</select>' : '') +
            '<b>' + (co ? chuThep(t) : '—') + '</b><small>' + (co && t.Asbt ? 'As = ' + f(t.Asbt, 0) + ' · μ = ' + f(t.mu, 2) + '%' : '&nbsp;') + '</small></div>' +
          '<div class="ts-tt">' + trangThai + '</div></div>';
      }).join('');
      var chu = r.ok ? '<div class="ts-ket ok">' + A.ic('ok') + 'ĐẠT — đủ thép mọi vị trí</div>' : '<div class="ts-ket err">' + A.ic('err') + 'CHƯA ĐẠT — xem dòng báo đỏ (tăng h hoặc mác bê tông nếu αm > αR)</div>';
      $('tsKq').innerHTML = tom + '<div class="ts-ds">' + hang + '</div>' + chu +
        '<div class="goi">b = 1000 mm · h₀ = h − a, a = c + Ø/2 (lớp trong cộng thêm Ø lớp ngoài) · As,min = 0,1%·b·h₀ · bước a ∈ [80; ' + f(r.thep.M1.smax, 0) + '] mm · bấm dòng để sao chép.</div>';
      $('tsHinh').innerHTML = r.dam ? '<svg viewBox="0 0 240 70" width="100%">' + hinhDam(r.sdDam, 240, 70) + '</svg>' : '<svg viewBox="0 0 280 170" width="100%">' + hinhO(r.sd, 280, 170, true) + '</svg>';
      $('tsHinh').style.maxWidth = r.dam ? '360px' : '340px';
    }

    // ---------- bảng nhiều ô sàn
    function tomTat(r) {
      function t(n) { var x = r.thep[n]; return Math.abs(r[n]) > 1e-9 ? chuThep(x) : '—'; }
      return { M1: t('M1'), M2: r.dam ? '—' : t('M2'), MI: t('MI'), MII: r.dam ? '—' : t('MII') };
    }
    function veBang() {
      var b = T.bang || [];
      $('tsSoO').textContent = b.length ? b.length + ' ô' : '';
      if (!b.length) { $('tsBang').innerHTML = '<div class="trong">Chưa có ô nào. Nhập số liệu ở trên rồi bấm <b>Thêm vào bảng</b> — mỗi tên ô một dòng, trùng tên thì ghi đè.</div>'; $('tsChepBang').disabled = true; return; }
      $('tsChepBang').disabled = false;
      $('tsBang').innerHTML = '<div class="khung-bang" style="max-height:none"><table class="bang ts-bang"><thead><tr><th>Ô</th><th>l₁ × l₂ (m)</th><th>h</th><th>SĐ</th><th>Nhịp l₁</th><th>Nhịp l₂</th><th>Gối l₁</th><th>Gối l₂</th><th></th></tr></thead><tbody>' +
        b.map(function (o, i) {
          var r = SAN.tinh(o), t = tomTat(r);
          return '<tr data-i="' + i + '"' + (o.ten === T.ten ? ' class="sel"' : '') + '><td class="ten">' + esc(o.ten) + '</td><td>' + f(r.l1, 2) + ' × ' + f(r.l2, 2) + '</td><td>' + f(r.h, 0) + '</td><td>' + (r.dam ? 'D' + r.sdDam : r.sd) + '</td>' +
            '<td>' + t.M1 + '</td><td>' + t.M2 + '</td><td>' + t.MI + '</td><td>' + t.MII + '</td>' +
            '<td><button class="btn nhe xoa-o" data-x="' + i + '" title="Xoá ô này">' + A.ic('err') + '</button></td></tr>';
        }).join('') + '</tbody></table></div>';
    }
    function banSao() {
      var o = {};
      ['ten', 'l1', 'l2', 'h', 'c', 'be', 'le8', 'gt8', 'g', 'p', 'sd', 'sdDam', 'tuDong', 'laDam'].forEach(function (k) { o[k] = T[k]; });
      o.chon = JSON.parse(JSON.stringify(T.chon || {}));
      return o;
    }

    function tinh() {
      kq = SAN.tinh(T);
      veChon(); veKq(); veBang();
      A.bao(T.ten + ': ' + kq.loai + (kq.dam ? '' : ' sơ đồ ' + kq.sd) + ' — ' + (kq.ok ? 'đạt' : 'chưa đạt'));
    }

    // ---------- sự kiện
    $('tsTen').value = T.ten || '';
    $('tsTen').addEventListener('input', function () { T.ten = this.value; A.luu(); tinh(); });
    $('tsTen').addEventListener('focus', function () { var el = this; setTimeout(function () { try { el.select(); } catch (x) { } }, 0); });
    var O = [['tsL1', 'l1'], ['tsL2', 'l2'], ['tsH', 'h'], ['tsC', 'c'], ['tsG', 'g'], ['tsP', 'p']];
    O.forEach(function (p) { A.noi(p[0], T, p[1], tinh); });
    [['tsBe', 'be', Object.keys(SAN.CONC)], ['tsLe8', 'le8', Object.keys(SAN.STEEL)], ['tsGt8', 'gt8', Object.keys(SAN.STEEL)]].forEach(function (p) {
      var el = $(p[0]);
      el.innerHTML = p[2].map(function (v) { return '<option>' + v + '</option>'; }).join('');
      el.value = T[p[1]];
      el.onchange = function () { T[p[1]] = el.value; A.luu(); tinh(); };
    });
    $('tsLoai').addEventListener('change', function (e) { if (e.target.id === 'tsTuDong') { T.tuDong = e.target.checked; if (!T.tuDong) T.laDam = kq.dam; A.luu(); tinh(); } });
    $('tsLoai').addEventListener('click', function (e) { var c = e.target.closest('[data-dam]'); if (!c) return; T.laDam = c.dataset.dam === '1'; T.chon = {}; A.luu(); tinh(); });
    $('tsSoDo').onclick = function (e) {
      var b = e.target.closest('.sd-o'); if (!b) return;
      if (b.dataset.sd) T.sd = +b.dataset.sd; else T.sdDam = +b.dataset.sdd;
      A.luu(); tinh();
    };
    $('tsKq').addEventListener('change', function (e) {
      var s = e.target.closest('select[data-phi]'); if (!s) return;
      T.chon = T.chon || {};
      if (s.value) T.chon[s.dataset.phi] = [+s.value, 'tu']; else delete T.chon[s.dataset.phi];
      A.luu(); tinh();
    });
    $('tsKq').addEventListener('click', function (e) {
      if (e.target.closest('select')) return;
      var h = e.target.closest('.ts-h[data-m]'); if (!h || h.classList.contains('mo')) return;
      var n = h.dataset.m, t = kq.thep[n];
      A.chep(T.ten + ' ' + n + ' = ' + f(kq[n], 3) + ' kN·m/m; As yc = ' + f(t.As, 0) + ' mm²/m; chọn ' + chuThep(t) + ' (As = ' + f(t.Asbt, 0) + ' mm²/m, μ = ' + f(t.mu, 2) + '%)', T.ten + ' ' + n + ' ' + chuThep(t));
    });
    $('tsThem').onclick = function () {
      var ten = String(T.ten || '').trim();
      if (!ten) { A.toast('Nhập tên ô sàn trước (vd. S1)'); $('tsTen').focus(); return; }
      T.bang = T.bang || [];
      var i = -1; T.bang.forEach(function (o, j) { if (o.ten === ten) i = j; });
      if (i >= 0) T.bang[i] = banSao(); else T.bang.push(banSao());
      // gợi ý tên kế tiếp: S1 → S2
      var m = /^(.*?)(\d+)$/.exec(ten);
      if (i < 0 && m) { T.ten = m[1] + (+m[2] + 1); $('tsTen').value = T.ten; }
      A.luu(); tinh();
      A.toast((i >= 0 ? 'Đã cập nhật ' : 'Đã thêm ') + ten);
    };
    $('tsBang').addEventListener('click', function (e) {
      var x = e.target.closest('.xoa-o');
      if (x) { var o = T.bang[+x.dataset.x]; if (confirm('Xoá ô ' + o.ten + ' khỏi bảng?')) { T.bang.splice(+x.dataset.x, 1); A.luu(); tinh(); } return; }
      var r = e.target.closest('tr[data-i]'); if (!r) return;
      var o2 = JSON.parse(JSON.stringify(T.bang[+r.dataset.i]));
      Object.keys(o2).forEach(function (k) { T[k] = o2[k]; });
      $('tsTen').value = T.ten;
      O.forEach(function (p) { $(p[0]).value = T[p[1]]; A.danhDau($(p[0])); });
      $('tsBe').value = T.be; $('tsLe8').value = T.le8; $('tsGt8').value = T.gt8;
      A.luu(); tinh();
      A.toast('Đã nạp ' + T.ten);
      $('tsTen').closest('.the').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    $('tsChepBang').onclick = function () {
      var dong = [['Ô sàn', 'l1 (m)', 'l2 (m)', 'h (mm)', 'Loại', 'Sơ đồ', 'q (kN/m2)', 'M1', 'M2', 'MI', 'MII', 'Thép nhịp l1', 'Thép nhịp l2', 'Thép gối l1', 'Thép gối l2', 'Kết quả'].join('\t')];
      (T.bang || []).forEach(function (o) {
        var r = SAN.tinh(o), t = tomTat(r);
        dong.push([o.ten, f(r.l1, 2), f(r.l2, 2), f(r.h, 0), r.loai, r.dam ? 'Dầm ' + r.sdDam : r.sd, f(r.q, 3), f(r.M1, 3), f(r.M2, 3), f(r.MI, 3), f(r.MII, 3), t.M1, t.M2, t.MI, t.MII, r.ok ? 'Đạt' : 'Chưa đạt'].join('\t'));
      });
      A.chep(dong.join('\n'), 'bảng ' + T.bang.length + ' ô sàn (dán vào Excel)');
    };

    tinh();
    return { ve: function () {
      $('tsTen').value = T.ten || '';
      O.forEach(function (p) { if ($(p[0]).value !== String(T[p[1]])) { $(p[0]).value = T[p[1]]; A.danhDau($(p[0])); } });
      tinh();
    } };
  };
})();
