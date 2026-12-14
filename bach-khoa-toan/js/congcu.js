/* PVA Bách khoa Toán học — công cụ tương tác. Mỗi công cụ: { ten, mo, cd, html(), chay(goc) } */
(function () {
  'use strict';
  const CC = window.CONGCU = {};
  const tex = (t, d) => BK.tex(t, d);
  const $ = (g, s) => g.querySelector(s), $$ = (g, s) => [...g.querySelectorAll(s)];
  const so = (v) => { const x = parseFloat(String(v).replace(',', '.')); return isFinite(x) ? x : NaN; };
  // số đẹp kiểu Việt Nam: dấu phẩy thập phân
  const vn = (x, n = 4) => { if (!isFinite(x)) return '—'; const r = Math.round(x * 10 ** n) / 10 ** n; return String(Object.is(r, -0) ? 0 : r).replace('.', ','); };
  const vt = (x, n = 4) => vn(x, n).replace(',', '{,}');
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const phanSo = (t, m) => { if (m < 0) { t = -t; m = -m; } const g = gcd(t, m) || 1; t /= g; m /= g; return m === 1 ? String(t) : (t < 0 ? '-' : '') + `\\dfrac{${Math.abs(t)}}{${m}}`; };
  // căn đẹp: √n → a√b
  const canDep = (n) => { if (n < 0) return null; let a = 1, b = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (n % (k * k) === 0) { a = k; b = n / (k * k); break; } return b === 1 ? String(a) : (a === 1 ? '' : a) + `\\sqrt{${b}}`; };
  const o = (id, nhan, v, kieu = 'number', them = '') => `<label class="o"><span>${nhan}</span><input id="${id}" type="${kieu}" value="${v}" inputmode="decimal" step="any" ${them}></label>`;
  const nghe = (goc, f) => { $$(goc, 'input,select').forEach((e) => e.addEventListener('input', f)); f(); };

  // ================================================================ 1. VÒNG TRÒN LƯỢNG GIÁC
  const GIA_TRI = { 0: ['0', '1', '0', '\\text{KXĐ}'], 30: ['\\dfrac12', '\\dfrac{\\sqrt3}2', '\\dfrac{\\sqrt3}3', '\\sqrt3'], 45: ['\\dfrac{\\sqrt2}2', '\\dfrac{\\sqrt2}2', '1', '1'], 60: ['\\dfrac{\\sqrt3}2', '\\dfrac12', '\\sqrt3', '\\dfrac{\\sqrt3}3'], 90: ['1', '0', '\\text{KXĐ}', '0'] };
  function giaTriDep(d) {
    d = ((d % 360) + 360) % 360;
    const q = Math.floor(d / 90), r = d % 90;
    let goc, ss = 1, sc = 1, doi = false;
    if (d % 90 === 0) { const t = { 0: ['0', '1', '0', '\\text{KXĐ}'], 90: ['1', '0', '\\text{KXĐ}', '0'], 180: ['0', '-1', '0', '\\text{KXĐ}'], 270: ['-1', '0', '\\text{KXĐ}', '0'] }; return t[d]; }
    if (![30, 45, 60].includes(r)) return null;
    if (q === 0) goc = d; else if (q === 1) { goc = 180 - d; sc = -1; } else if (q === 2) { goc = d - 180; ss = -1; sc = -1; } else { goc = 360 - d; ss = -1; }
    const g = GIA_TRI[goc], dau = (s, v) => (s < 0 ? '-' : '') + v;
    return [dau(ss, g[0]), dau(sc, g[1]), dau(ss * sc, g[2]), dau(ss * sc, g[3])];
  }
  const radChu = (d) => { if (d === 0) return '0'; const g = gcd(d, 180), t = d / g, m = 180 / g; return (t === 1 ? '' : t) + '\\pi' + (m === 1 ? '' : '/' + m).replace(/^\/(\d+)$/, '') + (m === 1 ? '' : ''); };
  const radTex = (d) => { if (d === 0) return '0'; const g = gcd(d, 180), t = d / g, m = 180 / g; const tu = (t === 1 ? '' : t) + '\\pi'; return m === 1 ? tu : `\\dfrac{${tu}}{${m}}`; };
  CC.vtlg = {
    ten: 'Vòng tròn lượng giác', cd: 'lg', mo: 'Kéo điểm M hoặc thanh trượt để xem sin, cos, tan, cot của mọi góc',
    html: () => `<div class="cc-2cot"><div class="cc-hinh" id="vt-h"></div><div>
      <label class="o rong"><span>Góc α (độ)</span><input id="vt-g" type="range" min="0" max="360" step="5" value="30"></label>
      <div class="cc-nut" id="vt-dacbiet">${[0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330].map((d) => `<button class="chip" data-d="${d}">${d}°</button>`).join('')}</div>
      <div id="vt-kq" class="cc-kq"></div></div></div>`,
    chay(g) {
      const ve = () => {
        const d = +$(g, '#vt-g').value, r = d * Math.PI / 180;
        const O = { x: 165, y: 125 }, R = 95, M = { x: O.x + R * Math.cos(r), y: O.y - R * Math.sin(r) };
        const { L, C, T, D, S, CG, P } = HINH._;
        const tanOk = Math.abs(Math.cos(r)) > 1e-9;
        let s = L(P(40, 125), P(300, 125), 'truc') + L(P(165, 240), P(165, 10), 'truc') + C(O, R, 's') + L(O, M, 's2');
        s += L(M, P(M.x, 125), 'd') + L(M, P(165, M.y), 'd') + L(O, P(M.x, 125), 'xanh day') + L(O, P(165, M.y), 'do2 day');
        if (d % 360) s += CG(P(300, 125), O, M, 20, 1, 'mk do');
        s += `<circle cx="${M.x}" cy="${M.y}" r="9" class="keo"/>` + D(M, 'do') + T(M, 'M', 8, -8, 'ten') + T(P(300, 125), 'x', -6, -6, 'ten') + T(P(165, 12), 'y', 6, 6, 'ten') + T(O, 'O', -14, 14, 'ten');
        s += T(P(40, 20), 'cos', 0, 0, 'cap xanh') + T(P(40, 36), 'sin', 0, 0, 'cap do2');
        $(g, '#vt-h').innerHTML = S(330, 245, s);
        const dep = giaTriDep(d);
        const v = [Math.sin(r), Math.cos(r), tanOk ? Math.tan(r) : NaN, Math.abs(Math.sin(r)) > 1e-9 ? Math.cos(r) / Math.sin(r) : NaN];
        const ten = ['\\sin\\alpha', '\\cos\\alpha', '\\tan\\alpha', '\\cot\\alpha'];
        const gocPhan = d % 90 === 0 ? 'trên trục' : 'góc phần tư ' + ['I', 'II', 'III', 'IV'][Math.floor((d % 360) / 90)];
        $(g, '#vt-kq').innerHTML = `<div class="cc-to">${tex('\\alpha = ' + d + '^\\circ = ' + radTex(d) + '\\ \\text{rad}')}</div><div class="cc-mo">M thuộc ${gocPhan}</div>
          <table class="bang nho"><tbody>${ten.map((t, i) => `<tr><td>${tex(t)}</td><td>${dep ? tex(dep[i]) : ''}</td><td class="so">${isFinite(v[i]) ? '≈ ' + vn(v[i]) : 'không xác định'}</td></tr>`).join('')}</tbody></table>`;
        $$(g, '#vt-dacbiet .chip').forEach((b) => b.classList.toggle('on', +b.dataset.d === d));
      };
      const hop = $(g, '#vt-h'); let dang = false;
      const doi = (ev) => { const svg = hop.querySelector('svg'); if (!svg) return; const rc = svg.getBoundingClientRect(), x = (ev.clientX - rc.left) / rc.width * 330, y = (ev.clientY - rc.top) / rc.height * 245; let a = Math.atan2(125 - y, x - 165) * 180 / Math.PI; if (a < 0) a += 360; const v = Math.round(a / 5) * 5 % 360; if (+$(g, '#vt-g').value !== v) { $(g, '#vt-g').value = v; ve(); } };
      hop.addEventListener('pointerdown', (ev) => { dang = true; hop.setPointerCapture(ev.pointerId); doi(ev); });
      hop.addEventListener('pointermove', (ev) => { if (dang) doi(ev); });
      hop.addEventListener('pointerup', () => { dang = false; });
      hop.addEventListener('pointercancel', () => { dang = false; });
      $(g, '#vt-g').addEventListener('input', ve);
      $$(g, '#vt-dacbiet .chip').forEach((b) => b.addEventListener('click', () => { $(g, '#vt-g').value = b.dataset.d; ve(); }));
      ve();
    },
  };

  // ================================================================ 2. VẼ ĐỒ THỊ
  const HO = {
    b1: { ten: 'Bậc nhất y = ax + b', ts: [['a', 2], ['b', 1]], f: (p) => `${p.a}*x+${p.b}`, tex: (p) => `y=${p.a}x${dauSo(p.b)}`, them: (p) => p.a ? `Cắt Ox tại ${tex('x=' + vt(-p.b / p.a))}, cắt Oy tại ${tex('y=' + vt(p.b))}. Hệ số góc ${tex('a=' + vt(p.a))}: hàm số ${p.a > 0 ? 'đồng biến' : 'nghịch biến'}.` : 'a = 0: đường thẳng song song (hoặc trùng) Ox.' },
    b2: { ten: 'Bậc hai y = ax² + bx + c', ts: [['a', 1], ['b', -2], ['c', -3]], f: (p) => `${p.a}*x^2+${p.b}*x+${p.c}`, tex: (p) => `y=${p.a}x^2${dauSo(p.b)}x${dauSo(p.c)}`, them: (p) => { if (!p.a) return 'a = 0: không còn là hàm bậc hai.'; const dl = p.b * p.b - 4 * p.a * p.c, xd = -p.b / (2 * p.a), yd = -dl / (4 * p.a); return `Đỉnh ${tex(`I\\left(${vt(xd)};${vt(yd)}\\right)`)}, trục đối xứng ${tex('x=' + vt(xd))}. ${tex('\\Delta=' + vt(dl))}: ${dl < 0 ? 'không cắt Ox' : dl === 0 ? 'tiếp xúc Ox' : 'cắt Ox tại ' + tex('x=' + vt((-p.b - Math.sqrt(dl)) / (2 * p.a)) + ',\\ x=' + vt((-p.b + Math.sqrt(dl)) / (2 * p.a)))}. Bề lõm quay ${p.a > 0 ? 'lên' : 'xuống'}.`; } },
    b3: { ten: 'Bậc ba y = ax³ + bx² + cx + d', ts: [['a', 1], ['b', 0], ['c', -3], ['d', 0]], f: (p) => `${p.a}*x^3+${p.b}*x^2+${p.c}*x+${p.d}`, tex: (p) => `y=${p.a}x^3${dauSo(p.b)}x^2${dauSo(p.c)}x${dauSo(p.d)}`, them: (p) => { const dl = p.b * p.b - 3 * p.a * p.c; return `${tex("y'=" + 3 * p.a + 'x^2' + dauSo(2 * p.b) + 'x' + dauSo(p.c))}, ${tex("\\Delta'_{y'}=b^2-3ac=" + vt(dl))}: ${dl > 0 ? 'có hai cực trị' : 'không có cực trị'}.`; } },
    pt: { ten: 'Phân thức y = (ax + b)/(cx + d)', ts: [['a', 2], ['b', 1], ['c', 1], ['d', -1]], f: (p) => `(${p.a}*x+${p.b})/(${p.c}*x+${p.d})`, tex: (p) => `y=\\dfrac{${p.a}x${dauSo(p.b)}}{${p.c}x${dauSo(p.d)}}`, them: (p) => p.c ? `Tiệm cận đứng ${tex('x=' + vt(-p.d / p.c))}, tiệm cận ngang ${tex('y=' + vt(p.a / p.c))}. ${tex('ad-bc=' + vt(p.a * p.d - p.b * p.c))}: hàm số ${p.a * p.d - p.b * p.c > 0 ? 'đồng biến' : 'nghịch biến'} trên từng khoảng xác định.` : 'c = 0: hàm bậc nhất.' },
    sin: { ten: 'Lượng giác y = A·sin(ωx + φ) + k', ts: [['A', 1], ['ω', 1], ['φ', 0], ['k', 0]], f: (p) => `${p.A}*sin(${p['ω']}*x+${p['φ']})+${p.k}`, tex: (p) => `y=${p.A}\\sin(${p['ω']}x${dauSo(p['φ'])})${dauSo(p.k)}`, them: (p) => p['ω'] ? `Chu kì ${tex('T=\\dfrac{2\\pi}{|\\omega|}\\approx' + vt(2 * Math.PI / Math.abs(p['ω'])))}, giá trị từ ${tex(vt(p.k - Math.abs(p.A)))} đến ${tex(vt(p.k + Math.abs(p.A)))}.` : '' },
    mu: { ten: 'Mũ và lôgarit y = aˣ, y = logₐx', ts: [['a', 2]], f: (p) => `${p.a}^x`, f2: (p) => `ln(x)/ln(${p.a})`, tex: (p) => `y=${p.a}^x,\\quad y=\\log_{${p.a}}x`, them: (p) => p.a > 0 && p.a !== 1 ? `Cơ số ${p.a > 1 ? 'a > 1: cả hai hàm đồng biến' : '0 < a < 1: cả hai hàm nghịch biến'}. Hai đồ thị đối xứng nhau qua đường thẳng y = x.` : 'Cơ số phải dương và khác 1.' },
  };
  function dauSo(v) { v = +v; return v === 0 ? '' : v > 0 ? '+' + vt(v) : vt(v); }
  CC.dothi = {
    ten: 'Vẽ đồ thị hàm số', cd: 'hs', mo: 'Kéo thanh trượt đổi hệ số, xem đồ thị thay đổi; hoặc gõ hàm bất kỳ',
    html: () => `<div class="cc-nut" id="dt-ho">${Object.entries(HO).map(([k, h], i) => `<button class="chip${i === 1 ? ' on' : ''}" data-k="${k}">${h.ten}</button>`).join('')}<button class="chip" data-k="tudo">✎ Tự nhập hàm</button></div>
      <div class="cc-2cot"><div class="cc-hinh" id="dt-h"></div><div><div id="dt-ts"></div><div id="dt-kq" class="cc-kq"></div></div></div>`,
    chay(g) {
      let ho = 'b2', p = {};
      const dungTs = () => {
        if (ho === 'tudo') {
          $(g, '#dt-ts').innerHTML = `<label class="o rong"><span>y = (dùng x, ^, sqrt, sin, cos, ln, log, abs, pi)</span><input id="dt-f" type="text" value="x^3-3x+1"></label><label class="o rong"><span>Hàm thứ hai (có thể để trống)</span><input id="dt-f2" type="text" value=""></label><div class="hang">${o('dt-x0', 'x từ', -5)}${o('dt-x1', 'đến', 5)}${o('dt-y0', 'y từ', -5)}${o('dt-y1', 'đến', 5)}</div>`;
        } else {
          const h = HO[ho]; p = {}; h.ts.forEach(([k, v]) => { p[k] = v; });
          $(g, '#dt-ts').innerHTML = h.ts.map(([k, v]) => `<label class="o rong tr"><span>${k} = <b id="dt-v-${k}">${v}</b></span><input type="range" data-k="${k}" min="-6" max="6" step="0.5" value="${v}"></label>`).join('');
        }
        $$(g, '#dt-ts input').forEach((e) => e.addEventListener('input', ve)); ve();
      };
      const ve = () => {
        if (ho === 'tudo') {
          const f = $(g, '#dt-f').value.trim(), f2 = $(g, '#dt-f2').value.trim();
          const oo = { x0: so($(g, '#dt-x0').value), x1: so($(g, '#dt-x1').value), y0: so($(g, '#dt-y0').value), y1: so($(g, '#dt-y1').value) };
          if (!(oo.x1 > oo.x0 && oo.y1 > oo.y0)) { $(g, '#dt-kq').textContent = 'Khoảng vẽ chưa hợp lệ.'; return; }
          try { [f, f2].filter(Boolean).forEach((x) => HINH.hamSo(x)); } catch (e) { $(g, '#dt-kq').innerHTML = '<span class="loi">' + BK.esc(e.message) + '</span>'; return; }
          $(g, '#dt-h').innerHTML = HINH.veDoThi([f, f2].filter(Boolean).map((x) => ({ f: x, nhan: 'y = ' + x })), Object.assign(oo, { w: 340, h: 280 }));
          $(g, '#dt-kq').innerHTML = 'Ví dụ cách gõ: <code>2x^2-3x+1</code>, <code>sqrt(x+2)</code>, <code>sin(2x)</code>, <code>(x+1)/(x-2)</code>, <code>2^x</code>, <code>ln(x)</code>.';
          return;
        }
        $$(g, '#dt-ts input[type=range]').forEach((e) => { p[e.dataset.k] = +e.value; $(g, '#dt-v-' + CSS.escape(e.dataset.k)).textContent = String(e.value).replace('.', ','); });
        const h = HO[ho], ds = [{ f: h.f(p).replace(/\+-/g, '-'), nhan: '' }];
        if (h.f2) ds.push({ f: h.f2(p) }), ds.push({ f: 'x', mau: '#94a3b8' });
        const oo = ho === 'sin' ? { x0: -7, x1: 7, y0: -6, y1: 6 } : { x0: -6, x1: 6, y0: -6, y1: 6 };
        const dacBiet = {};
        if (ho === 'pt' && p.c) { dacBiet.dung = [-p.d / p.c]; dacBiet.ngang = [p.a / p.c]; }
        if (ho === 'b2' && p.a) { const xd = -p.b / (2 * p.a); dacBiet.diem = [[xd, p.a * xd * xd + p.b * xd + p.c, 'I']]; dacBiet.dung = [xd]; }
        $(g, '#dt-h').innerHTML = HINH.veDoThi(ds, Object.assign(oo, dacBiet, { w: 340, h: 300 }));
        $(g, '#dt-kq').innerHTML = `<div class="cc-to">${tex(h.tex(p).replace(/\+-/g, '-'))}</div><p>${h.them(p)}</p>`;
      };
      $$(g, '#dt-ho .chip').forEach((b) => b.addEventListener('click', () => { ho = b.dataset.k; $$(g, '#dt-ho .chip').forEach((x) => x.classList.toggle('on', x === b)); dungTs(); }));
      dungTs();
    },
  };

  // ================================================================ 3. PHƯƠNG TRÌNH BẬC HAI
  CC.ptb2 = {
    ten: 'Giải phương trình bậc hai', cd: 'ds', mo: 'Nhập a, b, c: tính Δ (hoặc Δ′), nghiệm, Viète — trình bày từng bước như vở',
    html: () => `<div class="hang">${o('p-a', 'a', 1)}${o('p-b', 'b', -5)}${o('p-c', 'c', 6)}</div><div id="p-kq" class="cc-kq loigiai"></div>`,
    chay(g) {
      nghe(g, () => {
        const a = so($(g, '#p-a').value), b = so($(g, '#p-b').value), c = so($(g, '#p-c').value), k = $(g, '#p-kq');
        if (![a, b, c].every(isFinite)) { k.innerHTML = 'Nhập đủ ba hệ số.'; return; }
        const pt = `${a === 1 ? '' : a === -1 ? '-' : vt(a)}x^2${b ? (b === 1 ? '+' : b === -1 ? '-' : dauSo(b)) + 'x' : ''}${dauSo(c)}=0`;
        let h = `<div class="cc-to">${tex(pt)}</div>`;
        if (a === 0) {
          h += `<p>Vì ${tex('a=0')} nên đây là phương trình bậc nhất ${tex(vt(b) + 'x' + dauSo(c) + '=0')}.</p>`;
          h += b ? `<p>Nghiệm ${tex('x=' + (Number.isInteger(b) && Number.isInteger(c) ? phanSo(-c, b) : vt(-c / b)))}.</p>` : `<p>${c ? 'Vô nghiệm.' : 'Vô số nghiệm.'}</p>`;
          k.innerHTML = h; return;
        }
        const nguyen = [a, b, c].every(Number.isInteger);
        const dl = b * b - 4 * a * c;
        h += `<p><b>Bước 1.</b> Hệ số ${tex(`a=${vt(a)},\\ b=${vt(b)},\\ c=${vt(c)}`)}.</p>`;
        h += `<p><b>Bước 2.</b> ${tex(`\\Delta=b^2-4ac=${b < 0 ? '(' + vt(b) + ')' : vt(b)}^2-4\\cdot${a < 0 ? '(' + vt(a) + ')' : vt(a)}\\cdot${c < 0 ? '(' + vt(c) + ')' : vt(c)}=${vt(dl)}`)}.</p>`;
        if (nguyen && b % 2 === 0) { const b1 = b / 2, d1 = b1 * b1 - a * c; h += `<p class="phu">(Có thể dùng ${tex(`b'=${b1},\\ \\Delta'=b'^2-ac=${d1}`)}, khi đó ${tex("x_{1,2}=\\dfrac{-b'\\pm\\sqrt{\\Delta'}}{a}")}.)</p>`; }
        if (dl < 0) h += `<p><b>Bước 3.</b> ${tex('\\Delta<0')} nên phương trình <b>vô nghiệm</b>.</p>`;
        else if (dl === 0) h += `<p><b>Bước 3.</b> ${tex('\\Delta=0')}: nghiệm kép ${tex('x_1=x_2=-\\dfrac{b}{2a}=' + (nguyen ? phanSo(-b, 2 * a) : vt(-b / (2 * a))))}.</p>`;
        else {
          const cd = nguyen ? canDep(dl) : null; const sd = Math.sqrt(dl);
          let x1, x2;
          if (nguyen && Number.isInteger(sd)) { x1 = phanSo(-b + sd, 2 * a); x2 = phanSo(-b - sd, 2 * a); }
          else if (cd) { x1 = `\\dfrac{${-b}+${cd}}{${2 * a}}`; x2 = `\\dfrac{${-b}-${cd}}{${2 * a}}`; }
          else { x1 = vt((-b + sd) / (2 * a)); x2 = vt((-b - sd) / (2 * a)); }
          h += `<p><b>Bước 3.</b> ${tex('\\Delta>0')} ${cd ? '(' + tex('\\sqrt\\Delta=' + cd) + ')' : ''} nên phương trình có hai nghiệm phân biệt:</p><div class="ct-dong">${tex(`x_1=\\dfrac{-b+\\sqrt\\Delta}{2a}=${x1},\\qquad x_2=\\dfrac{-b-\\sqrt\\Delta}{2a}=${x2}`, true)}</div>`;
          if (!Number.isInteger(sd)) h += `<p class="phu">${tex(`x_1\\approx${vt((-b + sd) / (2 * a))},\\ x_2\\approx${vt((-b - sd) / (2 * a))}`)}</p>`;
        }
        if (dl >= 0) h += `<p><b>Kiểm tra bằng Viète:</b> ${tex(`x_1+x_2=-\\dfrac ba=${nguyen ? phanSo(-b, a) : vt(-b / a)},\\quad x_1x_2=\\dfrac ca=${nguyen ? phanSo(c, a) : vt(c / a)}`)}.</p>`;
        if (a + b + c === 0) h += `<p class="meo">💡 Nhẩm nghiệm: ${tex('a+b+c=0')} ⇒ ${tex('x_1=1,\\ x_2=\\dfrac ca')}.</p>`;
        else if (a - b + c === 0) h += `<p class="meo">💡 Nhẩm nghiệm: ${tex('a-b+c=0')} ⇒ ${tex('x_1=-1,\\ x_2=-\\dfrac ca')}.</p>`;
        if (a * c < 0) h += `<p class="phu">Vì ${tex('ac<0')} nên phương trình luôn có hai nghiệm trái dấu.</p>`;
        k.innerHTML = h;
      });
    },
  };

  // ================================================================ 4. HỆ HAI PHƯƠNG TRÌNH
  CC.hpt = {
    ten: 'Giải hệ hai phương trình bậc nhất', cd: 'ds', mo: 'ax + by = c và a′x + b′y = c′ — giải bằng định thức, có kiểm tra',
    html: () => `<div class="hang">${o('h-a', 'a', 2)}${o('h-b', 'b', 3)}${o('h-c', 'c', 8)}</div><div class="hang">${o('h-a2', "a'", 1)}${o('h-b2', "b'", -1)}${o('h-c2', "c'", -1)}</div><div id="h-kq" class="cc-kq loigiai"></div>`,
    chay(g) {
      nghe(g, () => {
        const [a, b, c, a2, b2, c2] = ['a', 'b', 'c', 'a2', 'b2', 'c2'].map((k) => so($(g, '#h-' + k).value));
        const k = $(g, '#h-kq');
        if (![a, b, c, a2, b2, c2].every(isFinite)) { k.textContent = 'Nhập đủ 6 hệ số.'; return; }
        const nguyen = [a, b, c, a2, b2, c2].every(Number.isInteger);
        const D0 = a * b2 - a2 * b, Dx = c * b2 - c2 * b, Dy = a * c2 - a2 * c;
        const v = (t, m) => (nguyen ? phanSo(t, m) : vt(t / m));
        let h = `<div class="cc-to">${tex(`\\begin{cases}${vt(a)}x${dauSo(b)}y=${vt(c)}\\\\${vt(a2)}x${dauSo(b2)}y=${vt(c2)}\\end{cases}`)}</div>`;
        h += `<p>${tex(`D=ab'-a'b=${vt(D0)},\\quad D_x=cb'-c'b=${vt(Dx)},\\quad D_y=ac'-a'c=${vt(Dy)}`)}</p>`;
        if (D0) h += `<p>${tex('D\\ne0')}: hệ có nghiệm duy nhất ${tex(`x=\\dfrac{D_x}{D}=${v(Dx, D0)},\\quad y=\\dfrac{D_y}{D}=${v(Dy, D0)}`)}.</p><p class="phu">Ở lớp 9 trình bày bằng phương pháp thế hoặc cộng đại số; định thức dùng để kiểm tra nhanh.</p>`;
        else h += `<p>${tex('D=0')}: ${Dx || Dy ? 'hệ <b>vô nghiệm</b> (hai đường thẳng song song).' : 'hệ có <b>vô số nghiệm</b> (hai đường thẳng trùng nhau).'}</p>`;
        k.innerHTML = h;
      });
    },
  };

  // ================================================================ 5. GIẢI TAM GIÁC
  CC.tamgiac = {
    ten: 'Giải tam giác', cd: 'hp', mo: 'Biết 3 cạnh, hoặc 2 cạnh và góc xen giữa: tính góc, diện tích (Heron), R, r, đường cao, trung tuyến',
    html: () => `<div class="cc-nut" id="tg-k"><button class="chip on" data-k="ccc">Ba cạnh</button><button class="chip" data-k="cgc">Hai cạnh + góc xen giữa</button><button class="chip" data-k="vuong">Tam giác vuông</button></div><div id="tg-o"></div><div class="cc-2cot"><div class="cc-hinh" id="tg-h"></div><div id="tg-kq" class="cc-kq"></div></div>`,
    chay(g) {
      let k = 'ccc';
      const dung = () => {
        $(g, '#tg-o').innerHTML = k === 'ccc' ? `<div class="hang">${o('t-a', 'a = BC', 7)}${o('t-b', 'b = CA', 5)}${o('t-c', 'c = AB', 6)}</div>`
          : k === 'cgc' ? `<div class="hang">${o('t-b', 'b = CA', 5)}${o('t-c', 'c = AB', 6)}${o('t-A', 'Góc A (độ)', 60)}</div>`
            : `<div class="hang">${o('t-b', 'AC (góc vuông)', 3)}${o('t-c', 'AB (góc vuông)', 4)}</div>`;
        nghe($(g, '#tg-o'), tinh);
      };
      const tinh = () => {
        let a, b = so($(g, '#t-b').value), c = so($(g, '#t-c').value);
        if (k === 'ccc') a = so($(g, '#t-a').value);
        else if (k === 'cgc') { const A = so($(g, '#t-A').value) * Math.PI / 180; a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A)); }
        else a = Math.sqrt(b * b + c * c);
        const kq = $(g, '#tg-kq');
        if (![a, b, c].every((x) => x > 0)) { kq.textContent = 'Các cạnh phải dương.'; $(g, '#tg-h').innerHTML = ''; return; }
        if (a >= b + c || b >= a + c || c >= a + b) { kq.innerHTML = '<span class="loi">Ba độ dài không thỏa bất đẳng thức tam giác — không tạo thành tam giác.</span>'; $(g, '#tg-h').innerHTML = ''; return; }
        const A = Math.acos((b * b + c * c - a * a) / (2 * b * c)), B = Math.acos((a * a + c * c - b * b) / (2 * a * c)), Cg = Math.PI - A - B;
        const p = (a + b + c) / 2, S0 = Math.sqrt(p * (p - a) * (p - b) * (p - c)), R = a * b * c / (4 * S0), r = S0 / p;
        const dg = (x) => vt(x * 180 / Math.PI, 2) + '^\\circ';
        const loai = Math.abs(A - Math.PI / 2) < 1e-9 || Math.abs(B - Math.PI / 2) < 1e-9 || Math.abs(Cg - Math.PI / 2) < 1e-9 ? 'vuông' : Math.max(A, B, Cg) > Math.PI / 2 ? 'tù' : 'nhọn';
        kq.innerHTML = `${k === 'cgc' ? `<p>Định lý côsin: ${tex(`a^2=b^2+c^2-2bc\\cos A\\Rightarrow a\\approx${vt(a)}`)}</p>` : ''}${k === 'vuong' ? `<p>Pythagore: ${tex(`BC=\\sqrt{AB^2+AC^2}=\\sqrt{${vt(c * c)}+${vt(b * b)}}\\approx${vt(a)}`)}</p>` : ''}
          <table class="bang nho"><tbody>
          <tr><td>Góc</td><td>${tex(`\\hat A\\approx${dg(A)},\\ \\hat B\\approx${dg(B)},\\ \\hat C\\approx${dg(Cg)}`)}</td></tr>
          <tr><td>Loại</td><td>Tam giác ${loai}${a === b && b === c ? ', đều' : a === b || b === c || a === c ? ', cân' : ''}</td></tr>
          <tr><td>Nửa chu vi</td><td>${tex('p=' + vt(p))}</td></tr>
          <tr><td>Diện tích (Heron)</td><td>${tex(`S=\\sqrt{p(p-a)(p-b)(p-c)}\\approx${vt(S0)}`)}</td></tr>
          <tr><td>Bán kính ngoại tiếp</td><td>${tex(`R=\\dfrac{abc}{4S}\\approx${vt(R)}`)}</td></tr>
          <tr><td>Bán kính nội tiếp</td><td>${tex(`r=\\dfrac Sp\\approx${vt(r)}`)}</td></tr>
          <tr><td>Đường cao</td><td>${tex(`h_a\\approx${vt(2 * S0 / a)},\\ h_b\\approx${vt(2 * S0 / b)},\\ h_c\\approx${vt(2 * S0 / c)}`)}</td></tr>
          <tr><td>Trung tuyến</td><td>${tex(`m_a=\\tfrac12\\sqrt{2b^2+2c^2-a^2}\\approx${vt(Math.sqrt(2 * b * b + 2 * c * c - a * a) / 2)}`)}</td></tr>
          </tbody></table>`;
        // hình theo tỉ lệ
        const Bp = { x: 0, y: 0 }, Cp = { x: a, y: 0 }, Ap = { x: c * Math.cos(B), y: c * Math.sin(B) };
        const xs = [0, a, Ap.x], ys = [0, Ap.y], w = Math.max(...xs) - Math.min(...xs), hh = Math.max(...ys), sc = Math.min(260 / w, 170 / hh), ox = 30 - Math.min(...xs) * sc;
        const T2 = (p) => HINH._.P(ox + p.x * sc, 200 - p.y * sc);
        const { PG, T, P, CG, S } = HINH._;
        const A2 = T2(Ap), B2 = T2(Bp), C2 = T2(Cp);
        $(g, '#tg-h').innerHTML = S(330, 220, PG([A2, B2, C2], 'f') + CG(B2, A2, C2, 16) + CG(C2, B2, A2, 18) + CG(A2, C2, B2, 18) + T(A2, 'A', -4, -8, 'ten') + T(B2, 'B', -14, 6, 'ten') + T(C2, 'C', 6, 6, 'ten') + T(P((B2.x + C2.x) / 2, 200), 'a = ' + vn(a, 2), -16, 16, 'canh'));
      };
      $$(g, '#tg-k .chip').forEach((b) => b.addEventListener('click', () => { k = b.dataset.k; $$(g, '#tg-k .chip').forEach((x) => x.classList.toggle('on', x === b)); dung(); }));
      dung();
    },
  };

  // ================================================================ 6. ƯCLN – BCNN – THỪA SỐ NGUYÊN TỐ
  const thuaSo = (n) => { const r = []; for (let p = 2; p * p <= n; p++) while (n % p === 0) { r.push(p); n /= p; } if (n > 1) r.push(n); return r; };
  const luyThua = (fs) => { const m = {}; fs.forEach((p) => { m[p] = (m[p] || 0) + 1; }); return m; };
  const viet = (m) => Object.keys(m).map((p) => (m[p] > 1 ? `${p}^{${m[p]}}` : p)).join('\\cdot ') || '1';
  CC.ucln = {
    ten: 'ƯCLN – BCNN – Số nguyên tố', cd: 'so', mo: 'Phân tích ra thừa số nguyên tố, tìm ƯCLN, BCNN, tập ước và kiểm tra số nguyên tố',
    html: () => `<label class="o rong"><span>Nhập các số tự nhiên (cách nhau bởi dấu phẩy hoặc dấu cách)</span><input id="u-s" type="text" value="84, 120, 180" inputmode="numeric"></label><div id="u-kq" class="cc-kq loigiai"></div>`,
    chay(g) {
      nghe(g, () => {
        const ds = $(g, '#u-s').value.split(/[\s,;]+/).map((x) => parseInt(x, 10)).filter((x) => x > 0 && x < 1e12);
        const k = $(g, '#u-kq'); if (!ds.length) { k.textContent = 'Nhập ít nhất một số.'; return; }
        let h = '<p><b>Phân tích ra thừa số nguyên tố</b></p><ul class="ds">';
        const ms = ds.map((n) => { const m = luyThua(thuaSo(n)); h += `<li>${tex(n + '=' + (n === 1 ? '1' : viet(m)))}${thuaSo(n).length === 1 && n > 1 ? ' — <b>số nguyên tố</b>' : ''}</li>`; return m; });
        h += '</ul>';
        if (ds.length === 1) {
          const n = ds[0], u = []; if (n <= 1e7) for (let i = 1; i * i <= n; i++) if (n % i === 0) { u.push(i); if (i * i !== n) u.push(n / i); }
          u.sort((x, y) => x - y);
          const m = ms[0], soU = Object.values(m).reduce((s, e) => s * (e + 1), 1);
          h += `<p>Số ước: ${tex(Object.values(m).map((e) => `(${e}+1)`).join('') + '=' + soU)}${u.length ? `: ${tex('\\{' + u.join(';\\ ') + '\\}')}` : ''}</p>`;
        } else {
          const tatCa = [...new Set(ms.flatMap((m) => Object.keys(m)))].map(Number).sort((a, b) => a - b);
          const ucm = {}, bcm = {};
          tatCa.forEach((p) => { const e = ms.map((m) => m[p] || 0); if (Math.min(...e)) ucm[p] = Math.min(...e); bcm[p] = Math.max(...e); });
          const U = ds.reduce((a, b) => gcd(a, b)), B = ds.reduce((a, b) => a / gcd(a, b) * b);
          h += `<p><b>ƯCLN</b> = tích các thừa số <b>chung</b>, lấy số mũ <b>nhỏ nhất</b>: ${tex(`\\text{ƯCLN}=${viet(ucm)}=${U}`)}</p>`;
          h += `<p><b>BCNN</b> = tích các thừa số <b>chung và riêng</b>, lấy số mũ <b>lớn nhất</b>: ${tex(`\\text{BCNN}=${viet(bcm)}=${B}`)}</p>`;
          if (ds.length === 2) h += `<p class="phu">Kiểm tra: ${tex(`\\text{ƯCLN}\\cdot\\text{BCNN}=${U}\\cdot${B}=${U * B}=${ds[0]}\\cdot${ds[1]}`)}</p>`;
          if (U === 1) h += `<p class="meo">Các số đã cho <b>nguyên tố cùng nhau</b>.</p>`;
        }
        k.innerHTML = h;
      });
    },
  };

  // ================================================================ 7. TỔ HỢP – NHỊ THỨC NEWTON
  const gt = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
  CC.tohop = {
    ten: 'Hoán vị – Chỉnh hợp – Tổ hợp', cd: 'xs', mo: 'Tính n!, Aₙᵏ, Cₙᵏ chính xác (số lớn) và tam giác Pascal, khai triển nhị thức Newton',
    html: () => `<div class="hang">${o('th-n', 'n', 10)}${o('th-k', 'k', 3)}</div><div id="th-kq" class="cc-kq"></div><div id="th-pc"></div>`,
    chay(g) {
      nghe(g, () => {
        const n = parseInt($(g, '#th-n').value, 10), k = parseInt($(g, '#th-k').value, 10), kq = $(g, '#th-kq');
        if (!(n >= 0 && n <= 200 && k >= 0)) { kq.textContent = 'Nhập 0 ≤ n ≤ 200, k ≥ 0.'; return; }
        if (k > n) { kq.innerHTML = 'Cần k ≤ n.'; return; }
        const P = gt(n), A = gt(n) / gt(n - k), Cn = A / gt(k);
        kq.innerHTML = `<table class="bang nho"><tbody>
          <tr><td>Hoán vị</td><td>${tex(`P_{${n}}=${n}!`)}</td><td class="so">${P.toLocaleString('vi-VN')}</td></tr>
          <tr><td>Chỉnh hợp (có thứ tự)</td><td>${tex(`A_{${n}}^{${k}}=\\dfrac{${n}!}{(${n}-${k})!}`)}</td><td class="so">${A.toLocaleString('vi-VN')}</td></tr>
          <tr><td>Tổ hợp (không thứ tự)</td><td>${tex(`C_{${n}}^{${k}}=\\dfrac{${n}!}{${k}!\\,(${n}-${k})!}`)}</td><td class="so">${Cn.toLocaleString('vi-VN')}</td></tr></tbody></table>
          <p class="phu">Chọn ra ${k} phần tử từ ${n} phần tử: <b>có sắp thứ tự</b> → chỉnh hợp; <b>không quan tâm thứ tự</b> → tổ hợp.</p>`;
        if (n <= 12) {
          let h = '<p><b>Tam giác Pascal</b> (hàng n là các hệ số khai triển (a + b)ⁿ)</p><div class="pascal">';
          for (let i = 0; i <= n; i++) { h += '<div>'; for (let j = 0; j <= i; j++) h += `<span class="${i === n && j === k ? 'on' : ''}">${gt(i) / gt(j) / gt(i - j)}</span>`; h += '</div>'; }
          const kt = []; for (let j = 0; j <= n; j++) { const c = gt(n) / gt(j) / gt(n - j); const ha = n - j, hb = j; kt.push(`${c === 1n ? '' : c}${ha ? 'a' + (ha > 1 ? `^{${ha}}` : '') : ''}${hb ? 'b' + (hb > 1 ? `^{${hb}}` : '') : ''}` || '1'); }
          h += `</div><div class="ct-dong">${tex(`(a+b)^{${n}}=` + kt.join('+'), true)}</div>`;
          $(g, '#th-pc').innerHTML = h;
        } else $(g, '#th-pc').innerHTML = '';
      });
    },
  };

  // ================================================================ 8. THỐNG KÊ MẪU SỐ LIỆU
  const tuPhanVi = (a) => {
    // theo SGK Kết nối tri thức lớp 10: Q2 = trung vị; Q1 = trung vị nửa dưới, Q3 = trung vị nửa trên (không tính Q2 khi n lẻ)
    const tv = (x) => { const n = x.length; return n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2; };
    const n = a.length, q2 = tv(a);
    const duoi = a.slice(0, Math.floor(n / 2)), tren = a.slice(Math.ceil(n / 2));
    return [duoi.length ? tv(duoi) : a[0], q2, tren.length ? tv(tren) : a[n - 1]];
  };
  CC.thongke = {
    ten: 'Tính các số đặc trưng', cd: 'tk', mo: 'Nhập mẫu số liệu: trung bình, trung vị, mốt, tứ phân vị, phương sai, độ lệch chuẩn, giá trị bất thường',
    html: () => `<label class="o rong"><span>Mẫu số liệu (cách nhau bởi dấu cách hoặc dấu chấm phẩy; dùng dấu phẩy hoặc chấm cho số thập phân)</span><textarea id="tk-s" rows="3">7 8 6 9 8 10 5 8 7 9 6 8</textarea></label><div class="cc-2cot"><div id="tk-kq" class="cc-kq"></div><div class="cc-hinh" id="tk-h"></div></div>`,
    chay(g) {
      nghe(g, () => {
        const a = $(g, '#tk-s').value.split(/[\s;]+/).map((x) => so(x)).filter(isFinite).sort((x, y) => x - y);
        const k = $(g, '#tk-kq');
        if (a.length < 2) { k.textContent = 'Nhập ít nhất 2 số liệu.'; $(g, '#tk-h').innerHTML = ''; return; }
        const n = a.length, tb = a.reduce((s, x) => s + x, 0) / n;
        const ps = a.reduce((s, x) => s + (x - tb) ** 2, 0) / n;
        const [q1, q2, q3] = tuPhanVi(a), iqr = q3 - q1;
        const ts = {}; a.forEach((x) => { ts[x] = (ts[x] || 0) + 1; });
        const mx = Math.max(...Object.values(ts)), mot = Object.keys(ts).filter((x) => ts[x] === mx).map(Number);
        const bt = a.filter((x) => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr);
        k.innerHTML = `<p class="phu">Đã sắp xếp (n = ${n}): ${a.map((x) => vn(x)).join('; ')}</p><table class="bang nho"><tbody>
          <tr><td>Số trung bình</td><td>${tex('\\bar x=\\dfrac{\\sum x_i}{n}\\approx' + vt(tb))}</td></tr>
          <tr><td>Trung vị</td><td>${tex('M_e=' + vt(q2))}</td></tr>
          <tr><td>Mốt</td><td>${mx === 1 ? 'Mỗi giá trị xuất hiện 1 lần — không có mốt rõ ràng' : tex('M_o=' + mot.map((x) => vt(x)).join(';\\ ')) + ` (xuất hiện ${mx} lần)`}</td></tr>
          <tr><td>Tứ phân vị</td><td>${tex(`Q_1=${vt(q1)},\\ Q_2=${vt(q2)},\\ Q_3=${vt(q3)}`)}</td></tr>
          <tr><td>Khoảng biến thiên</td><td>${tex(`R=x_{\\max}-x_{\\min}=${vt(a[n - 1] - a[0])}`)}</td></tr>
          <tr><td>Khoảng tứ phân vị</td><td>${tex(`\\Delta_Q=Q_3-Q_1=${vt(iqr)}`)}</td></tr>
          <tr><td>Phương sai</td><td>${tex(`s^2=\\dfrac1n\\sum(x_i-\\bar x)^2\\approx${vt(ps)}`)}</td></tr>
          <tr><td>Độ lệch chuẩn</td><td>${tex(`s=\\sqrt{s^2}\\approx${vt(Math.sqrt(ps))}`)}</td></tr>
          <tr><td>Giá trị bất thường</td><td>${bt.length ? bt.map((x) => vn(x)).join('; ') : 'không có'} <span class="phu">(ngoài ${tex('[Q_1-1{,}5\\Delta_Q;\\ Q_3+1{,}5\\Delta_Q]')})</span></td></tr></tbody></table>`;
        const ks = Object.keys(ts).map(Number).sort((x, y) => x - y);
        $(g, '#tk-h').innerHTML = ks.length <= 14 ? '<p class="phu">Biểu đồ tần số</p>' + HINH.bdcot(ks.map((x) => vn(x, 2) + ':' + ts[x]).join(',')) : '';
      });
    },
  };

  // ================================================================ 9. KHỐI HÌNH
  const KHOI = {
    hop: { ten: 'Hình hộp chữ nhật', o: [['a', 'Dài a', 5], ['b', 'Rộng b', 4], ['c', 'Cao c', 3]], h: 'hop', t: (v) => [['S_{xq}=2(a+b)c', 2 * (v.a + v.b) * v.c], ['S_{tp}=2(ab+bc+ca)', 2 * (v.a * v.b + v.b * v.c + v.c * v.a)], ['V=abc', v.a * v.b * v.c], ['d=\\sqrt{a^2+b^2+c^2}', Math.sqrt(v.a * v.a + v.b * v.b + v.c * v.c)]] },
    lp: { ten: 'Hình lập phương', o: [['a', 'Cạnh a', 4]], h: 'lapphuong', t: (v) => [['S_{xq}=4a^2', 4 * v.a * v.a], ['S_{tp}=6a^2', 6 * v.a * v.a], ['V=a^3', v.a ** 3], ['d=a\\sqrt3', v.a * Math.sqrt(3)]] },
    lt: { ten: 'Lăng trụ đứng', o: [['C', 'Chu vi đáy', 12], ['S', 'Diện tích đáy', 6], ['h', 'Chiều cao h', 10]], h: 'langtru', t: (v) => [['S_{xq}=C_{đáy}\\cdot h', v.C * v.h], ['S_{tp}=S_{xq}+2S_{đáy}', v.C * v.h + 2 * v.S], ['V=S_{đáy}\\cdot h', v.S * v.h]] },
    chop: { ten: 'Hình chóp tứ giác đều', o: [['a', 'Cạnh đáy a', 6], ['h', 'Chiều cao h', 4]], h: 'chop', t: (v) => { const d = Math.sqrt(v.h * v.h + v.a * v.a / 4); return [['d=\\sqrt{h^2+\\left(\\tfrac a2\\right)^2}\\ (\\text{trung đoạn})', d], ['S_{xq}=\\tfrac12C_{đáy}\\cdot d=2ad', 2 * v.a * d], ['S_{tp}=S_{xq}+a^2', 2 * v.a * d + v.a * v.a], ['V=\\tfrac13a^2h', v.a * v.a * v.h / 3], ['\\text{cạnh bên}=\\sqrt{h^2+\\tfrac{a^2}{2}}', Math.sqrt(v.h * v.h + v.a * v.a / 2)]]; } },
    tru: { ten: 'Hình trụ', o: [['r', 'Bán kính r', 3], ['h', 'Chiều cao h', 5]], h: 'tru', t: (v) => [['S_{xq}=2\\pi rh', 2 * Math.PI * v.r * v.h], ['S_{tp}=2\\pi rh+2\\pi r^2', 2 * Math.PI * v.r * (v.h + v.r)], ['V=\\pi r^2h', Math.PI * v.r * v.r * v.h]] },
    non: { ten: 'Hình nón', o: [['r', 'Bán kính r', 3], ['h', 'Chiều cao h', 4]], h: 'non', t: (v) => { const l = Math.hypot(v.r, v.h); return [['l=\\sqrt{r^2+h^2}', l], ['S_{xq}=\\pi rl', Math.PI * v.r * l], ['S_{tp}=\\pi rl+\\pi r^2', Math.PI * v.r * (l + v.r)], ['V=\\tfrac13\\pi r^2h', Math.PI * v.r * v.r * v.h / 3]]; } },
    nc: { ten: 'Hình nón cụt', o: [['R', 'Bán kính đáy lớn R', 5], ['r', 'Bán kính đáy nhỏ r', 2], ['h', 'Chiều cao h', 4]], h: 'noncut', t: (v) => { const l = Math.hypot(v.R - v.r, v.h); return [['l=\\sqrt{h^2+(R-r)^2}', l], ['S_{xq}=\\pi(R+r)l', Math.PI * (v.R + v.r) * l], ['V=\\tfrac13\\pi h(R^2+Rr+r^2)', Math.PI * v.h * (v.R * v.R + v.R * v.r + v.r * v.r) / 3]]; } },
    cau: { ten: 'Hình cầu', o: [['R', 'Bán kính R', 3]], h: 'cau', t: (v) => [['S=4\\pi R^2', 4 * Math.PI * v.R * v.R], ['V=\\tfrac43\\pi R^3', 4 / 3 * Math.PI * v.R ** 3]] },
    td: { ten: 'Tứ diện đều', o: [['a', 'Cạnh a', 6]], h: 'tudien', t: (v) => [['h=\\dfrac{a\\sqrt6}{3}', v.a * Math.sqrt(6) / 3], ['S_{tp}=a^2\\sqrt3', v.a * v.a * Math.sqrt(3)], ['V=\\dfrac{a^3\\sqrt2}{12}', v.a ** 3 * Math.sqrt(2) / 12]] },
  };
  CC.khoi = {
    ten: 'Diện tích & thể tích các khối', cd: 'kg', mo: 'Hộp chữ nhật, lập phương, lăng trụ, chóp đều, trụ, nón, nón cụt, cầu, tứ diện đều',
    html: () => `<div class="cc-nut" id="kh-k">${Object.entries(KHOI).map(([k, v], i) => `<button class="chip${i ? '' : ' on'}" data-k="${k}">${v.ten}</button>`).join('')}</div><div class="cc-2cot"><div class="cc-hinh" id="kh-h"></div><div><div id="kh-o" class="hang"></div><div id="kh-kq" class="cc-kq"></div></div></div>`,
    chay(g) {
      let k = 'hop';
      const dung = () => { const kh = KHOI[k]; $(g, '#kh-o').innerHTML = kh.o.map(([id, n, v]) => o('kh-' + id, n, v)).join(''); $(g, '#kh-h').innerHTML = HINH[kh.h](); nghe($(g, '#kh-o'), tinh); };
      const tinh = () => { const kh = KHOI[k], v = {}; kh.o.forEach(([id]) => { v[id] = so($(g, '#kh-' + id).value); }); if (!Object.values(v).every((x) => x > 0)) { $(g, '#kh-kq').textContent = 'Các kích thước phải dương.'; return; } $(g, '#kh-kq').innerHTML = '<table class="bang nho"><tbody>' + kh.t(v).map(([t, x]) => `<tr><td>${tex(t)}</td><td class="so">≈ ${vn(x)}</td></tr>`).join('') + '</tbody></table><p class="phu">Lấy π ≈ 3,14159. Đơn vị diện tích là đơn vị độ dài bình phương, thể tích là lập phương.</p>'; };
      $$(g, '#kh-k .chip').forEach((b) => b.addEventListener('click', () => { k = b.dataset.k; $$(g, '#kh-k .chip').forEach((x) => x.classList.toggle('on', x === b)); dung(); }));
      dung();
    },
  };

  // ================================================================ 10. ĐỔI ĐƠN VỊ
  const DV = {
    'Độ dài': { km: 1000, hm: 100, dam: 10, m: 1, dm: 0.1, cm: 0.01, mm: 0.001 },
    'Diện tích': { 'km²': 1e6, ha: 1e4, 'a (sào ~ 100 m²)': 100, 'm²': 1, 'dm²': 0.01, 'cm²': 1e-4, 'mm²': 1e-6 },
    'Thể tích': { 'm³': 1, 'dm³ = lít': 1e-3, 'cm³ = ml': 1e-6, 'mm³': 1e-9 },
    'Khối lượng': { 'tấn': 1000, 'tạ': 100, 'yến': 10, kg: 1, hg: 0.1, dag: 0.01, g: 0.001 },
    'Thời gian': { 'ngày': 86400, 'giờ': 3600, 'phút': 60, 'giây': 1 },
    'Vận tốc': { 'km/h': 1 / 3.6, 'm/s': 1, 'm/phút': 1 / 60 },
    'Góc': { 'độ': Math.PI / 180, 'radian': 1, 'phút (′)': Math.PI / 10800, 'giây (″)': Math.PI / 648000 },
  };
  CC.doidv = {
    ten: 'Đổi đơn vị & độ ↔ radian', cd: 'tt', mo: 'Độ dài, diện tích, thể tích, khối lượng, thời gian, vận tốc, góc',
    html: () => `<div class="cc-nut" id="dv-k">${Object.keys(DV).map((k, i) => `<button class="chip${i ? '' : ' on'}" data-k="${k}">${k}</button>`).join('')}</div><div class="hang">${o('dv-v', 'Giá trị', 1)}<label class="o"><span>Đơn vị</span><select id="dv-d"></select></label></div><div id="dv-kq" class="cc-kq"></div>`,
    chay(g) {
      let k = 'Độ dài';
      const dung = () => { $(g, '#dv-d').innerHTML = Object.keys(DV[k]).map((d) => `<option>${d}</option>`).join(''); tinh(); };
      const tinh = () => { const v = so($(g, '#dv-v').value), d = $(g, '#dv-d').value, goc = v * DV[k][d]; if (!isFinite(v)) { $(g, '#dv-kq').textContent = ''; return; } $(g, '#dv-kq').innerHTML = '<table class="bang nho"><tbody>' + Object.entries(DV[k]).map(([t, h]) => `<tr${t === d ? ' class="on"' : ''}><td>${t}</td><td class="so">${(goc / h).toLocaleString('vi-VN', { maximumSignificantDigits: 10 })}</td></tr>`).join('') + '</tbody></table>' + (k === 'Góc' ? `<p class="phu">${tex('180^\\circ=\\pi\\ \\text{rad};\\quad 1\\ \\text{rad}\\approx57^\\circ17\'45\'\'')}</p>` : k === 'Độ dài' || k === 'Khối lượng' ? '<p class="phu">Mỗi đơn vị gấp 10 lần đơn vị liền sau.</p>' : k === 'Diện tích' ? '<p class="phu">Mỗi đơn vị diện tích gấp 100 lần đơn vị liền sau.</p>' : ''); };
      $(g, '#dv-v').addEventListener('input', tinh); $(g, '#dv-d').addEventListener('change', tinh);
      $$(g, '#dv-k .chip').forEach((b) => b.addEventListener('click', () => { k = b.dataset.k; $$(g, '#dv-k .chip').forEach((x) => x.classList.toggle('on', x === b)); dung(); }));
      dung();
    },
  };

  // ================================================================ 11. LÃI SUẤT
  CC.laisuat = {
    ten: 'Lãi đơn – lãi kép – gửi góp', cd: 'tt', mo: 'Tính số tiền nhận được theo kì hạn, so sánh lãi đơn và lãi kép',
    html: () => `<div class="hang">${o('ls-a', 'Tiền gốc A (triệu)', 100)}${o('ls-r', 'Lãi suất mỗi kì r (%)', 6)}${o('ls-n', 'Số kì n', 10)}${o('ls-g', 'Gửi thêm mỗi kì (triệu)', 0)}</div><div class="cc-2cot"><div id="ls-kq" class="cc-kq"></div><div class="cc-hinh" id="ls-h"></div></div>`,
    chay(g) {
      nghe(g, () => {
        const A = so($(g, '#ls-a').value), r = so($(g, '#ls-r').value) / 100, n = Math.round(so($(g, '#ls-n').value)), m = so($(g, '#ls-g').value) || 0;
        if (!(A >= 0 && r >= 0 && n >= 0 && n <= 600)) { $(g, '#ls-kq').textContent = 'Kiểm tra lại số liệu.'; return; }
        const don = A * (1 + n * r), kep = A * (1 + r) ** n, gop = m ? m * ((1 + r) ** n - 1) / (r || 1e-12) * (1 + r) : 0;
        $(g, '#ls-kq').innerHTML = `<table class="bang nho"><tbody><tr><td>Lãi đơn</td><td>${tex('T=A(1+nr)')}</td><td class="so">${vn(don, 3)}</td></tr><tr><td>Lãi kép</td><td>${tex('T=A(1+r)^n')}</td><td class="so">${vn(kep, 3)}</td></tr>${m ? `<tr><td>Gửi góp đầu mỗi kì</td><td>${tex('T=m\\dfrac{(1+r)^n-1}{r}(1+r)')}</td><td class="so">${vn(gop, 3)}</td></tr><tr><td>Tổng (gốc + góp)</td><td></td><td class="so">${vn(kep + gop, 3)}</td></tr>` : ''}</tbody></table><p class="phu">Lãi kép hơn lãi đơn ${vn(kep - don, 3)} triệu sau ${n} kì. Thời gian để tiền gấp đôi với lãi kép: ${tex('n=\\log_{1+r}2\\approx' + vt(Math.log(2) / Math.log(1 + r), 2))} kì.</p>`;
        $(g, '#ls-h').innerHTML = n > 0 && n <= 200 ? HINH.veDoThi([{ f: (x) => A * (1 + x * r), nhan: 'lãi đơn' }, { f: (x) => A * (1 + r) ** x, nhan: 'lãi kép' }], { x0: 0, x1: n, y0: 0, y1: Math.max(kep, don) * 1.15, luoi: false, w: 340, h: 220 }) : '';
      });
    },
  };

  // ================================================================ 12. TỌA ĐỘ OXY
  CC.oxy = {
    ten: 'Tọa độ trong mặt phẳng Oxy', cd: 'vt', mo: 'Từ tọa độ 3 điểm A, B, C: độ dài, trung điểm, trọng tâm, phương trình đường thẳng, diện tích, góc',
    html: () => `<div class="hang">${o('x-ax', 'x<sub>A</sub>', 1)}${o('x-ay', 'y<sub>A</sub>', 2)}${o('x-bx', 'x<sub>B</sub>', 5)}${o('x-by', 'y<sub>B</sub>', -1)}${o('x-cx', 'x<sub>C</sub>', 4)}${o('x-cy', 'y<sub>C</sub>', 4)}</div><div class="cc-2cot"><div id="x-kq" class="cc-kq"></div><div class="cc-hinh" id="x-h"></div></div>`,
    chay(g) {
      nghe(g, () => {
        const v = {}; ['ax', 'ay', 'bx', 'by', 'cx', 'cy'].forEach((k) => { v[k] = so($(g, '#x-' + k).value); });
        if (!Object.values(v).every(isFinite)) return;
        const ab = [v.bx - v.ax, v.by - v.ay], ac = [v.cx - v.ax, v.cy - v.ay];
        const AB = Math.hypot(...ab), S0 = Math.abs(ab[0] * ac[1] - ab[1] * ac[0]) / 2;
        const a = -ab[1], b = ab[0], c = -(a * v.ax + b * v.ay);
        const cosA = (ab[0] * ac[0] + ab[1] * ac[1]) / (AB * Math.hypot(...ac));
        const nguyen = Object.values(v).every(Number.isInteger);
        const g0 = nguyen ? gcd(gcd(a, b), c) || 1 : 1;
        $(g, '#x-kq').innerHTML = `<table class="bang nho"><tbody>
          <tr><td>${tex('\\overrightarrow{AB}')}</td><td>${tex(`(${vt(ab[0])};${vt(ab[1])})`)}</td></tr>
          <tr><td>Độ dài AB</td><td>${tex(`\\sqrt{${vt(ab[0])}^2+${vt(ab[1])}^2}${nguyen ? '=' + (canDep(ab[0] ** 2 + ab[1] ** 2) || '') : ''}\\approx${vt(AB)}`)}</td></tr>
          <tr><td>Trung điểm AB</td><td>${tex(`I\\left(${vt((v.ax + v.bx) / 2)};${vt((v.ay + v.by) / 2)}\\right)`)}</td></tr>
          <tr><td>Đường thẳng AB</td><td>${tex(`${vt(a / g0)}x${dauSo(b / g0)}y${dauSo(c / g0)}=0`)}</td></tr>
          <tr><td>Trọng tâm △ABC</td><td>${tex(`G\\left(${vt((v.ax + v.bx + v.cx) / 3)};${vt((v.ay + v.by + v.cy) / 3)}\\right)`)}</td></tr>
          <tr><td>Diện tích △ABC</td><td>${S0 ? tex(`S=\\tfrac12|x_{AB}y_{AC}-x_{AC}y_{AB}|=${vt(S0)}`) : 'A, B, C thẳng hàng'}</td></tr>
          <tr><td>Góc BAC</td><td>${S0 ? tex(`\\cos A=\\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB\\cdot AC}\\approx${vt(cosA)}\\Rightarrow \\hat A\\approx${vt(Math.acos(cosA) * 180 / Math.PI, 2)}^\\circ`) : '—'}</td></tr>
          <tr><td>Khoảng cách C → AB</td><td>${tex(`d=\\dfrac{|ax_C+by_C+c|}{\\sqrt{a^2+b^2}}\\approx${vt(Math.abs(a * v.cx + b * v.cy + c) / Math.hypot(a, b))}`)}</td></tr></tbody></table>`;
        const xs = [v.ax, v.bx, v.cx], ys = [v.ay, v.by, v.cy];
        const x0 = Math.min(0, ...xs) - 1, x1 = Math.max(0, ...xs) + 1, y0 = Math.min(0, ...ys) - 1, y1 = Math.max(0, ...ys) + 1;
        let s = HINH.veDoThi([], { x0, x1, y0, y1, w: 340, h: 280, diem: [[v.ax, v.ay, 'A'], [v.bx, v.by, 'B'], [v.cx, v.cy, 'C']] });
        const X = (x) => 14 + (x - x0) / (x1 - x0) * 312, Y = (y) => 266 - (y - y0) / (y1 - y0) * 252;
        s = s.replace('</svg>', `<polygon points="${X(v.ax)},${Y(v.ay)} ${X(v.bx)},${Y(v.by)} ${X(v.cx)},${Y(v.cy)}" class="f s"/></svg>`);
        $(g, '#x-h').innerHTML = s;
      });
    },
  };

  // ================================================================ 13. PHÂN SỐ
  CC.phanso = {
    ten: 'Máy tính phân số', cd: 'so', mo: 'Cộng, trừ, nhân, chia hai phân số; rút gọn về tối giản, đổi ra hỗn số và số thập phân',
    html: () => `<div class="hang">${o('f-a', 'Tử 1', 3)}${o('f-b', 'Mẫu 1', 4)}<label class="o"><span>Phép tính</span><select id="f-op"><option>+</option><option>−</option><option>×</option><option>:</option></select></label>${o('f-c', 'Tử 2', 5)}${o('f-d', 'Mẫu 2', 6)}</div><div id="f-kq" class="cc-kq loigiai"></div>`,
    chay(g) {
      nghe(g, () => {
        const [a, b, c, d] = ['a', 'b', 'c', 'd'].map((k) => parseInt($(g, '#f-' + k).value, 10)), op = $(g, '#f-op').value, k = $(g, '#f-kq');
        if (![a, b, c, d].every(Number.isInteger) || !b || !d) { k.textContent = 'Nhập số nguyên, mẫu khác 0.'; return; }
        let t, m, buoc;
        const f = (x, y) => `\\dfrac{${x}}{${y}}`;
        if (op === '+' || op === '−') { const bc = b / gcd(b, d) * d; const s = op === '+' ? 1 : -1; t = a * (bc / b) + s * c * (bc / d); m = bc; buoc = `${f(a, b)}${op === '+' ? '+' : '-'}${f(c, d)}=${f(a * (bc / b), bc)}${op === '+' ? '+' : '-'}${f(c * (bc / d), bc)}=${f(t, m)}`; }
        else if (op === '×') { t = a * c; m = b * d; buoc = `${f(a, b)}\\cdot${f(c, d)}=${f(a + '\\cdot' + c, b + '\\cdot' + d)}=${f(t, m)}`; }
        else { if (!c) { k.textContent = 'Không chia cho 0.'; return; } t = a * d; m = b * c; buoc = `${f(a, b)}:${f(c, d)}=${f(a, b)}\\cdot${f(d, c)}=${f(t, m)}`; }
        const kq = phanSo(t, m); let h = `<div class="ct-dong">${tex(buoc + (kq !== f(t, m) ? '=' + kq : ''), true)}</div>`;
        const gg = gcd(t, m); if (gg > 1) h += `<p>Rút gọn: chia cả tử và mẫu cho ƯCLN = ${gg}.</p>`;
        const T0 = t / gg * Math.sign(m), M0 = Math.abs(m / gg);
        if (Math.abs(T0) > M0 && M0 > 1) h += `<p>Hỗn số: ${tex((T0 < 0 ? '-' : '') + Math.floor(Math.abs(T0) / M0) + f(Math.abs(T0) % M0, M0))}</p>`;
        h += `<p>Số thập phân: ${tex('\\approx' + vt(t / m, 6))}</p>`;
        k.innerHTML = h;
      });
    },
  };

  // ================================================================ 14. CĂN BẬC HAI
  CC.canbac = {
    ten: 'Rút gọn căn bậc hai', cd: 'so', mo: 'Đưa thừa số ra ngoài dấu căn: √n = a√b, tính gần đúng căn bậc hai, căn bậc ba',
    html: () => `<div class="hang">${o('cb-n', 'Số n', 72)}</div><div id="cb-kq" class="cc-kq loigiai"></div>`,
    chay(g) {
      nghe(g, () => {
        const n = so($(g, '#cb-n').value), k = $(g, '#cb-kq');
        if (!(n >= 0)) { k.innerHTML = `${tex('\\sqrt{n}')} chỉ xác định khi ${tex('n\\ge0')}. Căn bậc ba của n: ${tex('\\sqrt[3]{' + vt(n) + '}\\approx' + vt(Math.cbrt(n)))}`; return; }
        let h = '';
        if (Number.isInteger(n) && n > 0) {
          const m = luyThua(thuaSo(n)); let ng = 1, tr = 1; Object.entries(m).forEach(([p, e]) => { ng *= (+p) ** Math.floor(e / 2); tr *= (+p) ** (e % 2); });
          h += `<p>${tex(`${n}=${n === 1 ? 1 : viet(m)}`)}</p><div class="ct-dong">${tex(`\\sqrt{${n}}=${ng > 1 && tr > 1 ? `\\sqrt{${ng * ng}\\cdot${tr}}=` : ''}${canDep(n)}`, true)}</div>`;
        }
        h += `<p>${tex(`\\sqrt{${vt(n)}}\\approx${vt(Math.sqrt(n), 6)},\\qquad \\sqrt[3]{${vt(n)}}\\approx${vt(Math.cbrt(n), 6)}`)}</p>`;
        k.innerHTML = h;
      });
    },
  };

  BK.congCu = Object.keys(CC);
})();
