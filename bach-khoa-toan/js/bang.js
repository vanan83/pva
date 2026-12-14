/* PVA Bách khoa Toán học — bảng tra sinh bằng mã. Dữ liệu gọi trong mục "# Bảng" bằng dòng "gen: tên". */
(function () {
  'use strict';
  const G = window.BANG = {};
  const tex = (t) => BK.tex(t);
  const vn = (x, n = 4) => String(Math.round(x * 10 ** n) / 10 ** n).replace('.', ',');
  const bang = (dau, hang, lop = '') => `<div class="bang-cuon"><table class="bang ${lop}"><thead><tr>${dau.map((d) => `<th>${d}</th>`).join('')}</tr></thead><tbody>${hang.map((r) => '<tr>' + r.map((c) => `<td>${c}</td>`).join('') + '</tr>').join('')}</tbody></table></div>`;
  const laNT = (n) => { if (n < 2) return false; for (let p = 2; p * p <= n; p++) if (n % p === 0) return false; return true; };

  G.cuuchuong = () => {
    let h = '<div class="cuuchuong">';
    for (let a = 2; a <= 10; a++) { h += `<div class="cc-o"><b>Bảng ${a}</b>`; for (let b = 1; b <= 10; b++) h += `<div>${a} × ${b} = <b>${a * b}</b></div>`; h += '</div>'; }
    h += '</div><p class="phu">Bảng nhân 10 × 10 (Pythagore): hàng × cột.</p>';
    const dau = ['×']; for (let i = 1; i <= 10; i++) dau.push(i);
    const hang = []; for (let i = 1; i <= 10; i++) { const r = [`<b>${i}</b>`]; for (let j = 1; j <= 10; j++) r.push(i * j); hang.push(r); }
    return h + bang(dau, hang, 'giua nho');
  };
  G.nguyento = () => {
    const ds = []; for (let n = 2; n < 1000; n++) if (laNT(n)) ds.push(n);
    return `<p>Có <b>${ds.length}</b> số nguyên tố nhỏ hơn 1000 (25 số nhỏ hơn 100 được tô đậm).</p><div class="luoi-so">${ds.map((n) => `<span class="${n < 100 ? 'dam' : ''}">${n}</span>`).join('')}</div>`;
  };
  G.binhphuong = () => { const h = []; for (let i = 1; i <= 25; i++) h.push([i, i * i, i + 25, (i + 25) ** 2, i + 50, (i + 50) ** 2, i + 75, (i + 75) ** 2]); return bang(['n', 'n²', 'n', 'n²', 'n', 'n²', 'n', 'n²'], h, 'giua nho xen'); };
  G.lapphuong = () => { const h = []; for (let i = 1; i <= 20; i++) h.push([i, (i ** 3).toLocaleString('vi-VN'), i + 20, ((i + 20) ** 3).toLocaleString('vi-VN')]); return bang(['n', 'n³', 'n', 'n³'], h, 'giua nho xen'); };
  G.luythua = () => { const dau = ['n']; const cs = [2, 3, 4, 5, 6, 7, 8, 9, 10]; cs.forEach((a) => dau.push(a + 'ⁿ')); const h = []; for (let n = 0; n <= 12; n++) h.push([`<b>${n}</b>`].concat(cs.map((a) => (a ** n).toLocaleString('vi-VN')))); return bang(dau, h, 'giua nho'); };
  G.canbachai = () => {
    const dep = (n) => { let a = 1, b = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (n % (k * k) === 0) { a = k; b = n / (k * k); break; } return b === 1 ? String(a) : (a === 1 ? '\\sqrt{' + b + '}' : a + '\\sqrt{' + b + '}'); };
    const h = []; for (let i = 1; i <= 50; i++) h.push([i, tex(dep(i)), vn(Math.sqrt(i)), i + 50, tex(dep(i + 50)), vn(Math.sqrt(i + 50))]);
    return bang(['n', '√n rút gọn', '≈', 'n', '√n rút gọn', '≈'], h, 'giua nho xen');
  };
  G.giatrilg = () => {
    const g = [['0°', '0', '0', '1', '0', '\\text{—}'], ['30°', '\\frac{\\pi}{6}', '\\frac12', '\\frac{\\sqrt3}{2}', '\\frac{\\sqrt3}{3}', '\\sqrt3'], ['45°', '\\frac{\\pi}{4}', '\\frac{\\sqrt2}{2}', '\\frac{\\sqrt2}{2}', '1', '1'], ['60°', '\\frac{\\pi}{3}', '\\frac{\\sqrt3}{2}', '\\frac12', '\\sqrt3', '\\frac{\\sqrt3}{3}'], ['90°', '\\frac{\\pi}{2}', '1', '0', '\\text{—}', '0'], ['120°', '\\frac{2\\pi}{3}', '\\frac{\\sqrt3}{2}', '-\\frac12', '-\\sqrt3', '-\\frac{\\sqrt3}{3}'], ['135°', '\\frac{3\\pi}{4}', '\\frac{\\sqrt2}{2}', '-\\frac{\\sqrt2}{2}', '-1', '-1'], ['150°', '\\frac{5\\pi}{6}', '\\frac12', '-\\frac{\\sqrt3}{2}', '-\\frac{\\sqrt3}{3}', '-\\sqrt3'], ['180°', '\\pi', '0', '-1', '0', '\\text{—}']];
    return bang(['Góc α', 'Radian', 'sin α', 'cos α', 'tan α', 'cot α'], g.map((r) => [r[0]].concat(r.slice(1).map((x) => tex(x)))), 'giua') + '<p class="phu">— : không xác định. Mẹo nhớ sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2; cos đi ngược lại.</p>';
  };
  G.chiahet = () => bang(['Chia hết cho', 'Dấu hiệu', 'Ví dụ'], [
    ['2', 'Chữ số tận cùng là 0, 2, 4, 6, 8', '1 358'], ['3', 'Tổng các chữ số chia hết cho 3', '2 451 (2+4+5+1 = 12)'], ['4', 'Hai chữ số tận cùng tạo số chia hết cho 4', '7 316 (16 ⋮ 4)'],
    ['5', 'Chữ số tận cùng là 0 hoặc 5', '3 475'], ['6', 'Chia hết cho cả 2 và 3', '4 254'], ['8', 'Ba chữ số tận cùng tạo số chia hết cho 8', '15 104 (104 ⋮ 8)'],
    ['9', 'Tổng các chữ số chia hết cho 9', '8 154 (8+1+5+4 = 18)'], ['10', 'Chữ số tận cùng là 0', '2 790'], ['11', 'Hiệu (tổng chữ số hàng lẻ − tổng chữ số hàng chẵn) chia hết cho 11', '9 174 (4+1) − (7+9) = −11'],
    ['25', 'Hai chữ số tận cùng là 00, 25, 50, 75', '1 375'], ['125', 'Ba chữ số tận cùng tạo số chia hết cho 125', '7 250'],
  ]);
  G.trongluong = () => '';
})();
