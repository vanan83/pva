/* PVA Bách khoa Toán học — lõi: danh mục chuyên đề, đọc dữ liệu, hiển thị chữ + công thức, tìm kiếm.
   Dữ liệu viết bằng "ngôn ngữ ghi chép" đơn giản trong js/data/*.js:
     @@ Tên nhóm
     @MÃ | Tên mục | lớp (8 hoặc 6,7 hoặc 10-12) | mức (CB/VD/NC) | từ khoá, … | Tên tiếng Anh
     # Khái niệm / # Công thức / # Tính chất / # Hình / # Bản chất / # Ví dụ / # Dạng bài / # Lỗi sai / # Ghi nhớ / # Công cụ / # Bảng / # Liên quan
   Trong chữ: $…$ công thức, $$…$$ công thức riêng dòng, **đậm**, [[MÃ]] liên kết, "- " gạch đầu dòng, "1. " đánh số,
   "| a | b |" bảng, "> " ghi chú, "! " cảnh báo. Công thức: "Nhãn :: TeX". Ví dụ: "? đề" rồi các dòng lời giải. */
(function () {
  'use strict';
  const BK = window.BK = { tho: [], muc: [], theoMa: {}, cd: [], theoCd: {} };

  BK.cd = [
    { id: 'so', ten: 'Số học', ngan: 'Số học', mau: '#0891b2', mau2: '#22d3ee', mo: 'Tập hợp, chia hết, số nguyên tố, ƯCLN – BCNN, phân số, tỉ lệ, lũy thừa, căn thức' },
    { id: 'ds', ten: 'Đại số', ngan: 'Đại số', mau: '#4f46e5', mau2: '#818cf8', mo: 'Đa thức, hằng đẳng thức, phương trình, hệ phương trình, bất đẳng thức, dãy số, mũ – lôgarit' },
    { id: 'hs', ten: 'Hàm số & Giải tích', ngan: 'Hàm số', mau: '#7c3aed', mau2: '#a78bfa', mo: 'Hàm số, đồ thị, giới hạn, đạo hàm, khảo sát hàm số, nguyên hàm, tích phân' },
    { id: 'lg', ten: 'Lượng giác', ngan: 'Lượng giác', mau: '#db2777', mau2: '#f472b6', mo: 'Vòng tròn lượng giác, giá trị đặc biệt, công thức biến đổi, phương trình lượng giác' },
    { id: 'hp', ten: 'Hình học phẳng', ngan: 'Hình phẳng', mau: '#059669', mau2: '#34d399', mo: 'Góc, song song, tam giác, các đường đặc biệt, Pythagore, Thalès, tứ giác, đa giác' },
    { id: 'dt', ten: 'Đường tròn', ngan: 'Đường tròn', mau: '#0d9488', mau2: '#2dd4bf', mo: 'Dây cung, tiếp tuyến, góc ở tâm, góc nội tiếp, tứ giác nội tiếp, cung và hình quạt' },
    { id: 'cm', ten: 'Phương pháp chứng minh hình', ngan: 'Chứng minh', mau: '#ea580c', mau2: '#fb923c', mo: '30 dạng chứng minh thường gặp: dùng định lý nào, theo thứ tự nào, ở lớp mấy' },
    { id: 'vt', ten: 'Vectơ & Tọa độ phẳng', ngan: 'Vectơ – Oxy', mau: '#2563eb', mau2: '#60a5fa', mo: 'Vectơ, tích vô hướng, tọa độ Oxy, đường thẳng, đường tròn, ba đường conic' },
    { id: 'kg', ten: 'Hình học không gian', ngan: 'Không gian', mau: '#9333ea', mau2: '#c084fc', mo: 'Các khối hình, quan hệ song song – vuông góc, góc, khoảng cách, thể tích' },
    { id: 'ox', ten: 'Tọa độ không gian Oxyz', ngan: 'Oxyz', mau: '#4338ca', mau2: '#a5b4fc', mo: 'Vectơ trong không gian, mặt phẳng, đường thẳng, mặt cầu, góc và khoảng cách' },
    { id: 'tk', ten: 'Thống kê', ngan: 'Thống kê', mau: '#ca8a04', mau2: '#facc15', mo: 'Dữ liệu, biểu đồ, số trung bình, trung vị, mốt, tứ phân vị, phương sai, ghép nhóm' },
    { id: 'xs', ten: 'Tổ hợp – Xác suất', ngan: 'Xác suất', mau: '#dc2626', mau2: '#f87171', mo: 'Quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp, xác suất, xác suất có điều kiện, Bayes' },
    { id: 'tt', ten: 'Toán thực tế', ngan: 'Thực tế', mau: '#16a34a', mau2: '#4ade80', mo: 'Chuyển động, năng suất, lãi suất, nồng độ, đo đạc, tối ưu chi phí – lợi nhuận' },
    { id: 'bt', ten: 'Bảng tra nhanh', ngan: 'Bảng tra', mau: '#475569', mau2: '#94a3b8', mo: '26 bảng: cửu chương, số nguyên tố, lượng giác, đạo hàm, nguyên hàm, đơn vị, thuật ngữ Việt – Anh' },
  ];
  BK.cd.forEach((c, i) => { c.stt = i; BK.theoCd[c.id] = c; c.muc = []; c.nhom = []; });

  BK.MUC_DO = { CB: 'Cơ bản', VD: 'Vận dụng', NC: 'Nâng cao' };

  /** Dữ liệu gọi BK.nap('mã chuyên đề', String.raw`…`) */
  BK.nap = function (cd, txt) { BK.tho.push([cd, txt]); };

  // ---------------------------------------------------------------- đọc dữ liệu
  const LOAI = [
    [/^(khái niệm|định nghĩa|phát biểu|nội dung)/i, 'dn'],
    [/^công thức/i, 'ct'],
    [/^(tính chất|dấu hiệu|quy tắc|định lý)/i, 'tc'],
    [/^hình/i, 'hinh'],
    [/^(bản chất|chứng minh|giải thích|vì sao)/i, 'bc'],
    [/^ví dụ/i, 'vd'],
    [/^(dạng bài|các dạng|phương pháp)/i, 'dang'],
    [/^(lỗi sai|lỗi thường|sai lầm)/i, 'loi'],
    [/^(ghi nhớ|mẹo)/i, 'nho'],
    [/^(ứng dụng|thực tế)/i, 'ud'],
    [/^công cụ/i, 'cc'],
    [/^bảng/i, 'bang'],
    [/^liên quan/i, 'lq'],
  ];
  function loaiMuc(t) { for (const [re, k] of LOAI) if (re.test(t)) return k; return 'khac'; }

  function docLop(s) {
    const r = [];
    String(s || '').split(',').forEach((p) => {
      p = p.trim(); if (!p) return;
      const m = p.match(/^(\d+)\s*[-–]\s*(\d+)$/);
      if (m) { for (let i = +m[1]; i <= +m[2]; i++) r.push(i); } else if (/^\d+$/.test(p)) r.push(+p);
    });
    return r;
  }

  BK.docHet = function () {
    for (const [cdId, txt] of BK.tho) {
      const cd = BK.theoCd[cdId]; if (!cd) { console.warn('Không có chuyên đề', cdId); continue; }
      let nhom = '', cur = null, sec = null;
      for (const raw of txt.replace(/\r/g, '').split('\n')) {
        const line = raw.replace(/\s+$/, '');
        if (line.startsWith('@@')) { nhom = line.slice(2).trim(); if (!cd.nhom.includes(nhom)) cd.nhom.push(nhom); continue; }
        if (/^@[A-Z]{2}\d/.test(line)) {
          const p = line.slice(1).split('|').map((x) => x.trim());
          cur = { ma: p[0], ten: p[1] || p[0], lop: docLop(p[2]), muc: (p[3] || 'CB').toUpperCase(), tk: p[4] || '', en: p[5] || '', cd: cdId, nhom, phan: [] };
          if (BK.theoMa[cur.ma]) console.warn('Trùng mã', cur.ma);
          BK.theoMa[cur.ma] = cur; BK.muc.push(cur); cd.muc.push(cur); sec = null; continue;
        }
        if (!cur) continue;
        if (/^# /.test(line)) { const tieu = line.slice(2).trim(); sec = { tieu, loai: loaiMuc(tieu), dong: [] }; cur.phan.push(sec); continue; }
        if (!sec) { sec = { tieu: 'Khái niệm', loai: 'dn', dong: [] }; cur.phan.push(sec); }
        sec.dong.push(line);
      }
    }
    BK.muc.forEach((m, i) => {
      m.stt = i;
      m.phan.forEach((s) => { while (s.dong.length && !s.dong[s.dong.length - 1].trim()) s.dong.pop(); while (s.dong.length && !s.dong[0].trim()) s.dong.shift(); });
      m.lq = []; const lq = m.phan.find((s) => s.loai === 'lq'); if (lq) m.lq = lq.dong.join(',').split(/[,\s]+/).filter(Boolean);
      m.nhomCt = m.phan.filter((s) => s.loai === 'ct').reduce((a, s) => a + s.dong.filter((d) => d.trim() && !d.startsWith('>')).length, 0);
      m.soVd = m.phan.filter((s) => s.loai === 'vd').reduce((a, s) => a + s.dong.filter((d) => d.startsWith('?')).length, 0);
      const ct = m.phan.find((s) => s.loai === 'ct');
      const d0 = ct && ct.dong.find((d) => d.trim() && !d.startsWith('>'));
      m.ct0 = d0 ? (d0.includes('::') ? d0.split('::').slice(1).join('::').trim() : d0.trim()) : '';
      // tóm tắt cho thẻ: Khái niệm → Tính chất / Phương pháp / Ghi nhớ… → câu hỏi ví dụ đầu tiên
      const chu = (s) => s.dong.map((l) => l.trim()).filter((l) => l && !/^(gen:|\||>)/.test(l)).map((l) => { l = l.replace(/^[-•]\s*/, ''); return /[.;:!?…)]$/.test(l.replace(/[*$\s]+$/, '')) ? l : l + '.'; }).slice(0, 3).join(' ');
      let tom = '';
      for (const k of ['dn', 'khac', 'tc', 'dang', 'nho', 'bc', 'ud', 'loi']) { const sec = m.phan.find((s) => s.loai === k); if (sec && (tom = chu(sec))) break; }
      if (!tom) { const vd = m.phan.find((s) => s.loai === 'vd'); const q = vd && vd.dong.find((l) => l.startsWith('?')); if (q) tom = 'Ví dụ: ' + q.replace(/^\?\s*/, ''); }
      m.tom = tom ? tomTat(tom) : '';
      m.chu = boDau([m.ma, m.ten, m.tk, m.en, m.nhom].join(' '));
      m.noi = boDau(m.phan.filter((s) => s.loai !== 'lq').map((s) => s.tieu + ' ' + s.dong.join(' ')).join(' ').replace(/\\[a-zA-Z]+/g, ' '));
    });
  };
  // Tóm tắt giữ nguyên công thức $…$ (hiện bằng BK.dong); cắt ~150 ký tự nhìn thấy, không cắt giữa công thức
  function tomTat(s) {
    s = s.replace(/\$\$([^$]*)\$\$/g, '$$$1$').replace(/\*\*/g, '').replace(/\[\[([^\]|]+)\|?([^\]]*)\]\]/g, (a, b, c) => c || b).replace(/^[-!>]\s*/, '');
    const phan = s.split(/(\$[^$]*\$)/);
    let out = '', dai = 0;
    for (const p of phan) {
      const n = p.startsWith('$') ? Math.ceil((p.length - 2) / 2) : p.length;
      if (dai + n > 150) {
        if (!p.startsWith('$')) out += p.slice(0, Math.max(0, 147 - dai)).replace(/\s+\S*$/, '');
        return out.replace(/[\s,;:(]+$/, '') + '…';
      }
      out += p; dai += n;
    }
    return out;
  }

  // ---------------------------------------------------------------- chữ không dấu (tìm kiếm)
  const boDau = BK.boDau = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();

  BK.tim = function (q, gioiHan) {
    const qq = boDau(q).replace(/[^a-z0-9\s]/g, ' ').trim();
    if (!qq) return [];
    const tu = qq.split(/\s+/);
    const kq = [];
    for (const m of BK.muc) {
      let diem = 0, du = true;
      const ten = boDau(m.ten);
      for (const t of tu) {
        let d = 0;
        if (boDau(m.ma) === t) d += 200;
        if (ten.startsWith(t)) d += 60; else if (new RegExp('\\b' + t).test(ten)) d += 45; else if (ten.includes(t)) d += 30;
        if (m.chu.includes(t)) d += 20;
        if (m.noi.includes(t)) d += 4 + Math.min(6, m.noi.split(t).length - 1);
        if (!d) { du = false; break; }
        diem += d;
      }
      if (!du) continue;
      if (ten === qq) diem += 150; else if (ten.includes(qq)) diem += 80;
      if (m.cd === 'bt') diem -= 5;
      kq.push([diem, m]);
    }
    kq.sort((a, b) => b[0] - a[0]);
    return kq.slice(0, gioiHan || 60).map((x) => x[1]);
  };

  // ---------------------------------------------------------------- hiển thị
  const esc = BK.esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const boNho = new Map();
  BK.tex = function (t, hien) {
    const k = (hien ? 'D' : 'I') + t;
    if (boNho.has(k)) return boNho.get(k);
    let h; const cw = console.warn;
    console.warn = () => {}; // KaTeX báo thiếu số đo cho chữ tiếng Việt trong \text{} — vô hại
    try {
      h = window.katex ? katex.renderToString(t, { displayMode: !!hien, throwOnError: false, strict: 'ignore', trust: false, macros: MAC })
        : '<code>' + esc(t) + '</code>';
    } catch (e) { h = '<code>' + esc(t) + '</code>'; }
    console.warn = cw;
    boNho.set(k, h); return h;
  };
  const MAC = {
    '\\R': '\\mathbb{R}', '\\N': '\\mathbb{N}', '\\Z': '\\mathbb{Z}', '\\Q': '\\mathbb{Q}', '\\I': '\\mathbb{I}',
    '\\vt': '\\overrightarrow{#1}', '\\goc': '\\widehat{#1}', '\\tg': '\\triangle', '\\dd': '\\,\\mathrm{d}#1',
    '\\cotg': '\\cot', '\\tdd': '\\Leftrightarrow', '\\sd': '\\text{sđ}\\,',
  };

  /** Chữ một dòng: $…$, **đậm**, [[MÃ]] */
  BK.dong = function (s) {
    let out = '', i = 0;
    while (i < s.length) {
      if (s[i] === '$') {
        const hai = s[i + 1] === '$';
        const end = s.indexOf(hai ? '$$' : '$', i + (hai ? 2 : 1));
        if (end > 0) { out += BK.tex(s.slice(i + (hai ? 2 : 1), end), hai); i = end + (hai ? 2 : 1); continue; }
      }
      if (s.startsWith('[[', i)) {
        const end = s.indexOf(']]', i);
        if (end > 0) {
          const [ma, nhan] = s.slice(i + 2, end).split('|');
          const m = BK.theoMa[ma.trim()];
          out += m ? `<a class="lk" href="#/m/${m.ma}">${esc(nhan || m.ten)}</a>` : esc(nhan || ma);
          i = end + 2; continue;
        }
      }
      if (s.startsWith('**', i)) {
        const end = s.indexOf('**', i + 2);
        if (end > 0) { out += '<b>' + BK.dong(s.slice(i + 2, end)) + '</b>'; i = end + 2; continue; }
      }
      let j = i + 1;
      while (j < s.length && s[j] !== '$' && s[j] !== '[' && s[j] !== '*') j++;
      out += esc(s.slice(i, j)); i = j;
    }
    return out;
  };

  /** Khối chữ nhiều dòng */
  BK.khoi = function (dong) {
    const out = []; let ds = null, bang = null, para = [];
    const xongPara = () => { if (para.length) { out.push('<p>' + para.map(BK.dong).join('<br>') + '</p>'); para = []; } };
    const xongDs = () => { if (ds) { out.push(`<${ds.t} class="ds">` + ds.mu.map((x) => '<li>' + BK.dong(x) + '</li>').join('') + `</${ds.t}>`); ds = null; } };
    const xongBang = () => {
      if (!bang) return;
      const hang = bang.filter((r) => !/^\|?\s*:?-{2,}/.test(r)).map((r) => r.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
      let h = '<div class="bang-cuon"><table class="bang"><thead><tr>' + hang[0].map((c) => '<th>' + BK.dong(c) + '</th>').join('') + '</tr></thead><tbody>';
      for (const r of hang.slice(1)) h += '<tr>' + r.map((c) => '<td>' + BK.dong(c) + '</td>').join('') + '</tr>';
      out.push(h + '</tbody></table></div>'); bang = null;
    };
    const xong = () => { xongPara(); xongDs(); xongBang(); };
    for (const l0 of dong) {
      const l = l0.trim();
      if (!l) { xong(); continue; }
      if (l.startsWith('|')) { xongPara(); xongDs(); (bang = bang || []).push(l); continue; }
      xongBang();
      let m;
      if ((m = l.match(/^[-•]\s+(.*)$/))) { xongPara(); if (!ds || ds.t !== 'ul') { xongDs(); ds = { t: 'ul', mu: [] }; } ds.mu.push(m[1]); continue; }
      if ((m = l.match(/^\d+[.)]\s+(.*)$/))) { xongPara(); if (!ds || ds.t !== 'ol') { xongDs(); ds = { t: 'ol', mu: [] }; } ds.mu.push(m[1]); continue; }
      xongDs();
      if (l.startsWith('$$') && l.endsWith('$$') && l.length > 4) { xongPara(); out.push('<div class="ct-dong">' + BK.tex(l.slice(2, -2), true) + '</div>'); continue; }
      if (l.startsWith('> ')) { xongPara(); out.push('<div class="ghichu">' + BK.dong(l.slice(2)) + '</div>'); continue; }
      if (l.startsWith('! ')) { xongPara(); out.push('<div class="canhbao">' + BK.dong(l.slice(2)) + '</div>'); continue; }
      para.push(l);
    }
    xong();
    return out.join('');
  };

  BK.lopChu = function (lop) {
    if (!lop || !lop.length) return '';
    const a = [...lop].sort((x, y) => x - y);
    let lien = true; for (let i = 1; i < a.length; i++) if (a[i] !== a[i - 1] + 1) lien = false;
    if (a.length > 2 && lien) return 'Lớp ' + a[0] + '–' + a[a.length - 1];
    return 'Lớp ' + a.join(', ');
  };
})();
