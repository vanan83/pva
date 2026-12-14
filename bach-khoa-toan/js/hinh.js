/* PVA Bách khoa Toán học — thư viện hình minh hoạ (SVG vẽ bằng mã, không cần ảnh, nét sắc khi phóng to).
   Dùng trong dữ liệu:  # Hình  →  mỗi dòng "tên" hoặc "tên: tham số" hoặc "… | chú thích".
   dothi: x^2-2x-3 ; 2x-1 | -2,4,-5,6   (các hàm cách nhau bởi ;  sau | là xmin,xmax,ymin,ymax) */
(function () {
  'use strict';
  const H = window.HINH = {};
  const r1 = (v) => Math.round(v * 10) / 10;
  const P = (x, y) => ({ x, y });
  const S = (w, h, body) => `<svg class="hinh" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
  const L = (a, b, c = '') => `<line x1="${r1(a.x)}" y1="${r1(a.y)}" x2="${r1(b.x)}" y2="${r1(b.y)}" class="${c}"/>`;
  const PG = (pts, c = '') => `<polygon points="${pts.map((p) => r1(p.x) + ',' + r1(p.y)).join(' ')}" class="${c}"/>`;
  const PL = (pts, c = '') => `<polyline points="${pts.map((p) => r1(p.x) + ',' + r1(p.y)).join(' ')}" class="${c}"/>`;
  const C = (o, r, c = '') => `<circle cx="${r1(o.x)}" cy="${r1(o.y)}" r="${r1(r)}" class="${c}"/>`;
  const E = (o, rx, ry, c = '') => `<ellipse cx="${r1(o.x)}" cy="${r1(o.y)}" rx="${r1(rx)}" ry="${r1(ry)}" class="${c}"/>`;
  const T = (p, s, dx = 0, dy = 0, c = '') => `<text x="${r1(p.x + dx)}" y="${r1(p.y + dy)}" class="${c}">${s}</text>`;
  const D = (p, c = '') => `<circle cx="${r1(p.x)}" cy="${r1(p.y)}" r="2.8" class="dot ${c}"/>`;
  const sub = (a, b) => P(a.x - b.x, a.y - b.y), add = (a, b) => P(a.x + b.x, a.y + b.y), mul = (a, k) => P(a.x * k, a.y * k);
  const len = (a) => Math.hypot(a.x, a.y), unit = (a) => mul(a, 1 / (len(a) || 1));
  const mid = (a, b) => P((a.x + b.x) / 2, (a.y + b.y) / 2);
  const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
  const foot = (p, a, b) => { const d = sub(b, a), t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y); return add(a, mul(d, t)); };
  const cen = (pts) => P(pts.reduce((s, p) => s + p.x, 0) / pts.length, pts.reduce((s, p) => s + p.y, 0) / pts.length);
  // tên điểm đặt ra phía ngoài so với tâm hình
  const TEN = (pts, o, k = 13) => Object.entries(pts).map(([n, p]) => { const u = unit(sub(p, o)); return T(p, n, u.x * k, u.y * k + 4, 'ten'); }).join('');
  // dấu góc vuông tại B
  const VG = (A, B, Cc, s = 9) => { const u = mul(unit(sub(A, B)), s), v = mul(unit(sub(Cc, B)), s); return PL([add(B, u), add(add(B, u), v), add(B, v)], 'mk'); };
  // cung đánh dấu góc tại B (n cung)
  const CG = (A, B, Cc, r = 16, n = 1, c = 'mk') => {
    let a1 = Math.atan2(A.y - B.y, A.x - B.x), a2 = Math.atan2(Cc.y - B.y, Cc.x - B.x);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    let s = '';
    for (let i = 0; i < n; i++) {
      const rr = r + i * 4, p1 = P(B.x + rr * Math.cos(a1), B.y + rr * Math.sin(a1)), p2 = P(B.x + rr * Math.cos(a1 + d), B.y + rr * Math.sin(a1 + d));
      s += `<path d="M${r1(p1.x)},${r1(p1.y)} A${rr},${rr} 0 0 ${d > 0 ? 1 : 0} ${r1(p2.x)},${r1(p2.y)}" class="${c}"/>`;
    }
    return s;
  };
  // gạch đánh dấu đoạn bằng nhau
  const GB = (A, B, n = 1) => { const m = mid(A, B), u = unit(sub(B, A)), v = P(-u.y * 5, u.x * 5); let s = ''; for (let i = 0; i < n; i++) { const c = add(m, mul(u, (i - (n - 1) / 2) * 4)); s += L(sub(c, v), add(c, v), 'mk'); } return s; };
  // mũi tên (vectơ)
  const MT = (A, B, c = 'vec') => { const u = unit(sub(B, A)), v = P(-u.y, u.x), h = 9; const b1 = add(sub(B, mul(u, h)), mul(v, 4)), b2 = sub(sub(B, mul(u, h)), mul(v, 4)); return L(A, sub(B, mul(u, 6)), c) + PG([B, b1, b2], c + ' dau'); };
  const ngoaiTiep = (A, B, Cc) => { const d = 2 * (A.x * (B.y - Cc.y) + B.x * (Cc.y - A.y) + Cc.x * (A.y - B.y)); const a2 = A.x * A.x + A.y * A.y, b2 = B.x * B.x + B.y * B.y, c2 = Cc.x * Cc.x + Cc.y * Cc.y; return P((a2 * (B.y - Cc.y) + b2 * (Cc.y - A.y) + c2 * (A.y - B.y)) / d, (a2 * (Cc.x - B.x) + b2 * (A.x - Cc.x) + c2 * (B.x - A.x)) / d); };
  const noiTiep = (A, B, Cc) => { const a = len(sub(B, Cc)), b = len(sub(A, Cc)), c = len(sub(A, B)), p = a + b + c; const I = P((a * A.x + b * B.x + c * Cc.x) / p, (a * A.y + b * B.y + c * Cc.y) / p); return { I, r: len(sub(I, foot(I, B, Cc))) }; };
  const truc = (Hc, A, B, Cc) => { const a = foot(A, B, Cc), b = foot(B, A, Cc); return giao(A, a, B, b); };
  const giao = (A, B, Cc, Dd) => { const d = (A.x - B.x) * (Cc.y - Dd.y) - (A.y - B.y) * (Cc.x - Dd.x); const t = ((A.x - Cc.x) * (Cc.y - Dd.y) - (A.y - Cc.y) * (Cc.x - Dd.x)) / d; return lerp(A, B, t); };
  const tren = (o, r, deg) => P(o.x + r * Math.cos(deg * Math.PI / 180), o.y - r * Math.sin(deg * Math.PI / 180));
  const cung = (o, r, d1, d2, c = 's2') => { const a = tren(o, r, d1), b = tren(o, r, d2); let d = d2 - d1; while (d < 0) d += 360; return `<path d="M${r1(a.x)},${r1(a.y)} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${r1(b.x)},${r1(b.y)}" class="${c}"/>`; };
  const quat = (o, r, d1, d2, c = 'to') => { const a = tren(o, r, d1), b = tren(o, r, d2); let d = d2 - d1; while (d < 0) d += 360; return `<path d="M${r1(o.x)},${r1(o.y)} L${r1(a.x)},${r1(a.y)} A${r},${r} 0 ${d > 180 ? 1 : 0} 0 ${r1(b.x)},${r1(b.y)} Z" class="${c}"/>`; };
  H._ = { P, S, L, PG, PL, C, T, D, MT, VG, CG, GB, tren, cung, quat };

  // ============================================================ biểu thức → hàm (bộ đọc an toàn)
  H.hamSo = function (src) {
    const s = String(src).replace(/\s+/g, '').replace(/\*\*/g, '^').replace(/·/g, '*').replace(/−/g, '-');
    let i = 0;
    const F = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: (x) => 1 / Math.tan(x), sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10, log2: Math.log2, floor: Math.floor, cbrt: Math.cbrt };
    const peek = () => s[i];
    function expr() { let a = term(); while (peek() === '+' || peek() === '-') { const o = s[i++], b = term(), x = a; a = o === '+' ? (t) => x(t) + b(t) : (t) => x(t) - b(t); } return a; }
    function term() {
      let a = unary();
      for (;;) {
        const c = peek();
        if (c === '*' || c === '/') { i++; const b = unary(), x = a; a = c === '*' ? (t) => x(t) * b(t) : (t) => x(t) / b(t); }
        else if (c && /[0-9a-z(.]/i.test(c)) { const b = unary(), x = a; a = (t) => x(t) * b(t); }
        else return a;
      }
    }
    function unary() { if (peek() === '-') { i++; const a = unary(); return (t) => -a(t); } if (peek() === '+') { i++; return unary(); } return power(); }
    function power() { const a = atom(); if (peek() === '^') { i++; const b = unary(); return (t) => Math.pow(a(t), b(t)); } return a; }
    function atom() {
      const c = peek();
      if (c === '(') { i++; const a = expr(); if (peek() === ')') i++; return a; }
      if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; const v = parseFloat(s.slice(i, j)); i = j; return () => v; }
      if (/[a-z]/i.test(c)) {
        let j = i; while (j < s.length && /[a-z0-9]/i.test(s[j])) j++;
        let w = s.slice(i, j);
        // tách tên hàm dính liền, ví dụ "xsin" hiếm gặp — ưu tiên tên dài nhất từ đầu
        const ten = ['log2', 'sqrt', 'cbrt', 'floor', 'sin', 'cos', 'tan', 'cot', 'abs', 'exp', 'ln', 'log', 'pi', 'e', 'x'].find((k) => w.startsWith(k));
        if (!ten) throw new Error('Không hiểu: ' + w);
        i += ten.length;
        if (ten === 'x') return (t) => t;
        if (ten === 'pi') return () => Math.PI;
        if (ten === 'e') return () => Math.E;
        const f = F[ten]; const a = atom(); return (t) => f(a(t));
      }
      throw new Error('Biểu thức lỗi ở vị trí ' + i);
    }
    const f = expr();
    if (i < s.length) throw new Error('Thừa ký tự: ' + s.slice(i));
    return f;
  };

  const MAU = ['#2563eb', '#dc2626', '#059669', '#9333ea', '#ea580c'];
  /** Vẽ đồ thị: ham = [{f (hàm hoặc chuỗi), mau, nhan}] ; o = {x0,x1,y0,y1,w,h,diem:[[x,y,'tên']],dung:[x],ngang:[y],vung:{f,a,b},luoi} */
  H.veDoThi = function (ham, o) {
    o = Object.assign({ x0: -5, x1: 5, y0: -4, y1: 4, w: 340, h: 250, luoi: true }, o || {});
    const W = o.w, Hh = o.h, pad = 14;
    const X = (x) => pad + (x - o.x0) / (o.x1 - o.x0) * (W - 2 * pad), Y = (y) => Hh - pad - (y - o.y0) / (o.y1 - o.y0) * (Hh - 2 * pad);
    let s = '';
    const bx = Math.max(1, Math.round((o.x1 - o.x0) / 12)), by = Math.max(1, Math.round((o.y1 - o.y0) / 10));
    if (o.luoi) {
      for (let x = Math.ceil(o.x0); x <= o.x1; x++) if (x % bx === 0) s += L(P(X(x), pad), P(X(x), Hh - pad), 'luoi');
      for (let y = Math.ceil(o.y0); y <= o.y1; y++) if (y % by === 0) s += L(P(pad, Y(y)), P(W - pad, Y(y)), 'luoi');
    }
    const ox = o.x0 <= 0 && o.x1 >= 0 ? X(0) : X(o.x0), oy = o.y0 <= 0 && o.y1 >= 0 ? Y(0) : Y(o.y0);
    if (o.vung) {
      const f = typeof o.vung.f === 'string' ? H.hamSo(o.vung.f) : o.vung.f, g = o.vung.g ? (typeof o.vung.g === 'string' ? H.hamSo(o.vung.g) : o.vung.g) : () => 0;
      const tr = [], du = [];
      for (let k = 0; k <= 80; k++) { const x = o.vung.a + (o.vung.b - o.vung.a) * k / 80; tr.push(P(X(x), Y(f(x)))); du.unshift(P(X(x), Y(g(x)))); }
      s += PG(tr.concat(du), 'vung');
    }
    s += MT(P(pad - 4, oy), P(W - 4, oy), 'truc') + MT(P(ox, Hh - pad + 4), P(ox, 4), 'truc');
    s += T(P(W - 10, oy), 'x', 0, -7, 'ten nho') + T(P(ox, 10), 'y', 8, 4, 'ten nho');
    if (o.x0 <= 0 && o.x1 >= 0 && o.y0 <= 0 && o.y1 >= 0) s += T(P(ox, oy), 'O', -11, 13, 'ten nho');
    for (let x = Math.ceil(o.x0); x <= o.x1; x++) if (x && x % bx === 0 && X(x) < W - 20) s += L(P(X(x), oy - 3), P(X(x), oy + 3), 'truc') + T(P(X(x), oy), x, -3, 14, 'so');
    for (let y = Math.ceil(o.y0); y <= o.y1; y++) if (y && y % by === 0 && Y(y) > 16) s += L(P(ox - 3, Y(y)), P(ox + 3, Y(y)), 'truc') + T(P(ox, Y(y)), y, -14, 4, 'so');
    (o.dung || []).forEach((x) => { s += L(P(X(x), pad), P(X(x), Hh - pad), 'tc'); });
    (o.ngang || []).forEach((y) => { s += L(P(pad, Y(y)), P(W - pad, Y(y)), 'tc'); });
    (o.xien || []).forEach(([a, b]) => { s += L(P(X(o.x0), Y(a * o.x0 + b)), P(X(o.x1), Y(a * o.x1 + b)), 'tc'); });
    s += `<clipPath id="kb${++H._n}"><rect x="${pad}" y="${pad / 2}" width="${W - 2 * pad}" height="${Hh - 1.5 * pad}"/></clipPath><g clip-path="url(#kb${H._n})">`;
    ham.forEach((h, k) => {
      let f; try { f = typeof h.f === 'string' ? H.hamSo(h.f) : h.f; } catch (e) { return; }
      const mau = h.mau || MAU[k % MAU.length];
      let d = '', dang = false, prev = null;
      const N = 500;
      for (let j = 0; j <= N; j++) {
        const x = o.x0 + (o.x1 - o.x0) * j / N, y = f(x);
        if (!isFinite(y) || Math.abs(y) > 1e4 || (prev !== null && Math.abs(y - prev) > (o.y1 - o.y0) * 3)) { dang = false; prev = isFinite(y) ? y : null; continue; }
        d += (dang ? 'L' : 'M') + r1(X(x)) + ',' + r1(Y(Math.max(o.y0 - 50, Math.min(o.y1 + 50, y)))); dang = true; prev = y;
      }
      s += `<path d="${d}" class="duong" style="stroke:${mau}"/>`;
    });
    s += '</g>';
    ham.forEach((h, k) => { if (h.nhan) { const mau = h.mau || MAU[k % MAU.length]; s += `<text x="${W - pad - 4}" y="${pad + 12 + k * 16}" class="nhan-ham" style="fill:${mau}" text-anchor="end">${h.nhan}</text>`; } });
    (o.diem || []).forEach(([x, y, n]) => { s += D(P(X(x), Y(y)), 'do') + (n ? T(P(X(x), Y(y)), n, 6, -6, 'ten nho') : ''); if (o.chieu) s += L(P(X(x), Y(y)), P(X(x), oy), 'tc') + L(P(X(x), Y(y)), P(ox, Y(y)), 'tc'); });
    return S(W, Hh, s);
  };
  H._n = 0;
  H.dothi = function (arg) {
    const [ph, ph2] = String(arg).split('|');
    const lim = (ph2 || '').split(',').map(Number);
    const o = {}; if (lim.length >= 4 && lim.every(isFinite)) Object.assign(o, { x0: lim[0], x1: lim[1], y0: lim[2], y1: lim[3] });
    const ham = ph.split(';').map((t) => t.trim()).filter(Boolean).map((t) => ({ f: t, nhan: 'y = ' + t.replace(/\*/g, '·') }));
    return H.veDoThi(ham, o);
  };

  // ============================================================ HÌNH HỌC CƠ BẢN
  H.diemduong = () => {
    let s = '';
    const a = P(20, 40), b = P(300, 40); s += L(a, b, 's') + D(P(80, 40)) + T(P(80, 40), 'A', -4, -8, 'ten') + T(P(300, 40), 'd', -8, -8, 'ten') + T(P(120, 30), 'Đường thẳng d', 0, 0, 'cap');
    s += L(P(60, 95), P(300, 95), 's') + D(P(60, 95)) + T(P(60, 95), 'O', -16, 5, 'ten') + T(P(300, 95), 'x', -6, -8, 'ten') + T(P(130, 85), 'Tia Ox (gốc O)', 0, 0, 'cap');
    s += L(P(60, 150), P(240, 150), 's') + D(P(60, 150)) + D(P(240, 150)) + T(P(60, 150), 'A', -16, 5, 'ten') + T(P(240, 150), 'B', 8, 5, 'ten') + T(P(110, 140), 'Đoạn thẳng AB', 0, 0, 'cap');
    return S(320, 170, s);
  };
  H.trungdiem = () => { const A = P(40, 60), B = P(280, 60), M = mid(A, B); return S(320, 100, L(A, B, 's') + D(A) + D(B) + D(M, 'do') + GB(A, M) + GB(M, B) + T(A, 'A', -4, -10, 'ten') + T(B, 'B', -4, -10, 'ten') + T(M, 'M', -5, -10, 'ten') + T(P(110, 90), 'MA = MB = AB/2', 0, 0, 'cap')); };
  H.cacgoc = () => {
    const g = (o, deg, ten) => { const A = P(o.x + 60, o.y), B = tren(o, 60, deg); return L(o, A, 's') + L(o, B, 's') + (deg === 90 ? VG(A, o, B) : CG(A, o, B, 14)) + T(P(o.x + 10, o.y + 22), ten, 0, 0, 'cap'); };
    return S(340, 120, g(P(15, 80), 50, 'Góc nhọn') + g(P(100, 80), 90, 'Góc vuông') + g(P(175, 80), 130, 'Góc tù') + L(P(250, 80), P(330, 80), 's') + D(P(290, 80)) + CG(P(330, 80), P(290, 80), P(250, 80), 14) + T(P(262, 102), 'Góc bẹt', 0, 0, 'cap'));
  };
  H.kebu = () => {
    const O = P(160, 110), A = P(40, 110), B = P(290, 110), C = tren(O, 100, 60), D2 = tren(O, 100, 240);
    return S(320, 220, L(A, B, 's') + L(C, D2, 's') + CG(B, O, C, 18, 1, 'mk do') + CG(C, O, A, 22, 2, 'mk') + CG(A, O, D2, 18, 1, 'mk do') + D(O) + T(O, 'O', -4, 18, 'ten') + T(A, 'x', -6, -6, 'ten') + T(B, "x'", -4, -6, 'ten') + T(C, 'y', 6, 0, 'ten') + T(D2, "y'", 6, 4, 'ten') + T(P(10, 210), "Đối đỉnh: xOy = x'Oy'   ·   Kề bù: tổng 180°", 0, 0, 'cap'));
  };
  H.songsong = () => {
    const a1 = P(20, 70), a2 = P(310, 70), b1 = P(20, 150), b2 = P(310, 150), c1 = P(110, 10), c2 = P(220, 210);
    const A = giao(a1, a2, c1, c2), B = giao(b1, b2, c1, c2);
    return S(330, 220, L(a1, a2, 's') + L(b1, b2, 's') + L(c1, c2, 's2') + CG(a2, A, c2, 14, 1, 'mk do') + CG(b2, B, c2, 14, 1, 'mk do') + CG(b1, B, c1, 14, 2, 'mk') + T(a1, 'a', 0, -6, 'ten') + T(b1, 'b', 0, -6, 'ten') + T(c1, 'c', 6, 6, 'ten') + D(A) + D(B) + T(A, 'A', -14, -6, 'ten') + T(B, 'B', -16, -6, 'ten') + T(P(150, 205), 'a ∥ b: đồng vị bằng nhau, so le trong bằng nhau', -140, 12, 'cap'));
  };
  H.vuonggoc = () => { const O = P(160, 100); return S(320, 200, L(P(30, 100), P(290, 100), 's') + L(P(160, 10), P(160, 190), 's') + VG(P(290, 100), O, P(160, 10), 12) + D(O) + T(O, 'O', 6, 16, 'ten') + T(P(290, 100), 'a', -6, -8, 'ten') + T(P(160, 14), 'b', 8, 6, 'ten') + T(P(200, 180), 'a ⊥ b tại O', 0, 0, 'cap')); };
  H.trungtruc = () => {
    const A = P(70, 130), B = P(250, 130), M = mid(A, B), d1 = P(160, 15), d2 = P(160, 200), K = P(160, 45);
    return S(320, 210, L(A, B, 's') + L(d1, d2, 's2') + VG(B, M, d1, 9) + GB(A, M) + GB(M, B) + L(K, A, 'd') + L(K, B, 'd') + D(A) + D(B) + D(M) + D(K, 'do') + T(A, 'A', -14, 4, 'ten') + T(B, 'B', 8, 4, 'ten') + T(M, 'M', 4, 16, 'ten') + T(K, 'K', 8, 0, 'ten') + T(d1, 'd', 8, 6, 'ten') + T(P(178, 190), 'K ∈ d ⇔ KA = KB', 0, 0, 'cap'));
  };
  H.tiaphangiac = () => { const O = P(40, 170), A = tren(O, 260, 0), B = tren(O, 260, 64), Z = tren(O, 260, 32), K = tren(O, 170, 32), H1 = foot(K, O, A), H2 = foot(K, O, B); return S(320, 200, L(O, A, 's') + L(O, B, 's') + L(O, Z, 's2') + CG(A, O, Z, 30, 1, 'mk do') + CG(Z, O, B, 30, 1, 'mk do') + L(K, H1, 'd') + L(K, H2, 'd') + VG(K, H1, O, 7) + VG(K, H2, O, 7) + D(K) + T(O, 'O', -14, 4, 'ten') + T(A, 'x', -6, -6, 'ten') + T(B, 'y', 6, 0, 'ten') + T(Z, 'z', 6, 0, 'ten') + T(K, 'M', -4, -8, 'ten') + T(P(150, 195), 'M thuộc tia phân giác ⇔ cách đều Ox, Oy', -110, 0, 'cap')); };
  H.doixung = () => {
    let s = L(P(80, 10), P(80, 170), 's2 d') + PG([P(20, 40), P(60, 60), P(40, 130)], 'f') + PG([P(140, 40), P(100, 60), P(120, 130)], 'f2') + T(P(80, 185), 'Đối xứng trục d', -44, 0, 'cap') + T(P(80, 14), 'd', 6, 6, 'ten');
    const O = P(245, 90); s += PG([P(195, 50), P(235, 60), P(215, 120)], 'f') + PG([P(295, 130), P(255, 120), P(275, 60)], 'f2') + D(O, 'do') + T(O, 'O', 6, 4, 'ten') + L(P(195, 50), P(295, 130), 'd') + T(P(245, 185), 'Đối xứng tâm O', -46, 0, 'cap');
    return S(330, 195, s);
  };

  // ============================================================ TAM GIÁC
  const tg = (A, B, Cc, them = '', ten = true) => PG([A, B, Cc], 'f') + them + (ten ? TEN({ A, B, C: Cc }, cen([A, B, Cc])) : '');
  H.tamgiac = () => { const A = P(110, 25), B = P(30, 180), Cc = P(290, 180); return S(320, 205, tg(A, B, Cc, CG(B, A, Cc, 18) + CG(Cc, B, A, 22) + CG(A, Cc, B, 22) + T(mid(B, Cc), 'a', 0, 18, 'canh') + T(mid(A, Cc), 'b', 8, -4, 'canh') + T(mid(A, B), 'c', -16, 0, 'canh'))); };
  H.gocngoai = () => { const A = P(110, 25), B = P(30, 170), Cc = P(230, 170), X = P(310, 170); return S(320, 195, tg(A, B, Cc, L(Cc, X, 's') + CG(X, Cc, A, 16, 1, 'mk do') + CG(B, A, Cc, 16) + CG(Cc, B, A, 18, 2)) + T(X, 'x', -4, -6, 'ten') + T(P(30, 192), 'Góc ngoài ACx = Â + B̂', 0, 0, 'cap')); };
  H.tgcan = () => { const A = P(160, 20), B = P(70, 190), Cc = P(250, 190), H1 = mid(B, Cc); return S(320, 210, tg(A, B, Cc, GB(A, B) + GB(A, Cc) + CG(Cc, B, A, 18) + CG(A, Cc, B, 18) + L(A, H1, 'd') + VG(A, H1, Cc) + T(H1, 'H', -4, 16, 'ten'))); };
  H.tgdeu = () => { const B = P(70, 185), Cc = P(250, 185), A = P(160, 185 - 180 * Math.sqrt(3) / 2); return S(320, 205, tg(A, B, Cc, GB(A, B) + GB(A, Cc) + GB(B, Cc) + CG(Cc, B, A, 18) + CG(A, Cc, B, 18) + CG(B, A, Cc, 18) + T(cen([A, B, Cc]), '60°', -10, 30, 'cap'))); };
  H.tgvuong = () => { const A = P(60, 185), B = P(60, 30), Cc = P(290, 185); return S(320, 205, tg(A, B, Cc, VG(B, A, Cc, 12) + T(mid(B, Cc), 'cạnh huyền', 6, -6, 'cap') + T(mid(A, B), 'góc vuông', -55, 0, 'cap nho'))); };
  H.tgvuongcan = () => { const A = P(80, 185), B = P(80, 40), Cc = P(225, 185); return S(320, 205, tg(A, B, Cc, VG(B, A, Cc, 12) + GB(A, B) + GB(A, Cc) + CG(A, B, Cc, 18) + CG(B, Cc, A, 18) + T(P(180, 70), 'B̂ = Ĉ = 45°', 0, 0, 'cap'))); };
  H.tgtu = () => { const A = P(110, 120), B = P(30, 185), Cc = P(300, 185); return S(320, 205, tg(A, B, Cc, CG(B, A, Cc, 16, 1, 'mk do') + T(A, 'Â > 90°', 30, 0, 'cap'))); };
  H.pytago = () => {
    const A = P(100, 170), B = P(100, 110), Cc = P(180, 170);
    const G0 = cen([A, B, Cc]);
    const sq = (p, q, c) => { const v = sub(q, p); let n = P(v.y, -v.x); const m = mid(p, q); if ((n.x * (G0.x - m.x) + n.y * (G0.y - m.y)) > 0) n = P(-n.x, -n.y); return PG([p, q, add(q, n), add(p, n)], c); };
    // hình vuông dựng ra ngoài
    return S(290, 262, sq(B, A, 'f2') + sq(A, Cc, 'f3') + sq(Cc, B, 'f4') + PG([A, B, Cc], 'f') + VG(B, A, Cc, 9) + TEN({ A, B, C: Cc }, cen([A, B, Cc])) + T(P(54, 145), 'AB²', 0, 0, 'cap') + T(P(128, 215), 'AC²', 0, 0, 'cap') + T(P(188, 78), 'BC²', 0, 0, 'cap'));
  };
  H.tgbang = () => { const t = (dx, n) => { const A = P(80 + dx, 30), B = P(20 + dx, 160), Cc = P(140 + dx, 160); return PG([A, B, Cc], 'f') + GB(A, B, 1) + GB(B, Cc, 2) + GB(A, Cc, 3) + CG(Cc, B, A, 16) + TEN(n === 1 ? { A, B, C: Cc } : { "A'": A, "B'": B, "C'": Cc }, cen([A, B, Cc])); }; return S(330, 185, t(10, 1) + t(170, 2)); };
  H.tgdongdang = () => { const A = P(70, 70), B = P(20, 170), Cc = P(130, 170); const k = 1.45, o = P(150, 0); const A2 = add(o, P(70 * k - 20, 170 - 100 * k)), B2 = add(o, P(20 * k - 20, 170)), C2 = add(o, P(130 * k - 20, 170)); return S(340, 190, PG([A, B, Cc], 'f') + CG(Cc, B, A, 14) + CG(B, Cc, A, 14, 2) + TEN({ A, B, C: Cc }, cen([A, B, Cc])) + PG([A2, B2, C2], 'f2') + CG(C2, B2, A2, 14) + CG(B2, C2, A2, 14, 2) + TEN({ "A'": A2, "B'": B2, "C'": C2 }, cen([A2, B2, C2]))); };
  H.thales = () => { const A = P(150, 20), B = P(40, 190), Cc = P(290, 190), M = lerp(A, B, 0.45), N = lerp(A, Cc, 0.45); return S(320, 210, tg(A, B, Cc, L(M, N, 's2') + D(M) + D(N) + T(M, 'M', -16, 0, 'ten') + T(N, 'N', 8, 0, 'ten') + T(P(165, 120), 'MN ∥ BC', 0, 0, 'cap'))); };
  H.dtbtamgiac = () => { const A = P(150, 20), B = P(40, 190), Cc = P(290, 190), M = mid(A, B), N = mid(A, Cc); return S(320, 210, tg(A, B, Cc, L(M, N, 's2') + GB(A, M) + GB(M, B) + GB(A, N, 2) + GB(N, Cc, 2) + D(M) + D(N) + T(M, 'M', -16, 0, 'ten') + T(N, 'N', 8, 0, 'ten') + T(P(110, 120), 'MN ∥ BC, MN = BC/2', 0, 0, 'cap'))); };
  H.phangiac = () => { const A = P(120, 25), B = P(30, 185), Cc = P(300, 185); const b = len(sub(A, Cc)), c = len(sub(A, B)); const D2 = lerp(B, Cc, c / (b + c)); return S(320, 205, tg(A, B, Cc, L(A, D2, 's2') + CG(B, A, D2, 22) + CG(D2, A, Cc, 26) + D(D2) + T(D2, 'D', -4, 16, 'ten') + T(P(30, 202), 'DB/DC = AB/AC', 120, 0, 'cap'))); };
  H.trungtuyen = () => { const A = P(120, 20), B = P(30, 190), Cc = P(300, 190); const M = mid(B, Cc), N = mid(A, Cc), K = mid(A, B), G = cen([A, B, Cc]); return S(320, 210, tg(A, B, Cc, L(A, M, 's2') + L(B, N, 's2') + L(Cc, K, 's2') + GB(B, M) + GB(M, Cc) + D(G, 'do') + T(G, 'G', 6, -6, 'ten do') + T(M, 'M', -4, 16, 'ten') + T(N, 'N', 8, 0, 'ten') + T(K, 'K', -16, 0, 'ten'))); };
  H.duongcao = () => { const A = P(110, 20), B = P(30, 190), Cc = P(300, 190); const Ha = foot(A, B, Cc), Hb = foot(B, A, Cc), Hc = foot(Cc, A, B), Ht = giao(A, Ha, B, Hb); return S(320, 210, tg(A, B, Cc, L(A, Ha, 's2') + L(B, Hb, 's2') + L(Cc, Hc, 's2') + VG(A, Ha, Cc, 7) + VG(B, Hb, Cc, 7) + VG(Cc, Hc, A, 7) + D(Ht, 'do') + T(Ht, 'H', 6, -4, 'ten do') + T(Ha, 'D', -4, 16, 'ten') + T(Hb, 'E', 6, -2, 'ten') + T(Hc, 'F', -16, 0, 'ten'))); };
  H.ngoaitiep = () => { const A = P(120, 45), B = P(50, 175), Cc = P(270, 175); const O = ngoaiTiep(A, B, Cc), R = len(sub(A, O)); return S(320, 240, C(O, R, 's2') + tg(A, B, Cc, L(O, A, 'd') + L(O, B, 'd') + L(O, Cc, 'd') + D(O, 'do') + T(O, 'O', 6, 4, 'ten do') + T(mid(O, Cc), 'R', 2, -4, 'canh'))); };
  H.noitiep = () => { const A = P(110, 25), B = P(30, 190), Cc = P(300, 190); const { I, r } = noiTiep(A, B, Cc), F = foot(I, B, Cc); return S(320, 210, tg(A, B, Cc, C(I, r, 's2') + L(I, F, 'd') + L(A, I, 'd') + L(B, I, 'd') + L(Cc, I, 'd') + D(I, 'do') + T(I, 'I', 6, -4, 'ten do') + T(mid(I, F), 'r', 4, 2, 'canh'))); };
  H.htlvuong = () => { const A = P(110, 30), B = P(30, 185), Cc = P(310, 185); const Hh = foot(A, B, Cc); return S(330, 210, tg(A, B, Cc, VG(B, A, Cc, 10) + L(A, Hh, 's2') + VG(A, Hh, Cc, 7) + T(Hh, 'H', -4, 16, 'ten') + T(mid(A, Hh), 'h', 4, 0, 'canh') + T(mid(B, Hh), "c'", -4, -6, 'canh') + T(mid(Hh, Cc), "b'", -4, -6, 'canh') + T(mid(A, B), 'c', -14, 0, 'canh') + T(mid(A, Cc), 'b', 6, -6, 'canh'))); };
  H.euler = () => { const A = P(100, 25), B = P(30, 200), Cc = P(310, 200); const O = ngoaiTiep(A, B, Cc), G = cen([A, B, Cc]), Ht = giao(A, foot(A, B, Cc), B, foot(B, A, Cc)); const u = unit(sub(O, Ht)); return S(340, 220, tg(A, B, Cc, L(sub(Ht, mul(u, 30)), add(O, mul(u, 40)), 's2') + D(O, 'do') + D(G, 'do') + D(Ht, 'do') + T(O, 'O', 6, 12, 'ten do') + T(G, 'G', 6, -6, 'ten do') + T(Ht, 'H', -16, 0, 'ten do') + T(P(170, 215), 'O, G, H thẳng hàng, GH = 2GO', -10, 0, 'cap'))); };
  H.ceva = () => { const A = P(120, 20), B = P(30, 190), Cc = P(300, 190), O = P(140, 125); const D2 = giao(A, O, B, Cc), E2 = giao(B, O, A, Cc), F = giao(Cc, O, A, B); return S(320, 210, tg(A, B, Cc, L(A, D2, 's2') + L(B, E2, 's2') + L(Cc, F, 's2') + D(O, 'do') + T(O, 'O', 6, -4, 'ten') + T(D2, 'D', -4, 16, 'ten') + T(E2, 'E', 8, -2, 'ten') + T(F, 'F', -16, 0, 'ten'))); };
  H.menelaus = () => { const A = P(120, 25), B = P(40, 175), Cc = P(230, 175); const F = lerp(A, B, 0.4), E2 = lerp(A, Cc, 0.7); const D2 = giao(F, E2, B, Cc); return S(330, 200, tg(A, B, Cc, L(Cc, D2, 'd') + L(F, D2, 's2') + D(D2) + D(F) + D(E2) + T(F, 'F', -16, 0, 'ten') + T(E2, 'E', 6, -6, 'ten') + T(D2, 'D', 0, 16, 'ten'))); };
  H.ptolemy = () => { const O = P(160, 110), R = 90; const A = tren(O, R, 120), B = tren(O, R, 200), Cc = tren(O, R, 290), D2 = tren(O, R, 30); return S(320, 220, C(O, R, 's2') + PG([A, B, Cc, D2], 'f') + L(A, Cc, 'd') + L(B, D2, 'd') + TEN({ A, B, C: Cc, D: D2 }, O)); };
  H.stewart = () => { const A = P(120, 25), B = P(30, 185), Cc = P(300, 185), D2 = lerp(B, Cc, 0.38); return S(320, 205, tg(A, B, Cc, L(A, D2, 's2') + D(D2) + T(D2, 'D', -4, 16, 'ten') + T(mid(A, D2), 'd', 4, 0, 'canh') + T(mid(B, D2), 'm', 0, -6, 'canh') + T(mid(D2, Cc), 'n', 0, -6, 'canh'))); };
  H.chindiem = () => { const A = P(110, 25), B = P(30, 210), Cc = P(310, 210); const O = ngoaiTiep(A, B, Cc), Ht = giao(A, foot(A, B, Cc), B, foot(B, A, Cc)), N = mid(O, Ht), R = len(sub(A, O)); const pts = [mid(A, B), mid(B, Cc), mid(A, Cc), foot(A, B, Cc), foot(B, A, Cc), foot(Cc, A, B), mid(A, Ht), mid(B, Ht), mid(Cc, Ht)]; return S(340, 225, tg(A, B, Cc, C(N, R / 2, 's2') + pts.map((p) => D(p, 'do')).join('') + D(N) + T(N, 'N', 6, 4, 'ten'))); };
  H.heron = () => { const A = P(120, 30), B = P(30, 180), Cc = P(290, 180); return S(320, 205, tg(A, B, Cc, T(mid(B, Cc), 'a', 0, 18, 'canh') + T(mid(A, Cc), 'b', 8, -4, 'canh') + T(mid(A, B), 'c', -16, 0, 'canh') + T(P(150, 120), 'p = (a+b+c)/2', 0, 0, 'cap'))); };
  H.dientichtg = () => { const A = P(110, 25), B = P(30, 185), Cc = P(300, 185), Hh = foot(A, B, Cc); return S(320, 205, tg(A, B, Cc, L(A, Hh, 's2') + VG(A, Hh, Cc, 7) + T(Hh, 'H', -4, 16, 'ten') + T(mid(A, Hh), 'h', 5, 0, 'canh') + T(mid(B, Cc), 'a', 30, 18, 'canh'))); };
  H.batdangthuctg = () => { const A = P(120, 40), B = P(30, 170), Cc = P(290, 170); return S(320, 200, tg(A, B, Cc, T(mid(B, Cc), 'a', 0, 18, 'canh') + T(mid(A, Cc), 'b', 8, -4, 'canh') + T(mid(A, B), 'c', -16, 0, 'canh') + T(P(30, 195), '|b − c| < a < b + c', 90, 0, 'cap'))); };

  // ============================================================ TỨ GIÁC – ĐA GIÁC
  const tug = (A, B, Cc, D2, them = '', cheo = false) => PG([A, B, Cc, D2], 'f') + (cheo ? L(A, Cc, 'd') + L(B, D2, 'd') : '') + them + TEN({ A, B, C: Cc, D: D2 }, cen([A, B, Cc, D2]));
  H.tugiac = () => S(320, 200, tug(P(80, 30), P(30, 170), P(270, 180), P(240, 50), '', true));
  H.hinhthang = () => { const A = P(90, 40), B = P(30, 170), Cc = P(300, 170), D2 = P(220, 40), Hh = foot(A, B, Cc); return S(320, 195, tug(A, B, Cc, D2, L(A, Hh, 'd') + VG(A, Hh, Cc, 7) + T(mid(A, Hh), 'h', 4, 0, 'canh') + T(mid(A, D2), 'AD ∥ BC', -26, -8, 'cap'))); };
  H.thangcan = () => { const A = P(100, 40), B = P(30, 170), Cc = P(290, 170), D2 = P(220, 40); return S(320, 195, tug(A, B, Cc, D2, GB(A, B) + GB(D2, Cc) + CG(Cc, B, A, 16) + CG(B, Cc, D2, 16), true)); };
  H.dtbthang = () => { const A = P(90, 40), B = P(30, 170), Cc = P(300, 170), D2 = P(220, 40), M = mid(A, B), N = mid(D2, Cc); return S(320, 195, tug(A, B, Cc, D2, L(M, N, 's2') + GB(A, M) + GB(M, B) + GB(D2, N, 2) + GB(N, Cc, 2) + T(M, 'M', -16, 0, 'ten') + T(N, 'N', 8, 0, 'ten'))); };
  H.hbh = () => { const A = P(90, 40), B = P(30, 170), Cc = P(240, 170), D2 = P(300, 40), O = mid(A, Cc); return S(330, 195, tug(A, B, Cc, D2, GB(A, O) + GB(O, Cc) + GB(B, O, 2) + GB(O, D2, 2) + D(O) + T(O, 'O', -4, 18, 'ten'), true)); };
  H.hcn = () => { const A = P(40, 40), B = P(40, 170), Cc = P(290, 170), D2 = P(290, 40), O = mid(A, Cc); return S(330, 195, tug(A, B, Cc, D2, VG(A, B, Cc, 9) + VG(B, Cc, D2, 9) + VG(Cc, D2, A, 9) + VG(D2, A, B, 9) + D(O) + T(O, 'O', -4, 18, 'ten'), true)); };
  H.thoi = () => { const A = P(160, 20), B = P(50, 110), Cc = P(160, 200), D2 = P(270, 110), O = P(160, 110); return S(320, 220, tug(A, B, Cc, D2, GB(A, B) + GB(B, Cc) + GB(Cc, D2) + GB(D2, A) + VG(A, O, D2, 8) + D(O) + T(O, 'O', 6, 16, 'ten'), true)); };
  H.hvuong = () => { const A = P(80, 20), B = P(80, 190), Cc = P(250, 190), D2 = P(250, 20), O = mid(A, Cc); return S(330, 210, tug(A, B, Cc, D2, VG(A, B, Cc, 9) + VG(B, Cc, D2, 9) + VG(Cc, D2, A, 9) + VG(D2, A, B, 9) + GB(A, B) + GB(B, Cc) + GB(Cc, D2) + GB(D2, A) + VG(A, O, D2, 7) + D(O), true)); };
  H.dagiacdeu = (a) => { const n = +a || 6, O = P(160, 110), R = 95; const pts = []; for (let k = 0; k < n; k++) pts.push(tren(O, R, 90 + k * 360 / n)); return S(320, 220, C(O, R, 'd') + PG(pts, 'f') + L(O, pts[0], 's2') + L(O, pts[1], 's2') + CG(pts[0], O, pts[1], 16, 1, 'mk do') + D(O) + T(O, 'O', -4, 16, 'ten') + T(P(10, 215), `Đa giác đều ${n} cạnh: góc ở tâm 360°/${n}`, 0, 0, 'cap')); };
  H.duongcheo = () => { const O = P(160, 105), R = 90, pts = []; for (let k = 0; k < 6; k++) pts.push(tren(O, R, 90 + k * 60)); let s = PG(pts, 'f'); for (let i = 0; i < 6; i++) for (let j = i + 2; j < 6; j++) if (!(i === 0 && j === 5)) s += L(pts[i], pts[j], 's2 mong'); return S(320, 215, s + pts.map((p) => D(p)).join('') + T(P(60, 212), 'Lục giác: 6·3/2 = 9 đường chéo', 0, 0, 'cap')); };

  // ============================================================ ĐƯỜNG TRÒN
  const O0 = P(160, 115), R0 = 85;
  H.duongtron = () => { const A = tren(O0, R0, 160), B = tren(O0, R0, 340), M = tren(O0, R0, 60), N = tren(O0, R0, 120 - 90); const K = tren(O0, R0, 230), Q = tren(O0, R0, 290); return S(320, 230, C(O0, R0, 'f s') + L(A, B, 's2') + L(K, Q, 's3') + L(O0, M, 'd') + D(O0) + D(A) + D(B) + D(M) + T(O0, 'O', -4, 16, 'ten') + T(A, 'A', -14, 0, 'ten') + T(B, 'B', 6, 6, 'ten') + T(mid(O0, M), 'R', 6, 0, 'canh') + T(P(120, 228), 'AB: đường kính · dây cung dưới', -40, 0, 'cap')); };
  H.daycung = () => { const A = tren(O0, R0, 200), B = tren(O0, R0, 340), Hh = mid(A, B); return S(320, 220, C(O0, R0, 'f s') + L(A, B, 's2') + L(O0, Hh, 's3') + VG(O0, Hh, B, 7) + L(O0, B, 'd') + GB(A, Hh) + GB(Hh, B) + D(O0) + T(O0, 'O', -4, -8, 'ten') + T(A, 'A', -14, 4, 'ten') + T(B, 'B', 6, 4, 'ten') + T(Hh, 'H', -4, 16, 'ten') + T(mid(O0, Hh), 'd', 5, 0, 'canh')); };
  H.vtdtdt = () => { const c = (x, d, ten) => { const O = P(x, 85), r = 38; return C(O, r, 'f s') + D(O) + L(P(x - 52, 85 + d), P(x + 52, 85 + d), 's2') + T(P(x - 40, 150), ten, 0, 0, 'cap'); }; return S(340, 165, c(55, 15, 'd < R: cắt') + c(170, 38, 'd = R: tiếp xúc') + c(282, 55, 'd > R: rời nhau')); };
  H.vt2dt = () => { const c = (x, d, ten) => C(P(x - d / 2, 80), 30, 'f s') + C(P(x + d / 2, 80), 22, 'f2 s2') + T(P(x - 42, 140), ten, 0, 0, 'cap nho'); return S(380, 150, c(45, 34, 'cắt nhau') + c(138, 52, 'tiếp xúc ngoài') + c(228, 8, 'tiếp xúc trong') + c(318, 62, 'ngoài nhau')); };
  H.tieptuyen = () => { const A = tren(O0, R0, 60), u = unit(sub(A, O0)), v = P(-u.y, u.x); return S(320, 220, C(O0, R0, 'f s') + L(O0, A, 's3') + L(add(A, mul(v, 120)), sub(A, mul(v, 110)), 's2') + VG(O0, A, add(A, mul(v, 60)), 8) + D(O0) + D(A) + T(O0, 'O', -4, 16, 'ten') + T(A, 'A', 6, -8, 'ten') + T(P(10, 215), 'Tiếp tuyến tại A vuông góc với bán kính OA', 0, 0, 'cap')); };
  H.haitieptuyen = () => { const O = P(110, 110), R = 60, M = P(300, 110); const d = len(sub(M, O)), a = Math.acos(R / d) * 180 / Math.PI; const A = tren(O, R, a), B = tren(O, R, -a); return S(330, 220, C(O, R, 'f s') + L(M, A, 's2') + L(M, B, 's2') + L(O, M, 'd') + L(O, A, 's3') + L(O, B, 's3') + VG(O, A, M, 7) + VG(O, B, M, 7) + GB(M, A) + GB(M, B) + D(O) + D(M) + TEN({ O, M, A, B }, P(200, 110))); };
  H.goctam = () => { const A = tren(O0, R0, 150), B = tren(O0, R0, 40); return S(320, 220, C(O0, R0, 'f s') + cung(O0, R0, 40, 150, 's2 day') + L(O0, A, 's3') + L(O0, B, 's3') + CG(B, O0, A, 18, 1, 'mk do') + D(O0) + TEN({ A, B }, O0) + T(O0, 'O', -4, 18, 'ten') + T(P(150, 215), 'Góc ở tâm AOB = số đo cung AB', -120, 0, 'cap')); };
  H.gocnoitiep = () => { const A = tren(O0, R0, 150), B = tren(O0, R0, 30), M = tren(O0, R0, 255); return S(320, 220, C(O0, R0, 'f s') + cung(O0, R0, 30, 150, 's2 day') + L(M, A, 's3') + L(M, B, 's3') + L(O0, A, 'd') + L(O0, B, 'd') + CG(A, M, B, 22, 1, 'mk do') + CG(B, O0, A, 14) + D(O0) + TEN({ A, B, M }, O0) + T(O0, 'O', 6, 4, 'ten') + T(P(5, 215), 'Góc nội tiếp AMB = ½ góc ở tâm AOB', 0, 0, 'cap')); };
  H.goctiepday = () => { const A = tren(O0, R0, 270), B = tren(O0, R0, 30); const x = P(A.x + 130, A.y); return S(320, 220, C(O0, R0, 'f s') + L(P(A.x - 120, A.y), x, 's2') + L(A, B, 's3') + cung(O0, R0, 270, 30, 's2 day') + CG(x, A, B, 20, 1, 'mk do') + D(A) + D(O0) + TEN({ A, B }, O0) + T(x, 'x', -6, -6, 'ten')); };
  H.gocdinhtrong = () => { const A = tren(O0, R0, 150), B = tren(O0, R0, 30), Cc = tren(O0, R0, 300), D2 = tren(O0, R0, 230); const E2 = giao(A, Cc, B, D2); return S(320, 220, C(O0, R0, 'f s') + L(A, Cc, 's3') + L(B, D2, 's3') + CG(A, E2, B, 14, 1, 'mk do') + D(E2) + T(E2, 'E', -4, 18, 'ten') + TEN({ A, B, C: Cc, D: D2 }, O0)); };
  H.gocdinhngoai = () => { const O = P(130, 110), R = 75, E2 = P(310, 110); const A = tren(O, R, 60), B = tren(O, R, -60), Cc = tren(O, R, 18), D2 = tren(O, R, -18); return S(330, 220, C(O, R, 'f s') + L(E2, A, 's3') + L(E2, B, 's3') + CG(A, E2, B, 26, 1, 'mk do') + D(E2) + T(E2, 'E', 6, 4, 'ten') + TEN({ A, B }, O) + D(O)); };
  H.tugiacnt = () => { const A = tren(O0, R0, 120), B = tren(O0, R0, 200), Cc = tren(O0, R0, 300), D2 = tren(O0, R0, 40); return S(320, 220, C(O0, R0, 's') + PG([A, B, Cc, D2], 'f') + CG(D2, A, B, 16, 1, 'mk do') + CG(B, Cc, D2, 16, 2, 'mk') + D(O0) + TEN({ A, B, C: Cc, D: D2 }, O0) + T(P(40, 216), 'Â + Ĉ = 180°', 0, 0, 'cap')); };
  H.cungtron = () => S(320, 220, C(O0, R0, 'f s') + cung(O0, R0, 20, 110, 's2 day') + L(O0, tren(O0, R0, 20), 's3') + L(O0, tren(O0, R0, 110), 's3') + CG(tren(O0, R0, 20), O0, tren(O0, R0, 110), 18, 1, 'mk do') + T(O0, 'n°', 6, -22, 'cap') + T(tren(O0, R0 + 14, 65), 'l', 0, 0, 'canh') + D(O0));
  H.quattron = () => S(320, 220, C(O0, R0, 's') + quat(O0, R0, 20, 130) + CG(tren(O0, R0, 20), O0, tren(O0, R0, 130), 18, 1, 'mk do') + D(O0) + T(O0, 'O', -4, 18, 'ten') + T(P(110, 216), 'Hình quạt tròn', 0, 0, 'cap'));
  H.vienphan = () => { const A = tren(O0, R0, 30), B = tren(O0, R0, 150); return S(320, 220, C(O0, R0, 's') + `<path d="M${r1(A.x)},${r1(A.y)} A${R0},${R0} 0 0 0 ${r1(B.x)},${r1(B.y)} Z" class="to"/>` + L(O0, A, 'd') + L(O0, B, 'd') + D(O0) + TEN({ A, B }, O0) + T(P(90, 216), 'Hình viên phân = quạt − tam giác', 0, 0, 'cap')); };
  H.vanhkhuyen = () => S(320, 220, C(O0, R0, 'to') + C(O0, 45, 'nen s') + L(O0, tren(O0, R0, 30), 's3') + L(O0, tren(O0, 45, 150), 's2') + T(tren(O0, 60, 30), 'R', 0, 0, 'canh') + T(tren(O0, 28, 150), 'r', 0, 0, 'canh') + D(O0));
  H.phuongtich = () => { const O = P(120, 110), R = 75, M = P(310, 120); const u = unit(sub(O, M)); const A = tren(O, R, 20), B = tren(O, R, -40); const lineThru = (p) => { const d = unit(sub(p, M)); const b = 2 * ((M.x - O.x) * d.x + (M.y - O.y) * d.y), c = len(sub(M, O)) ** 2 - R * R; const t1 = (-b - Math.sqrt(b * b - 4 * c)) / 2, t2 = (-b + Math.sqrt(b * b - 4 * c)) / 2; return [add(M, mul(d, t1)), add(M, mul(d, t2))]; }; const [A1, B1] = lineThru(A), [C1, D1] = lineThru(B); return S(330, 220, C(O, R, 'f s') + L(M, B1, 's2') + L(M, D1, 's3') + [A1, B1, C1, D1, M, O].map((p) => D(p)).join('') + TEN({ A: A1, B: B1, C: C1, D: D1 }, O) + T(M, 'M', 6, 4, 'ten') + T(O, 'O', -4, 16, 'ten') + T(P(10, 216), 'MA·MB = MC·MD = MO² − R²', 0, 0, 'cap')); };

  // ============================================================ LƯỢNG GIÁC
  H.vongtronlg = (a) => {
    const deg = +a || 35, O = P(165, 125), R = 95, M = tren(O, R, deg);
    let s = L(P(40, 125), P(300, 125), 'truc') + L(P(165, 240), P(165, 12), 'truc') + C(O, R, 's') + L(O, M, 's2') + L(M, P(M.x, 125), 'd do2') + L(M, P(165, M.y), 'd xanh');
    s += L(P(165 + R, 20), P(165 + R, 235), 'mong') + L(O, add(O, mul(unit(sub(M, O)), R / Math.cos(deg * Math.PI / 180))), 'd') + CG(P(300, 125), O, M, 22, 1, 'mk do');
    s += L(O, P(M.x, 125), 'xanh day') + L(O, P(165, M.y), 'do2 day') + D(M, 'do') + T(M, 'M', 6, -6, 'ten') + T(P(M.x, 125), 'cos α', -12, 16, 'cap xanh') + T(P(165, M.y), 'sin α', -46, 4, 'cap do2') + T(P(165 + R, 125 - R * Math.tan(deg * Math.PI / 180)), 'tan α', 6, 4, 'cap') + T(P(300, 125), 'x', -6, -6, 'ten') + T(P(165, 14), 'y', 6, 6, 'ten') + T(O, 'O', -14, 14, 'ten') + T(P(165 + R, 125), '1', 3, 14, 'so') + T(P(165, 125 - R), '1', 4, -4, 'so');
    return S(330, 245, s);
  };
  H.daulg = () => { const O = P(160, 110); let s = C(O, 90, 's') + L(P(40, 110), P(280, 110), 'truc') + L(P(160, 10), P(160, 210), 'truc'); const g = [['I', '+ + + +', 60, 50], ['II', '+ − − −', 60, 130], ['III', '− − + +', 60, 230], ['IV', '− + − −', 60, 310]]; g.forEach(([n, d, r, a]) => { const p = tren(O, 52, a); s += T(p, 'Góc ' + n, -22, -8, 'cap') + T(p, d, -26, 8, 'so dam'); }); return S(320, 225, s + T(P(10, 222), 'Thứ tự dấu: sin cos tan cot', 0, 0, 'cap')); };
  H.tslggocnhon = () => { const A = P(20, 180), B = P(240, 180), Cc = P(240, 40); return S(320, 205, PG([A, B, Cc], 'f') + VG(A, B, Cc, 10) + CG(B, A, Cc, 30, 1, 'mk do') + T(A, 'α', 36, -6, 'cap do') + T(mid(B, Cc), 'cạnh đối', 6, 0, 'cap') + T(mid(A, B), 'cạnh kề', -20, 18, 'cap') + T(mid(A, Cc), 'cạnh huyền', -70, -6, 'cap') + TEN({ A, B, C: Cc }, cen([A, B, Cc]))); };
  H.sincos = () => H.veDoThi([{ f: 'sin(x)', nhan: 'y = sin x' }, { f: 'cos(x)', nhan: 'y = cos x' }], { x0: -7, x1: 7, y0: -1.6, y1: 1.6, w: 360, h: 200 });
  H.tancot = () => H.veDoThi([{ f: 'tan(x)', nhan: 'y = tan x' }], { x0: -5, x1: 5, y0: -4, y1: 4, dung: [-Math.PI / 2, Math.PI / 2, -3 * Math.PI / 2, 3 * Math.PI / 2] });

  // ============================================================ HÀM SỐ
  H.tiemcan = () => H.veDoThi([{ f: '(2x+1)/(x-1)', nhan: 'y = (2x+1)/(x−1)' }], { x0: -5, x1: 6, y0: -4, y1: 8, dung: [1], ngang: [2] });
  H.tiemcanxien = () => H.veDoThi([{ f: '(x^2-x+1)/(x-1)', nhan: 'y = (x²−x+1)/(x−1)' }], { x0: -5, x1: 6, y0: -6, y1: 8, dung: [1], xien: [[1, 0]] });
  H.dientichtp = (a) => { const f = (a || 'x^2-4x+5 | 1,4').split('|'); const ab = (f[1] || '1,4').split(',').map(Number); return H.veDoThi([{ f: f[0].trim(), nhan: 'y = f(x)' }], { x0: -1, x1: 5.5, y0: -1, y1: 6, vung: { f: f[0].trim(), a: ab[0], b: ab[1] }, chieu: false, diem: [[ab[0], 0, 'a'], [ab[1], 0, 'b']] }); };
  H.tieptuyendt = () => H.veDoThi([{ f: 'x^2/2', nhan: 'y = x²/2' }, { f: '2x-2', nhan: 'tiếp tuyến tại M(2;2)', mau: '#dc2626' }], { x0: -3, x1: 4.5, y0: -2, y1: 6, diem: [[2, 2, 'M']] });
  H.cuctri = () => H.veDoThi([{ f: 'x^3-3x', nhan: 'y = x³ − 3x' }], { x0: -3, x1: 3, y0: -4, y1: 4, diem: [[-1, 2, 'CĐ'], [1, -2, 'CT']], chieu: true });
  H.bac3 = () => H.veDoThi([{ f: 'x^3-3x^2+2', nhan: 'a > 0' }, { f: '-x^3+3x', nhan: 'a < 0' }], { x0: -3, x1: 4, y0: -4, y1: 4 });
  H.parabol = () => H.veDoThi([{ f: 'x^2-2x-3', nhan: 'y = x² − 2x − 3' }], { x0: -3, x1: 5, y0: -5, y1: 6, diem: [[1, -4, 'I(1;−4)'], [-1, 0, ''], [3, 0, '']], dung: [1] });
  H.bac1 = () => H.veDoThi([{ f: '2x+1', nhan: 'y = 2x + 1 (a > 0)' }, { f: '-x+3', nhan: 'y = −x + 3 (a < 0)' }], { x0: -4, x1: 5, y0: -4, y1: 6, diem: [[0, 1, ''], [0, 3, '']] });
  H.muvalog = () => H.veDoThi([{ f: '2^x', nhan: 'y = 2ˣ' }, { f: 'log2(x)', nhan: 'y = log₂x' }, { f: 'x', nhan: 'y = x', mau: '#94a3b8' }], { x0: -4, x1: 6, y0: -4, y1: 6 });
  H.chanle = () => H.veDoThi([{ f: 'x^2-2', nhan: 'chẵn: y = x² − 2' }, { f: 'x^3/3', nhan: 'lẻ: y = x³/3' }], { x0: -4, x1: 4, y0: -4, y1: 4 });

  // ============================================================ VECTƠ – TỌA ĐỘ
  H.vecto = () => { const A = P(50, 140), B = P(250, 50); return S(320, 180, MT(A, B) + D(A) + TEN({ A, B }, mid(A, B)) + T(P(20, 175), 'Vectơ AB: điểm đầu A, điểm cuối B, độ dài |AB|', 0, 0, 'cap')); };
  H.cungphuong = () => S(330, 170, MT(P(20, 40), P(120, 40)) + MT(P(150, 40), P(300, 40)) + T(P(20, 62), 'cùng hướng', 40, 0, 'cap') + MT(P(20, 110), P(120, 110)) + MT(P(300, 110), P(160, 110), 'vec do') + T(P(20, 135), 'ngược hướng (vẫn cùng phương)', 40, 0, 'cap'));
  H.quytac3diem = () => { const A = P(40, 160), B = P(170, 40), Cc = P(290, 150); return S(320, 190, MT(A, B) + MT(B, Cc) + MT(A, Cc, 'vec do') + TEN({ A, B, C: Cc }, cen([A, B, Cc]))); };
  H.quytachbh = () => { const A = P(40, 160), B = P(230, 160), D2 = P(100, 40), Cc = add(B, sub(D2, A)); return S(330, 190, L(B, Cc, 'd') + L(D2, Cc, 'd') + MT(A, B) + MT(A, D2) + MT(A, Cc, 'vec do') + TEN({ A, B, C: Cc, D: D2 }, mid(A, Cc))); };
  H.tichso = () => S(330, 150, MT(P(20, 40), P(90, 40)) + T(P(40, 30), 'a', 0, 0, 'ten') + MT(P(120, 40), P(260, 40), 'vec do') + T(P(170, 30), '2a', 0, 0, 'ten') + MT(P(200, 110), P(95, 110), 'vec xanh') + T(P(130, 100), '−1,5a', 0, 0, 'ten'));
  H.gocvecto = () => { const O = P(60, 160), A = P(280, 160), B = P(200, 40); return S(320, 190, MT(O, A) + MT(O, B, 'vec do') + CG(A, O, B, 30, 1, 'mk do') + T(O, 'O', -14, 4, 'ten') + T(A, 'a', -6, -8, 'ten') + T(B, 'b', 6, 0, 'ten') + T(O, 'φ', 38, -12, 'cap do') + T(P(100, 185), 'a·b = |a|·|b|·cos φ', 0, 0, 'cap')); };
  H.toadovecto = () => H.veDoThi([], { x0: -1, x1: 6, y0: -1, y1: 5 }).replace('</svg>', (() => { const X = (x) => 14 + (x + 1) / 7 * 312, Y = (y) => 236 - (y + 1) / 6 * 222; return MT(P(X(0), Y(0)), P(X(4), Y(3)), 'vec do') + L(P(X(4), Y(3)), P(X(4), Y(0)), 'd') + L(P(X(4), Y(3)), P(X(0), Y(3)), 'd') + T(P(X(4), Y(3)), 'M(4;3)', 6, -4, 'ten') + T(P(X(2), Y(1.5)), 'u = (4;3)', 6, 0, 'cap do') + '</svg>'; })());
  H.dtoxy = () => H.veDoThi([{ f: '(6-2x)/3', nhan: '2x + 3y − 6 = 0' }], { x0: -2, x1: 5, y0: -2, y1: 4, diem: [[3, 0, 'A(3;0)'], [0, 2, 'B(0;2)']] });
  H.kcdiemdt = () => { const A = P(30, 180), B = P(300, 60), M = P(110, 50), Hh = foot(M, A, B); return S(330, 200, L(A, B, 's') + L(M, Hh, 's2') + VG(M, Hh, B, 8) + D(M, 'do') + D(Hh) + T(M, 'M(x₀;y₀)', -20, -8, 'ten') + T(Hh, 'H', 6, 12, 'ten') + T(mid(M, Hh), 'd', 6, 0, 'canh') + T(A, 'Δ: ax + by + c = 0', 20, 14, 'cap')); };
  H.dtronoxy = () => H.veDoThi([{ f: '2+sqrt(4-(x-1)^2)', mau: '#2563eb' }, { f: '2-sqrt(4-(x-1)^2)', mau: '#2563eb' }], { x0: -2, x1: 5, y0: -1, y1: 5, diem: [[1, 2, 'I(1;2)']] }).replace('</svg>', '<text x="200" y="30" class="cap">(x−1)² + (y−2)² = 4</text></svg>');
  H.elip = () => { const O = P(165, 110); return S(330, 220, L(P(20, 110), P(310, 110), 'truc') + L(P(165, 210), P(165, 10), 'truc') + E(O, 130, 75, 's2 f') + D(P(165 - 107, 110), 'do') + D(P(165 + 107, 110), 'do') + T(P(58, 110), 'F₁', -6, 16, 'ten') + T(P(272, 110), 'F₂', -6, 16, 'ten') + D(tren(O, 0, 0)) + L(P(58, 110), P(205, 38), 'd') + L(P(272, 110), P(205, 38), 'd') + D(P(205, 38)) + T(P(205, 38), 'M', 4, -6, 'ten') + T(P(10, 215), 'MF₁ + MF₂ = 2a', 0, 0, 'cap')); };
  H.hypebol = () => H.veDoThi([{ f: '0.75*sqrt(x^2-16)', mau: '#2563eb' }, { f: '-0.75*sqrt(x^2-16)', mau: '#2563eb' }, { f: '0.75x', mau: '#94a3b8' }, { f: '-0.75x', mau: '#94a3b8' }], { x0: -9, x1: 9, y0: -6, y1: 6, diem: [[-5, 0, 'F₁'], [5, 0, 'F₂']] }).replace('</svg>', '<text x="18" y="236" class="cap">|MF₁ − MF₂| = 2a</text></svg>');
  H.parabolconic = () => H.veDoThi([{ f: 'sqrt(4x)', mau: '#2563eb' }, { f: '-sqrt(4x)', mau: '#2563eb' }], { x0: -2, x1: 6, y0: -5, y1: 5, dung: [-1], diem: [[1, 0, 'F(1;0)']] }).replace('</svg>', '<text x="40" y="236" class="cap">y² = 4x · đường chuẩn x = −1</text></svg>');
  H.tinhtien = () => { const A = P(30, 150), B = P(90, 150), Cc = P(60, 100); const v = P(170, -50); return S(330, 200, PG([A, B, Cc], 'f') + PG([add(A, v), add(B, v), add(Cc, v)], 'f2') + MT(P(60, 180), add(P(60, 180), v), 'vec do') + T(P(140, 170), 'v', 0, 0, 'ten do')); };

  // ============================================================ KHÔNG GIAN (phép chiếu xiên)
  const K3 = (x, y, z, o = P(90, 190), k = 0.5) => P(o.x + x + y * k * 0.72, o.y - z - y * k * 0.72);
  const canh = (a, b, an) => L(a, b, an ? 'd' : 's');
  H.hop = (a) => {
    let [x, y, z] = (a || '170,120,100').split(',').map(Number);
    // nhận cả kích thước thật (vd 4,2.5,2): quy về khung ~170 px, giữ tỉ lệ
    const m = Math.max(x, y * 0.75, z * 1.15) || 1, k = 165 / m; x *= k; y *= k; z *= k;
    const p = (i, j, k) => K3(i * x, j * y, k * z, P(40, 200));
    const A = p(0, 0, 0), B = p(1, 0, 0), Cc = p(1, 1, 0), D2 = p(0, 1, 0), A1 = p(0, 0, 1), B1 = p(1, 0, 1), C1 = p(1, 1, 1), D1 = p(0, 1, 1);
    return S(330, 215, PG([A1, B1, C1, D1], 'f') + PG([A, B, B1, A1], 'f2') + canh(A, B) + canh(B, Cc) + canh(Cc, D2, 1) + canh(D2, A, 1) + canh(A1, B1) + canh(B1, C1) + canh(C1, D1) + canh(D1, A1) + canh(A, A1) + canh(B, B1) + canh(Cc, C1) + canh(D2, D1, 1) + L(A, C1, 's2 mong') + TEN({ A, B, C: Cc, D: D2, "A'": A1, "B'": B1, "C'": C1, "D'": D1 }, mid(A, C1)) + T(mid(A, B), 'a', 0, 16, 'canh') + T(mid(B, Cc), 'b', 8, 8, 'canh') + T(mid(B, B1), 'c', 6, 0, 'canh'));
  };
  H.lapphuong = () => H.hop('130,130,130');
  H.langtru = () => { const A = K3(0, 0, 0), B = K3(150, 0, 0), Cc = K3(60, 130, 0), h = 120; const A1 = add(A, P(0, -h)), B1 = add(B, P(0, -h)), C1 = add(Cc, P(0, -h)); return S(330, 215, PG([A, B, B1, A1], 'f2') + canh(A, B) + canh(B, Cc) + canh(Cc, A, 1) + canh(A1, B1) + canh(B1, C1) + canh(C1, A1) + canh(A, A1) + canh(B, B1) + canh(Cc, C1, 1) + TEN({ A, B, C: Cc, "A'": A1, "B'": B1, "C'": C1 }, cen([A, B, Cc, A1, B1, C1]))); };
  H.chop = () => { const o = P(60, 190); const A = K3(0, 0, 0, o), B = K3(190, 0, 0, o), Cc = K3(190, 140, 0, o), D2 = K3(0, 140, 0, o), O = mid(A, Cc), Sd = add(O, P(0, -150)); return S(340, 215, canh(A, B) + canh(B, Cc) + canh(Cc, D2, 1) + canh(D2, A, 1) + canh(Sd, A) + canh(Sd, B) + canh(Sd, Cc) + canh(Sd, D2, 1) + L(Sd, O, 's2 d') + L(A, Cc, 'd') + L(B, D2, 'd') + D(O) + T(O, 'O', 4, 14, 'ten') + TEN({ S: Sd, A, B, C: Cc, D: D2 }, P(O.x, O.y - 60)) + T(mid(Sd, O), 'h', 6, 0, 'canh')); };
  H.choptg = () => { const o = P(50, 185); const A = K3(0, 0, 0, o), B = K3(210, 0, 0, o), Cc = K3(105, 150, 0, o), G = cen([A, B, Cc]), Sd = add(G, P(0, -150)); return S(330, 210, canh(A, B) + canh(B, Cc) + canh(Cc, A, 1) + canh(Sd, A) + canh(Sd, B) + canh(Sd, Cc) + L(Sd, G, 's2 d') + D(G) + T(G, 'G', 4, 14, 'ten') + TEN({ S: Sd, A, B, C: Cc }, P(G.x, G.y - 50))); };
  H.tudien = () => H.choptg();
  H.tru = () => { const o = P(165, 180), r = 80, k = 24, h = 140; return S(330, 215, E(o, r, k, 'f2') + `<path d="M${o.x - r},${o.y} A${r},${k} 0 0 1 ${o.x + r},${o.y}" class="d"/>` + L(P(o.x - r, o.y), P(o.x - r, o.y - h), 's') + L(P(o.x + r, o.y), P(o.x + r, o.y - h), 's') + E(P(o.x, o.y - h), r, k, 'f s') + L(o, P(o.x, o.y - h), 's2 d') + L(o, P(o.x + r, o.y), 's3') + T(P(o.x + 40, o.y), 'r', 0, 14, 'canh') + T(P(o.x, o.y - 70), 'h', 6, 0, 'canh')); };
  H.non = () => { const o = P(165, 175), r = 85, k = 24, h = 150, Sd = P(165, 175 - h); return S(330, 210, E(o, r, k, 'f2') + `<path d="M${o.x - r},${o.y} A${r},${k} 0 0 1 ${o.x + r},${o.y}" class="d"/>` + L(Sd, P(o.x - r, o.y), 's') + L(Sd, P(o.x + r, o.y), 's') + L(o, Sd, 's2 d') + L(o, P(o.x + r, o.y), 's3') + VG(Sd, o, P(o.x + r, o.y), 7) + T(P(o.x + 40, o.y), 'r', 0, 14, 'canh') + T(P(o.x, o.y - 75), 'h', 6, 0, 'canh') + T(mid(Sd, P(o.x + r, o.y)), 'l', 8, 0, 'canh') + T(Sd, 'S', -4, -6, 'ten')); };
  H.noncut = () => { const o = P(165, 180), r = 95, r2 = 45, k = 24, h = 120; const t = P(165, 180 - h); return S(330, 215, E(o, r, k, 'f2') + `<path d="M${o.x - r},${o.y} A${r},${k} 0 0 1 ${o.x + r},${o.y}" class="d"/>` + E(t, r2, k * r2 / r, 'f s') + L(P(o.x - r, o.y), P(t.x - r2, t.y), 's') + L(P(o.x + r, o.y), P(t.x + r2, t.y), 's') + L(o, t, 's2 d') + T(P(o.x + 45, o.y), 'R', 0, 14, 'canh') + T(P(t.x + 20, t.y), 'r', 0, -6, 'canh') + T(mid(o, t), 'h', 6, 0, 'canh')); };
  H.cau = () => { const O = P(165, 110), R = 90; return S(330, 215, C(O, R, 'f s') + `<path d="M${O.x - R},${O.y} A${R},${R * 0.28} 0 0 0 ${O.x + R},${O.y}" class="s"/>` + `<path d="M${O.x - R},${O.y} A${R},${R * 0.28} 0 0 1 ${O.x + R},${O.y}" class="d"/>` + L(O, P(O.x + R, O.y), 's3') + D(O) + T(O, 'O', -4, -8, 'ten') + T(P(O.x + 45, O.y), 'R', 0, -6, 'canh')); };
  H.matphang = () => { const a = P(30, 160), b = P(230, 160), c = P(300, 70), d = P(100, 70); return S(330, 200, PG([a, b, c, d], 'f2') + T(P(260, 150), '(P)', 0, 0, 'ten') + L(P(140, 30), P(170, 120), 's') + L(P(170, 120), P(185, 165), 'd') + D(P(170, 120), 'do') + T(P(170, 120), 'M', 6, 4, 'ten') + T(P(140, 30), 'd', 6, 4, 'ten') + T(P(10, 195), 'd cắt (P) tại M', 0, 0, 'cap')); };
  H.giaotuyen = () => { const P1 = [P(20, 140), P(220, 140), P(300, 80), P(100, 80)], P2 = [P(120, 20), P(200, 20), P(200, 160), P(120, 160)]; return S(330, 190, PG(P1, 'f2') + PG([P(140, 30), P(200, 50), P(200, 160), P(140, 140)], 'f3') + L(P(140, 110), P(200, 110), 's2 day') + T(P(205, 112), 'giao tuyến', 0, 0, 'cap do') + T(P(30, 135), '(P)', 0, 0, 'ten') + T(P(150, 45), '(Q)', 0, 0, 'ten')); };
  H.dtvgmp = () => { const a = P(30, 170), b = P(230, 170), c = P(300, 90), d = P(100, 90), O = P(165, 130); return S(330, 200, PG([a, b, c, d], 'f2') + L(O, P(165, 15), 's2') + L(O, P(80, 130), 's') + L(O, P(230, 112), 's') + VG(P(165, 30), O, P(80, 130), 8) + VG(P(165, 30), O, P(230, 112), 8) + D(O) + T(P(165, 15), 'd', 8, 6, 'ten') + T(P(40, 165), '(P)', 0, 0, 'ten') + T(P(10, 196), 'd ⊥ hai đường cắt nhau trong (P) ⇒ d ⊥ (P)', 0, 0, 'cap')); };
  H.gocdtmp = () => { const a = P(30, 170), b = P(230, 170), c = P(300, 90), d = P(100, 90), A = P(90, 130), M = P(220, 40), Hh = P(220, 130); return S(330, 200, PG([a, b, c, d], 'f2') + L(A, M, 's2') + L(M, Hh, 'd') + L(A, Hh, 's3') + VG(M, Hh, A, 7) + CG(Hh, A, M, 26, 1, 'mk do') + D(A) + D(M) + D(Hh) + T(A, 'A', -14, 4, 'ten') + T(M, 'M', 6, 0, 'ten') + T(Hh, 'H', 6, 12, 'ten') + T(P(10, 196), 'Góc giữa d và (P) là góc MAH (H là hình chiếu của M)', 0, 0, 'cap')); };
  H.nhidien = () => { const A = P(60, 150), B = P(250, 150), Q1 = P(130, 40), O = P(160, 150); return S(360, 200, '<g transform="translate(34,0)">' + PG([P(20, 150), P(290, 150), P(320, 190), P(50, 190)], 'f2') + PG([P(20, 150), P(290, 150), P(240, 40), P(-30, 40)], 'f3') + L(P(20, 150), P(290, 150), 's day') + L(O, P(200, 185), 's2') + L(O, P(110, 45), 's2') + CG(P(200, 185), O, P(110, 45), 22, 1, 'mk do') + T(P(290, 150), 'Δ', 6, 4, 'ten') + T(P(10, 20), 'Hai tia cùng vuông góc với cạnh Δ', 0, 0, 'cap') + '</g>'); };
  H.kccheo = () => { const a1 = P(30, 60), a2 = P(300, 60), b1 = P(60, 190), b2 = P(280, 110), M = P(170, 60), N = P(170, 150); return S(330, 205, L(a1, a2, 's') + L(b1, b2, 's') + L(M, N, 's2') + VG(a2, M, N, 7) + D(M) + D(N) + T(a1, 'a', 0, -6, 'ten') + T(b1, 'b', -12, 0, 'ten') + T(M, 'M', -4, -8, 'ten') + T(N, 'N', 6, 14, 'ten') + T(P(10, 200), 'MN: đoạn vuông góc chung của a và b', 0, 0, 'cap')); };
  H.oxyz = () => { const O = P(130, 130); return S(320, 220, MT(O, P(290, 130), 'truc') + MT(O, P(130, 10), 'truc') + MT(O, P(40, 210), 'truc') + T(P(290, 130), 'y', -4, -8, 'ten') + T(P(130, 10), 'z', 8, 6, 'ten') + T(P(40, 210), 'x', -12, 0, 'ten') + T(O, 'O', -14, -4, 'ten') + L(P(90, 170), P(230, 170), 'd') + L(P(230, 170), P(270, 130), 'd') + L(P(230, 170), P(230, 70), 'd') + D(P(230, 70), 'do') + T(P(230, 70), 'M(x;y;z)', 6, -4, 'ten')); };
  H.matcau = () => H.cau();

  // ============================================================ THỐNG KÊ – XÁC SUẤT
  H.bdcot = (a) => {
    const ds = (a || 'T2:5,T3:8,T4:6,T5:9,T6:4').split(',').map((x) => x.split(':'));
    const mx = Math.max(...ds.map((d) => +d[1])), W = 330, Hh = 210, b = (W - 60) / ds.length;
    let s = L(P(40, 180), P(320, 180), 'truc') + L(P(40, 180), P(40, 15), 'truc');
    ds.forEach(([n, v], i) => { const h = v / mx * 150, x = 50 + i * b; s += `<rect x="${x}" y="${180 - h}" width="${b * 0.6}" height="${h}" rx="3" class="cot"/>` + T(P(x + b * 0.3, 180 - h), v, -4, -5, 'so') + T(P(x + b * 0.3, 196), n, -8, 0, 'so'); });
    return S(W, Hh, s);
  };
  H.bddoan = () => { const v = [12, 18, 15, 22, 27, 25], t = ['2019', '2020', '2021', '2022', '2023', '2024']; let s = L(P(40, 180), P(320, 180), 'truc') + L(P(40, 180), P(40, 15), 'truc'); const pts = v.map((y, i) => P(60 + i * 50, 180 - y * 5.5)); s += PL(pts, 's2') + pts.map((p, i) => D(p, 'do') + T(p, v[i], -6, -8, 'so') + T(P(p.x, 196), t[i], -14, 0, 'so')).join(''); return S(330, 210, s); };
  H.bdquat = () => { const v = [[40, 'Toán'], [25, 'Văn'], [20, 'Anh'], [15, 'Khác']], m = ['#2563eb', '#db2777', '#059669', '#ca8a04']; let a = 90, s = ''; const O = P(110, 105), R = 90; v.forEach(([p, n], i) => { const b = a - p * 3.6; s += `<path d="M${O.x},${O.y} L${r1(tren(O, R, a).x)},${r1(tren(O, R, a).y)} A${R},${R} 0 ${p > 50 ? 1 : 0} 1 ${r1(tren(O, R, b).x)},${r1(tren(O, R, b).y)} Z" style="fill:${m[i]}" class="quat"/>` + `<rect x="225" y="${40 + i * 28}" width="14" height="14" rx="3" style="fill:${m[i]}"/>` + T(P(245, 52 + i * 28), `${n} ${p}%`, 0, 0, 'cap'); const t = tren(O, R * 0.62, (a + b) / 2); s += T(t, p + '%', -12, 4, 'so trang'); a = b; }); return S(330, 210, s); };
  H.hopria = () => { const X = (v) => 30 + v * 28; let s = L(P(X(0), 150), P(X(10), 150), 'truc'); for (let i = 0; i <= 10; i++) s += L(P(X(i), 147), P(X(i), 153), 'truc') + T(P(X(i), 168), i, -3, 0, 'so'); const [mn, q1, q2, q3, mx] = [1, 3, 5, 7, 9.5]; s += L(P(X(mn), 80), P(X(q1), 80), 's') + L(P(X(q3), 80), P(X(mx), 80), 's') + L(P(X(mn), 65), P(X(mn), 95), 's') + L(P(X(mx), 65), P(X(mx), 95), 's') + `<rect x="${X(q1)}" y="55" width="${X(q3) - X(q1)}" height="50" class="cot nhat"/>` + L(P(X(q2), 55), P(X(q2), 105), 's2 day') + T(P(X(q1), 50), 'Q₁', -6, 0, 'ten nho') + T(P(X(q2), 50), 'Q₂', -6, 0, 'ten nho') + T(P(X(q3), 50), 'Q₃', -6, 0, 'ten nho') + T(P(X(mn), 50), 'min', -10, 0, 'cap nho') + T(P(X(mx), 50), 'max', -10, 0, 'cap nho'); return S(330, 180, s); };
  H.histogram = () => { const v = [3, 7, 12, 9, 4], n = ['[40;50)', '[50;60)', '[60;70)', '[70;80)', '[80;90)']; let s = L(P(30, 180), P(320, 180), 'truc') + L(P(30, 180), P(30, 15), 'truc'); v.forEach((y, i) => { const h = y * 12, x = 40 + i * 55; s += `<rect x="${x}" y="${180 - h}" width="55" height="${h}" class="cot"/>` + T(P(x + 27, 180 - h), y, -4, -5, 'so') + T(P(x, 196), n[i], -6, 0, 'so nho'); }); return S(330, 205, s); };
  H.venn = (a) => { const t = a || 'hop'; const A = P(130, 100), B = P(200, 100), R = 70; const kieu = { hop: 'A ∪ B', giao: 'A ∩ B', hieu: 'A \\ B', bu: 'Phần bù của A' }[t] || t; let s = `<rect x="20" y="15" width="290" height="175" rx="10" class="${t === 'bu' ? 'to' : 'f'}"/>`; if (t === 'hop') s += C(A, R, 'to') + C(B, R, 'to'); else if (t === 'bu') s += C(A, R, 'nen s'); s += C(A, R, 's') + C(B, R, 's'); if (t === 'giao') s += `<clipPath id="vg${++H._n}"><circle cx="${A.x}" cy="${A.y}" r="${R}"/></clipPath><circle cx="${B.x}" cy="${B.y}" r="${R}" class="to" clip-path="url(#vg${H._n})"/>`; if (t === 'hieu') s += `<clipPath id="vh${++H._n}"><rect x="0" y="0" width="330" height="200"/></clipPath><circle cx="${A.x}" cy="${A.y}" r="${R}" class="to"/><circle cx="${B.x}" cy="${B.y}" r="${R}" class="nen s"/>`; s += C(A, R, 's') + C(B, R, 's') + T(P(85, 60), 'A', 0, 0, 'ten') + T(P(235, 60), 'B', 0, 0, 'ten') + T(P(30, 35), t === 'bu' ? 'Ω' : '', 0, 0, 'ten') + T(P(110, 210), kieu, 0, 0, 'cap'); return S(330, 220, s); };
  H.caxs = () => { const O = P(20, 110), A = P(120, 55), B = P(120, 165); const f = (p, ten) => [P(p.x + 130, p.y - 30), P(p.x + 130, p.y + 30)].map((q, i) => L(p, q, 's') + D(q) + T(q, (i ? '¬' : '') + 'B', 6, 4, 'ten nho')).join('') + T(p, ten, -6, -10, 'ten nho'); return S(330, 220, L(O, A, 's') + L(O, B, 's') + D(O) + D(A) + D(B) + f(A, 'A') + f(B, 'Ā') + T(mid(O, A), 'P(A)', -30, -6, 'cap') + T(mid(O, B), 'P(Ā)', -30, 14, 'cap') + T(P(170, 50), 'P(B|A)', 0, -4, 'cap') + T(P(170, 160), 'P(B|Ā)', 0, -4, 'cap')); };
  H.trucso = (a) => { const [x1, x2, kieu] = (a || '-2,3,[)').split(','); const X = (v) => 165 + v * 25; let s = MT(P(15, 60), P(320, 60), 'truc'); for (let i = -6; i <= 6; i++) s += L(P(X(i), 56), P(X(i), 64), 'truc') + T(P(X(i), 80), i, -4, 0, 'so'); s += L(P(X(+x1), 60), P(X(+x2), 60), 'day do'); s += `<circle cx="${X(+x1)}" cy="60" r="5" class="${(kieu || '[)')[0] === '[' ? 'dac' : 'rong'}"/><circle cx="${X(+x2)}" cy="60" r="5" class="${(kieu || '[)')[1] === ']' ? 'dac' : 'rong'}"/>`; return S(330, 95, s); };
  H.phanso = (a) => { const [t, m] = (a || '3,5').split(',').map(Number); let s = ''; for (let i = 0; i < m; i++) s += `<rect x="${20 + i * (290 / m)}" y="30" width="${290 / m}" height="50" class="${i < t ? 'to' : 'f'} s"/>`; return S(330, 110, s + T(P(130, 105), `${t}/${m} của hình`, 0, 0, 'cap')); };
})();
