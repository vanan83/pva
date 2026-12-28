/* PVA Bách khoa Toán học — giao diện: trang chủ, chuyên đề, lớp, trang kiến thức, công cụ, tìm kiếm, đã lưu. */
(function () {
  'use strict';
  const VERSION = '2026.12.28.1';
  // VERSION_NOTE: bản đầu — 14 chuyên đề, mục kiến thức theo SGK Kết nối tri thức 6–12, 26 bảng tra, 14 công cụ tương tác.
  const $ = (s, g = document) => g.querySelector(s), $$ = (s, g = document) => [...g.querySelectorAll(s)];
  const esc = BK.esc;
  const KHO = 'pva_bktoan';
  const S = Object.assign({ fav: [], gan: [], toi: '', lop: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KHO)) || {}; } catch (e) { return {}; } })());
  const luu = () => { try { localStorage.setItem(KHO, JSON.stringify(S)); } catch (e) { /* bộ nhớ đầy */ } };

  BK.docHet();

  // ------------------------------------------------------------------ mục hay ra trong đề thi
  const HAY_THI = {
    '10': 'DS13 DS17 DS18 DS19 DS21 DS22 DS25 DS28 DS29 GT03 TT01 TT04 LG17 LG18 HH26 DT06 DT07 DT09 DT13 DT14 CM20 CM22 CM24 KH05 KH06 KH09 XS06',
    'thpt': 'GT13 GT14 GT15 GT16 GT17 GT18 GT23 GT24 GT19 GT20 GT21 GT22 DS32 DS33 DS34 DS35 DS43 DS44 LG13 KG13 KG14 KG15 KG16 KG17 KG18 KG19 OX05 OX06 OX07 OX08 OX09 OX11 OX13 XS13 XS23 XS24 XS25 XS26 TT13 TT14 TT15',
  };
  const THI_TEN = { '10': 'Thi vào lớp 10', 'thpt': 'Thi tốt nghiệp THPT' };
  Object.keys(HAY_THI).forEach((k) => { HAY_THI[k] = HAY_THI[k].split(' ').map((x) => BK.theoMa[x]).filter(Boolean); HAY_THI[k].forEach((m) => { m.thi = k; }); });

  // ------------------------------------------------------------------ biểu tượng
  const sv = (p, vb = '0 0 24 24') => `<svg class="i" viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const IC = {
    so: sv('<path d="M5 7h3v10M5 17h6M13 8.5a2.5 2.5 0 1 1 4.2 1.8L13 15v2h5"/>'),
    ds: sv('<path d="M4 7l6 10M10 7l-6 10M14 6h3a2 2 0 0 1 0 4h-1a2 2 0 0 1 0 0h1.2a2.2 2.2 0 0 1 0 4.4H14M14 18h6"/>'),
    hs: sv('<path d="M3 20h18M4 21V3"/><path d="M5 17c3-9 6-9 8-4s4 5 7-6" stroke-width="2.2"/>'),
    lg: sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 12l6-5M12 12h6M18 7v5"/>'),
    hp: sv('<path d="M12 3.5l9 16.5H3z"/><path d="M8 20v-3"/>'),
    dt: sv('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="1.3"/><path d="M5 16l14-8"/>'),
    cm: sv('<path d="M9 11l2.5 2.5L17 8"/><path d="M5 4h14v16H5z"/>'),
    vt: sv('<path d="M4 19L18 5M18 5h-6M18 5v6"/><path d="M4 19h9" opacity=".5"/>'),
    kg: sv('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'),
    ox: sv('<path d="M10 14V3M10 14l10 4M10 14l-7 6"/><circle cx="16" cy="8" r="1.6"/>'),
    tk: sv('<path d="M4 20h16M6 20v-6M10.5 20V8M15 20v-9M19.5 20V4"/>'),
    xs: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.3"/><circle cx="15.5" cy="15.5" r="1.3"/><circle cx="12" cy="12" r="1.3"/>'),
    tt: sv('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'),
    bt: sv('<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9h17M3.5 14.5h17M9.5 4v16"/>'),
    home: sv('<path d="M3.5 11L12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/>'),
    tim: sv('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    cu: sv('<path d="M14.5 6.5l3 3M4 20l3.5-.8L19 7.7a2.1 2.1 0 0 0-3-3L4.8 16.5z"/>'),
    sao: sv('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z"/>'),
    in: sv('<path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2"/><path d="M7 14h10v6H7z"/>'),
    link: sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    trang: sv('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    toi: sv('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'),
    menu: sv('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    hd: sv('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/>'),
    trai: sv('<path d="M15 5l-7 7 7 7"/>'), phai: sv('<path d="M9 5l7 7-7 7"/>'),
    lop: sv('<path d="M3 8.5L12 4l9 4.5-9 4.5z"/><path d="M7 10.5V16c2.5 2 7.5 2 10 0v-5.5"/>'),
    chep: sv('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    gio: sv('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
  };
  const PHAN = {
    dn: ['Khái niệm', 'xanh', sv('<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>')],
    ct: ['Công thức', 'cham', sv('<path d="M18 5H6l6 7-6 7h12"/>')],
    tc: ['Tính chất', 'ngoc', sv('<path d="M5 12l4 4 10-10"/>')],
    hinh: ['Hình minh họa', 'xanhla', sv('<path d="M4 18L10 6l4 8 2-3 4 7z"/>')],
    bc: ['Bản chất – Chứng minh', 'tim', sv('<circle cx="12" cy="10" r="5.5"/><path d="M9.5 19h5M10 21.5h4M12 15.5V19"/>')],
    vd: ['Ví dụ có lời giải', 'luc', sv('<path d="M8 4h8l4 4v12H4V4z"/><path d="M8 12h8M8 16h5"/>')],
    dang: ['Dạng bài thường gặp', 'cam', sv('<path d="M4 6h16M4 12h10M4 18h13"/>')],
    loi: ['Lỗi sai cần tránh', 'do', sv('<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>')],
    nho: ['Ghi nhớ nhanh', 'vang', sv('<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8L3.5 9.2l5.9-.8z"/>')],
    ud: ['Ứng dụng thực tế', 'hong', sv('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>')],
    cc: ['Công cụ tính nhanh', 'cham', IC.cu.replace('class="i"', 'class="i"')],
    bang: ['Bảng tra', 'xam', IC.bt],
    khac: ['', 'xam', sv('<circle cx="12" cy="12" r="3"/>')],
  };

  // ------------------------------------------------------------------ khung
  const cdMau = (c) => `--m:${c.mau};--m2:${c.mau2}`;
  function dungKhung() {
    $('#nav').innerHTML =
      `<a href="#/" data-r="home">${IC.home}<span>Trang chủ</span></a>` +
      `<div class="nav-nhom">Chuyên đề</div>` +
      BK.cd.map((c) => `<a href="#/cd/${c.id}" data-r="cd/${c.id}" style="${cdMau(c)}"><span class="nav-ic">${IC[c.id]}</span><span>${esc(c.ten)}</span><em>${c.muc.length}</em></a>`).join('') +
      `<div class="nav-nhom">Tiện ích</div>` +
      `<a href="#/cong-cu" data-r="cong-cu">${IC.cu}<span>Công cụ tương tác</span><em>${BK.congCu.length}</em></a>` +
      `<a href="#/hay-thi/${S.lop && S.lop < 10 ? '10' : 'thpt'}" data-r="hay-thi">${IC.lop}<span>Hay ra đề thi</span><em>${HAY_THI['10'].length + HAY_THI.thpt.length}</em></a>` +
      `<a href="#/da-luu" data-r="da-luu">${IC.sao}<span>Đã lưu & gần đây</span></a>` +
      `<a href="#/huong-dan" data-r="huong-dan">${IC.hd}<span>Hướng dẫn & cài app</span></a>`;
    $('#phienBan').textContent = 'Phiên bản ' + VERSION.split('.').slice(0, 3).reverse().join('/') + (VERSION.split('.')[3] ? ' (lần ' + VERSION.split('.')[3] + ')' : '');
    $$('#nutToi, #heroToi').forEach((x) => { x.innerHTML = S.toi === 'toi' ? IC.trang : IC.toi; });
    document.documentElement.dataset.theme = S.toi || '';
  }

  // ------------------------------------------------------------------ thẻ mục (danh sách)
  const lopChip = (m) => m.lop.length ? `<span class="chip-lop">${BK.lopChu(m.lop)}</span>` : '';
  const mucChip = (m) => m.muc !== 'CB' ? `<span class="chip-muc ${m.muc}">${BK.MUC_DO[m.muc] || m.muc}</span>` : '';
  function theMuc(m, nho) {
    const c = BK.theoCd[m.cd];
    return `<a class="the-muc${nho ? ' nho' : ''}" href="#/m/${m.ma}" style="${cdMau(c)}">
      <div class="tm-dau"><span class="ma">${m.ma}</span>${lopChip(m)}${mucChip(m)}${m.thi ? '<span class="chip-thi">Hay thi</span>' : ''}${S.fav.includes(m.ma) ? '<span class="sao-on">★</span>' : ''}</div>
      <b>${esc(m.ten)}</b>
      ${!nho && m.ct0 && m.ct0.length < 90 && !/\\text/.test(m.ct0) ? `<div class="tm-ct" data-ma="${m.ma}">${BK.tex(m.ct0)}</div>` : !nho && m.tom ? `<p>${BK.dong(m.tom)}</p>` : ''}
    </a>`;
  }

  // ------------------------------------------------------------------ TRANG CHỦ
  function veHome() {
    datTieuDe('');
    const tong = BK.muc.length, ct = BK.muc.reduce((s, m) => s + m.nhomCt, 0), vd = BK.muc.reduce((s, m) => s + m.soVd, 0);
    const homNay = chonHomNay(0);
    const goiY = ['Pythagore', 'Delta', 'Hằng đẳng thức', 'Đạo hàm', 'Công thức lượng giác', 'Tích phân', 'Tổ hợp', 'Góc nội tiếp', 'Thể tích hình chóp', 'Phương sai'];
    const lopDem = (n) => BK.muc.filter((m) => m.lop.includes(n)).length;
    const gan = S.gan.map((x) => BK.theoMa[x]).filter(Boolean).slice(0, 6);
    const fav = S.fav.map((x) => BK.theoMa[x]).filter(Boolean).slice(0, 6);
    $('#noi').innerHTML = `
    <section class="hero">
      <div class="hero-nen" aria-hidden="true">${nenToan()}</div>
      <div class="hero-phai">
        <div class="hero-luot" id="heroLuot" hidden></div>
        <a class="nut-kinh" href="#/huong-dan" title="Hướng dẫn" aria-label="Hướng dẫn"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.2v.3"/></svg></a>
        <button class="nut-kinh" id="heroToi" title="Giao diện sáng / tối" aria-label="Giao diện sáng / tối">${S.toi === 'toi' ? IC.trang : IC.toi}</button>
      </div>
      <div class="hero-trong">
        <div class="hero-nhan">${IC.lop} Lớp Toán thầy An – cô Anh</div>
        <h1>Bách khoa toàn thư <span>Toán học</span></h1>
        <p class="hero-mo">Tra cứu toàn bộ kiến thức Toán lớp 6 – 12 theo chương trình GDPT 2018, bộ sách <b>Kết nối tri thức</b>: định nghĩa, công thức, hình minh họa, ví dụ giải chi tiết, dạng bài và lỗi sai thường gặp.</p>
        <button class="hero-tim" id="heroTim">${IC.tim}<span>Tìm kiến thức, công thức, định lý…</span><kbd>Ctrl K</kbd></button>
        <div class="goi-y">${goiY.map((g) => `<button class="chip-trong" data-q="${esc(g)}">${esc(g)}</button>`).join('')}</div>
      </div>
      <div class="hero-so">
        <div><b>${tong}</b><span>mục kiến thức</span></div><div><b>${ct}</b><span>công thức</span></div><div><b>${vd}</b><span>ví dụ giải mẫu</span></div><div><b>${BK.congCu.length}</b><span>công cụ tương tác</span></div>
      </div>
    </section>

    <section class="khoi-trang">
      <div class="tieu-khoi"><h2>Tra cứu theo lớp</h2><p>Chỉ hiện kiến thức có trong chương trình của lớp đó</p></div>
      <div class="lop-toi"><span>${IC.lop} Lớp của tôi:</span>${[6, 7, 8, 9, 10, 11, 12].map((n) => `<button class="chip${S.lop === n ? ' on' : ''}" data-lt="${n}">${n}</button>`).join('')}<button class="chip${S.lop ? '' : ' on'}" data-lt="0">Chưa chọn</button><em>${S.lop ? `Ưu tiên kiến thức lớp ${S.lop} khi tìm kiếm, lọc chuyên đề và gợi ý mỗi ngày` : 'Chọn lớp để app ưu tiên kiến thức của lớp bạn'}</em></div>
      <div class="luoi-lop">${[6, 7, 8, 9, 10, 11, 12].map((n) => `<a class="o-lop ${n < 10 ? 'thcs' : 'thpt'}${S.lop === n ? ' cua-toi' : ''}" href="#/lop/${n}">${S.lop === n ? '<i>Lớp của tôi</i>' : ''}<span>Lớp</span><b>${n}</b><em>${lopDem(n)} mục</em></a>`).join('')}</div>
    </section>

    <section class="khoi-trang">
      <div class="tieu-khoi"><h2>Ôn thi – kiến thức hay ra đề</h2><p>Tổng hợp theo cấu trúc đề những năm gần đây</p></div>
      <div class="luoi-thi">${['10', 'thpt'].map((k) => `<a class="o-thi t${k}" href="#/hay-thi/${k}"><span class="cd-ic">${IC.lop}</span><div><b>${THI_TEN[k]}</b><p>${HAY_THI[k].length} mục kiến thức thường gặp · ${k === '10' ? 'lớp 9' : 'lớp 11 – 12'}</p></div>${IC.phai}</a>`).join('')}</div>
    </section>

    <section class="khoi-trang">
      <div class="tieu-khoi"><h2>Tra cứu theo chuyên đề</h2><p>${BK.cd.length} chuyên đề xuyên suốt từ lớp 6 đến lớp 12</p></div>
      <div class="luoi-cd">${BK.cd.map((c) => `<a class="o-cd" href="#/cd/${c.id}" style="${cdMau(c)}"><span class="cd-ic">${IC[c.id]}</span><div><b>${esc(c.ten)}</b><p>${esc(c.mo)}</p></div><em>${c.muc.length}</em></a>`).join('')}</div>
    </section>

    <section class="khoi-trang hai-cot">
      ${homNay ? `<div class="the-ngay" id="theNgay" style="${cdMau(BK.theoCd[homNay.cd])}">${theNgay(homNay)}</div>` : ''}
      <div class="the-cu">
        <div class="tieu-khoi nho"><h2>Công cụ tương tác</h2><a href="#/cong-cu">Tất cả ${IC.phai}</a></div>
        <div class="luoi-cu">${['vtlg', 'dothi', 'ptb2', 'tamgiac', 'thongke', 'khoi'].map((k) => { const t = CONGCU[k], c = BK.theoCd[t.cd]; return `<a class="o-cu" href="#/cong-cu/${k}" style="${cdMau(c)}"><span class="cd-ic">${IC[t.cd]}</span><b>${esc(t.ten)}</b></a>`; }).join('')}</div>
      </div>
    </section>

    ${gan.length || fav.length ? `<section class="khoi-trang hai-cot">
      <div><div class="tieu-khoi nho"><h2>${IC.gio} Xem gần đây</h2><a href="#/da-luu">Xem hết ${IC.phai}</a></div><div class="ds-gon">${gan.map((m) => theMuc(m, true)).join('') || '<p class="mo">Chưa có.</p>'}</div></div>
      <div><div class="tieu-khoi nho"><h2>${IC.sao} Đã lưu</h2><a href="#/da-luu">Xem hết ${IC.phai}</a></div><div class="ds-gon">${fav.map((m) => theMuc(m, true)).join('') || '<p class="mo">Bấm ☆ trên trang kiến thức để lưu.</p>'}</div></div>
    </section>` : ''}

    <section class="khoi-trang">
      <div class="tieu-khoi"><h2>Bảng tra nhanh</h2><a href="#/cd/bt">Tất cả ${IC.phai}</a></div>
      <div class="dai-chip">${BK.theoCd.bt.muc.map((m) => `<a class="chip-bang" href="#/m/${m.ma}">${esc(m.ten)}</a>`).join('')}</div>
    </section>`;
    $('#heroTim').onclick = () => moTim('');
    veLuot();
    $$('.lop-toi .chip').forEach((b) => { b.onclick = () => { S.lop = +b.dataset.lt; luu(); dungKhung(); dinhTuyen(); bao(S.lop ? 'Đã chọn lớp ' + S.lop : 'Đã bỏ chọn lớp'); }; });
    ganDoiNgay();
    $$('.goi-y button').forEach((b) => { b.onclick = () => moTim(b.dataset.q); });
  }
  // Kiến thức hôm nay: đổi theo ngày, ưu tiên lớp của tôi; nút "Mục khác" xoay vòng
  let lechNgay = 0;
  function chonHomNay(lech) {
    let ds = BK.muc.filter((m) => m.ct0 && m.cd !== 'bt' && m.ct0.length < 80);
    if (S.lop) { const t = ds.filter((m) => m.lop.includes(S.lop)); if (t.length >= 5) ds = t; }
    const d = new Date(); const k = (d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate() + lech * 7) % ds.length;
    return ds[k];
  }
  function theNgay(m) {
    const vd = m.phan.find((s) => s.loai === 'vd'); const i = vd ? vd.dong.findIndex((l) => l.startsWith('?')) : -1;
    const de = i >= 0 ? vd.dong[i].replace(/^\?\s*/, '') : '', giai = i >= 0 ? vd.dong.slice(i + 1).filter((l) => !l.startsWith('?')) : [];
    const het = giai.length ? vd.dong.slice(i + 1).findIndex((l) => l.startsWith('?')) : -1; const giai1 = het >= 0 ? vd.dong.slice(i + 1, i + 1 + het) : giai;
    return `<div class="nhan-nho">${IC.sao} Kiến thức hôm nay<span>${esc(BK.theoCd[m.cd].ten)} · ${BK.lopChu(m.lop)}</span></div>
      <a href="#/m/${m.ma}"><b>${esc(m.ten)}</b></a><div class="ct-to">${BK.tex(m.ct0, true)}</div><p>${BK.dong(m.tom)}</p>
      ${de ? `<div class="ngay-vd"><div><span class="vd-so">Ví dụ</span>${BK.dong(de)}</div>${giai1.length ? `<details><summary>Xem lời giải</summary><div class="vd-giai">${BK.khoi(giai1)}</div></details>` : ''}</div>` : ''}
      <div class="ngay-nut"><a class="nut nho" href="#/m/${m.ma}">Xem đầy đủ ${IC.phai}</a><button class="nut nho phu" id="ngayKhac">${IC.gio} Mục khác</button></div>`;
  }
  function ganDoiNgay() {
    const b = $('#ngayKhac'); if (!b) return;
    b.onclick = () => { lechNgay++; const m = chonHomNay(lechNgay), el = $('#theNgay'); el.setAttribute('style', cdMau(BK.theoCd[m.cd])); el.innerHTML = theNgay(m); ganDoiNgay(); };
  }

  // ------------------------------------------------------------------ HAY RA ĐỀ THI
  function veHayThi(k) {
    if (!HAY_THI[k]) k = 'thpt';
    datTieuDe('Hay ra đề – ' + THI_TEN[k]);
    const ds = HAY_THI[k];
    $('#noi').innerHTML = `
      <div class="dau-cd lop ${k === '10' ? 'thcs' : 'thpt'}"><span class="so-lop">${IC.lop}</span><div><div class="vet"><a href="#/">Trang chủ</a> › Ôn thi</div><h1>Kiến thức hay ra đề: ${THI_TEN[k]}</h1><p>${ds.length} mục thường gặp trong đề ${k === '10' ? 'tuyển sinh vào lớp 10 (kiến thức lớp 9)' : 'thi tốt nghiệp THPT (kiến thức lớp 11 – 12)'}, xếp theo chuyên đề. Mục có nhãn <span class="chip-thi">Hay thi</span> cũng được đánh dấu ở mọi trang.</p></div></div>
      <div class="loc-lop">${['10', 'thpt'].map((x) => `<a class="chip${x === k ? ' on' : ''}" href="#/hay-thi/${x}">${THI_TEN[x]}</a>`).join('')}</div>
      ${BK.cd.map((c) => { const ms = ds.filter((m) => m.cd === c.id); return ms.length ? `<section class="nhom-cd"><h2 style="${cdMau(c)}"><span class="cd-ic nho">${IC[c.id]}</span>${esc(c.ten)}<em>${ms.length}</em></h2><div class="luoi-muc">${ms.map((m) => theMuc(m)).join('')}</div></section>` : ''; }).join('')}`;
  }

  function nenToan() {
    const ct = ['a^2+b^2=c^2', '\\Delta=b^2-4ac', '\\sin^2x+\\cos^2x=1', "(x^n)'=nx^{n-1}", '\\int_a^b f(x)\\,dx', 'C_n^k=\\frac{n!}{k!(n-k)!}', 'e^{i\\pi}+1=0', 'S=\\pi R^2', 'V=\\frac13Sh', '\\log_a(xy)=\\log_ax+\\log_ay', '\\vec a\\cdot\\vec b', 'u_n=u_1q^{n-1}'];
    const vt = [[4, 12], [62, 8], [80, 40], [18, 62], [50, 70], [86, 76], [34, 30], [70, 22], [8, 86], [44, 90], [92, 56], [26, 44]];
    return ct.map((t, i) => `<span style="left:${vt[i][0]}%;top:${vt[i][1]}%;transform:rotate(${(i % 3 - 1) * 8}deg)">${BK.tex(t)}</span>`).join('');
  }

  // ------------------------------------------------------------------ CHUYÊN ĐỀ
  function veCd(id) {
    const c = BK.theoCd[id]; if (!c) return ve404();
    datTieuDe(c.ten);
    const loc = S.lop;
    const ds = c.muc.filter((m) => !loc || m.lop.includes(loc) || !m.lop.length);
    const nhom = c.nhom.length ? c.nhom : [''];
    const lopCo = [...new Set(c.muc.flatMap((m) => m.lop))].sort((a, b) => a - b);
    $('#noi').innerHTML = `
      <div class="dau-cd" style="${cdMau(c)}"><span class="cd-ic to">${IC[c.id]}</span><div><div class="vet"><a href="#/">Trang chủ</a> › Chuyên đề</div><h1>${esc(c.ten)}</h1><p>${esc(c.mo)}</p></div><em>${c.muc.length} mục</em></div>
      ${lopCo.length > 1 ? `<div class="loc-lop"><span>Lọc theo lớp:</span><button class="chip${loc ? '' : ' on'}" data-l="0">Tất cả</button>${lopCo.map((n) => `<button class="chip${loc === n ? ' on' : ''}" data-l="${n}">Lớp ${n}</button>`).join('')}</div>` : ''}
      ${nhom.map((n) => { const ms = ds.filter((m) => (m.nhom || '') === n); return ms.length ? `<section class="nhom-cd">${n ? `<h2 style="${cdMau(c)}">${esc(n)}<em>${ms.length}</em></h2>` : ''}<div class="luoi-muc">${ms.map((m) => theMuc(m)).join('')}</div></section>` : ''; }).join('') || '<p class="trong">Không có mục nào ở lớp này trong chuyên đề.</p>'}`;
    $$('.loc-lop .chip').forEach((b) => { b.onclick = () => { S.lop = +b.dataset.l; luu(); veCd(id); }; });
  }

  // ------------------------------------------------------------------ THEO LỚP
  function veLop(n) {
    n = +n; if (!(n >= 6 && n <= 12)) return ve404();
    datTieuDe('Lớp ' + n);
    const cap = n < 10 ? 'THCS' : 'THPT';
    $('#noi').innerHTML = `
      <div class="dau-cd lop ${n < 10 ? 'thcs' : 'thpt'}"><span class="so-lop">${n}</span><div><div class="vet"><a href="#/">Trang chủ</a> › Theo lớp</div><h1>Kiến thức Toán lớp ${n}</h1><p>${cap} · Kết nối tri thức với cuộc sống · gồm cả kiến thức lớp ${n} học lại hoặc mở rộng từ lớp dưới</p></div></div>
      <div class="loc-lop">${[6, 7, 8, 9, 10, 11, 12].map((k) => `<a class="chip${k === n ? ' on' : ''}" href="#/lop/${k}">Lớp ${k}</a>`).join('')}</div>
      ${BK.cd.map((c) => { const ms = c.muc.filter((m) => m.lop.includes(n)); return ms.length ? `<section class="nhom-cd"><h2 style="${cdMau(c)}"><span class="cd-ic nho">${IC[c.id]}</span>${esc(c.ten)}<em>${ms.length}</em></h2><div class="luoi-muc">${ms.map((m) => theMuc(m)).join('')}</div></section>` : ''; }).join('')}`;
  }

  // ------------------------------------------------------------------ TRANG KIẾN THỨC
  function veMuc(ma) {
    const m = BK.theoMa[ma]; if (!m) return ve404();
    const c = BK.theoCd[m.cd];
    datTieuDe(m.ten);
    S.gan = [ma].concat(S.gan.filter((x) => x !== ma)).slice(0, 30); luu();
    const i = c.muc.indexOf(m), truoc = c.muc[i - 1], sau = c.muc[i + 1];
    const phan = m.phan.filter((s) => s.loai !== 'lq');
    const daLuu = S.fav.includes(ma);
    $('#noi').innerHTML = `
    <article class="bai" style="${cdMau(c)}">
      <header class="dau-bai">
        <div class="vet"><a href="#/">Trang chủ</a> › <a href="#/cd/${c.id}">${esc(c.ten)}</a>${m.nhom ? ' › ' + esc(m.nhom) : ''}</div>
        <div class="tieu-bai"><span class="cd-ic to">${IC[c.id]}</span><div><h1>${esc(m.ten)}</h1>
          <div class="meta"><span class="ma">${m.ma}</span>${m.lop.length > 3 && /–/.test(BK.lopChu(m.lop)) ? `<span class="chip-lop">${BK.lopChu(m.lop)}</span>` : m.lop.map((n) => `<a class="chip-lop" href="#/lop/${n}">Lớp ${n}</a>`).join('')}<span class="chip-muc ${m.muc}">${BK.MUC_DO[m.muc] || m.muc}</span>${m.thi ? `<a class="chip-thi" href="#/hay-thi/${m.thi}">Hay ra đề ${m.thi === '10' ? 'thi vào 10' : 'thi THPT'}</a>` : ''}${m.en ? `<span class="en">${esc(m.en)}</span>` : ''}</div></div></div>
        <div class="tac-vu">
          <button class="nut ${daLuu ? 'on' : ''}" id="nutLuu">${IC.sao}<span>${daLuu ? 'Đã lưu' : 'Lưu'}</span></button>
          <button class="nut" id="nutIn">${IC.in}<span>In / PDF</span></button>
          <button class="nut" id="nutChep">${IC.link}<span>Chép liên kết</span></button>
        </div>
        ${phan.length > 2 ? `<nav class="muc-luc">${phan.map((s, k) => `<a href="#p${k}" data-k="${k}">${esc(s.tieu)}</a>`).join('')}</nav>` : ''}
      </header>
      ${m.muc === 'NC' ? '<div class="canhbao nc">Nội dung <b>nâng cao</b> — ngoài chương trình SGK chính khóa, dùng cho học sinh khá giỏi, ôn thi chuyên và học sinh giỏi.</div>' : ''}
      ${phan.map((s, k) => vePhan(s, k)).join('')}
      ${m.lq.length ? `<section class="phan lq"><h2>${sv('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')}Kiến thức liên quan</h2><div class="luoi-muc nho">${m.lq.map((x) => BK.theoMa[x]).filter(Boolean).map((x) => theMuc(x, true)).join('')}</div></section>` : ''}
      <nav class="truoc-sau">${truoc ? `<a href="#/m/${truoc.ma}">${IC.trai}<span><em>Trước</em>${esc(truoc.ten)}</span></a>` : '<span></span>'}${sau ? `<a class="sau" href="#/m/${sau.ma}"><span><em>Tiếp theo</em>${esc(sau.ten)}</span>${IC.phai}</a>` : '<span></span>'}</nav>
    </article>`;
    // công cụ nhúng
    $$('.cc-nhung').forEach((el) => { const t = CONGCU[el.dataset.k]; if (t) { el.innerHTML = t.html(); try { t.chay(el); } catch (e) { console.error(e); } } });
    $('#nutLuu').onclick = () => { const on = !S.fav.includes(ma); S.fav = on ? [ma].concat(S.fav) : S.fav.filter((x) => x !== ma); luu(); $('#nutLuu').classList.toggle('on', on); $('#nutLuu span').textContent = on ? 'Đã lưu' : 'Lưu'; bao(on ? 'Đã lưu vào mục Đã lưu' : 'Đã bỏ lưu'); };
    $('#nutIn').onclick = () => { $$('details').forEach((d) => { d.open = true; }); window.print(); };
    $('#nutChep').onclick = () => chep(location.href, 'Đã chép liên kết');
    $$('.muc-luc a').forEach((a) => { a.onclick = (e) => { e.preventDefault(); const el = $('#p' + a.dataset.k); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    $$('.chep-ct').forEach((b) => { b.onclick = () => chep(b.dataset.t, 'Đã chép mã LaTeX'); });
    // công thức dài: cho thẻ chiếm trọn hàng thay vì bị cắt
    const noRong = () => $$('.ct-the .ct-to').forEach((el) => { if (el.scrollWidth > el.clientWidth + 2) el.parentNode.classList.add('rong'); });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(noRong));
    $$('.mo-het').forEach((b) => { b.onclick = () => { const d = b.closest('.phan').querySelectorAll('details'); const mo = [...d].some((x) => !x.open); d.forEach((x) => { x.open = mo; }); b.textContent = mo ? 'Thu gọn lời giải' : 'Mở tất cả lời giải'; }; });
  }

  function vePhan(s, k) {
    const [tenMd, mau, ic] = PHAN[s.loai] || PHAN.khac;
    const tieu = ['ví dụ', 'lỗi sai', 'dạng bài', 'hình', 'công cụ', 'công thức', 'ghi nhớ'].includes((s.tieu || '').toLowerCase()) && tenMd ? tenMd : (s.tieu || tenMd);
    let than = '';
    if (s.loai === 'ct') {
      const ds = []; let ghi = [];
      for (const l of s.dong) {
        const t = l.trim(); if (!t) continue;
        if (t.startsWith('>')) { ghi.push(t.replace(/^>\s*/, '')); continue; }
        let nhan = '', f = t; if (t.includes('::')) { nhan = t.split('::')[0].trim(); f = t.split('::').slice(1).join('::').trim(); }
        ds.push(`<div class="ct-the">${nhan ? `<div class="ct-nhan">${BK.dong(nhan)}</div>` : ''}<div class="ct-to">${BK.tex(f, true)}</div><button class="chep-ct" title="Chép mã LaTeX" data-t="${esc(f)}">${IC.chep}</button></div>`);
      }
      than = `<div class="luoi-ct${ds.length === 1 ? ' mot' : ''}">${ds.join('')}</div>` + (ghi.length ? BK.khoi(ghi.map((g) => '> ' + g)) : '');
    } else if (s.loai === 'hinh') {
      than = '<div class="luoi-hinh">' + s.dong.filter((l) => l.trim()).map((l) => {
        const [dau, cap] = l.split(' | ').map((x) => x.trim()); const i = dau.indexOf(':'); const key = (i > 0 ? dau.slice(0, i) : dau).trim(), arg = i > 0 ? dau.slice(i + 1).trim() : '';
        let h = ''; try { h = HINH[key] ? HINH[key](arg) : `<p class="loi">Chưa có hình “${esc(key)}”</p>`; } catch (e) { h = `<p class="loi">Lỗi vẽ hình ${esc(key)}</p>`; }
        return `<figure>${h}${cap ? `<figcaption>${BK.dong(cap)}</figcaption>` : ''}</figure>`;
      }).join('') + '</div>';
    } else if (s.loai === 'vd') {
      const vd = []; let cur = null;
      for (const l of s.dong) { if (l.startsWith('?')) { cur = { de: l.replace(/^\?\s*/, ''), giai: [] }; vd.push(cur); } else if (cur) cur.giai.push(l); }
      than = (vd.length > 1 ? '<button class="mo-het">Mở tất cả lời giải</button>' : '') + vd.map((v, j) => `<div class="vi-du"><div class="vd-de"><span class="vd-so">Ví dụ ${j + 1}</span>${BK.dong(v.de)}</div>${v.giai.some((x) => x.trim()) ? `<details${vd.length === 1 ? ' open' : ''}><summary>Xem lời giải</summary><div class="vd-giai">${BK.khoi(v.giai)}</div></details>` : ''}</div>`).join('');
    } else if (s.loai === 'cc') {
      than = s.dong.map((l) => l.trim()).filter(Boolean).map((k2) => `<div class="cc-nhung" data-k="${esc(k2)}"></div><a class="mo-cc" href="#/cong-cu/${esc(k2)}">Mở công cụ toàn màn hình ${IC.phai}</a>`).join('');
    } else if (s.loai === 'bang') {
      const nhom = []; let tho = [];
      for (const l of s.dong) { const mm = l.trim().match(/^gen:\s*(\w+)/); if (mm) { if (tho.length) { nhom.push(BK.khoi(tho)); tho = []; } nhom.push(BANG[mm[1]] ? BANG[mm[1]]() : ''); } else tho.push(l); }
      if (tho.length) nhom.push(BK.khoi(tho));
      than = nhom.join('');
    } else if (s.loai === 'loi') {
      than = BK.khoi(s.dong.map((l) => l.replace(/^[-•]\s*/, '- ')));
    } else than = BK.khoi(s.dong);
    return `<section class="phan p-${s.loai} m-${mau}" id="p${k}"><h2><span class="p-ic">${ic}</span>${esc(tieu)}</h2><div class="than">${than}</div></section>`;
  }

  // ------------------------------------------------------------------ CÔNG CỤ
  function veCongCu(k) {
    if (k) {
      const t = CONGCU[k]; if (!t) return ve404();
      datTieuDe(t.ten);
      const c = BK.theoCd[t.cd];
      const dung = BK.muc.filter((m) => m.phan.some((s) => s.loai === 'cc' && s.dong.some((d) => d.trim() === k)));
      $('#noi').innerHTML = `<div class="dau-cd" style="${cdMau(c)}"><span class="cd-ic to">${IC[t.cd]}</span><div><div class="vet"><a href="#/">Trang chủ</a> › <a href="#/cong-cu">Công cụ</a></div><h1>${esc(t.ten)}</h1><p>${esc(t.mo)}</p></div></div><section class="phan cc-trang" style="${cdMau(c)}"><div class="than" id="ccThan">${t.html()}</div></section>${dung.length ? `<section class="phan lq"><h2>Kiến thức dùng công cụ này</h2><div class="luoi-muc nho">${dung.map((m) => theMuc(m, true)).join('')}</div></section>` : ''}`;
      t.chay($('#ccThan'));
      return;
    }
    datTieuDe('Công cụ tương tác');
    $('#noi').innerHTML = `<div class="dau-cd" style="--m:#4f46e5;--m2:#818cf8"><span class="cd-ic to">${IC.cu}</span><div><div class="vet"><a href="#/">Trang chủ</a></div><h1>Công cụ tương tác</h1><p>Kéo, thả, nhập số — xem ngay kết quả và lời giải từng bước</p></div></div>
      <div class="luoi-cd">${BK.congCu.map((k2) => { const t = CONGCU[k2], c = BK.theoCd[t.cd]; return `<a class="o-cd" href="#/cong-cu/${k2}" style="${cdMau(c)}"><span class="cd-ic">${IC[t.cd]}</span><div><b>${esc(t.ten)}</b><p>${esc(t.mo)}</p></div></a>`; }).join('')}</div>`;
  }

  // ------------------------------------------------------------------ ĐÃ LƯU
  function veDaLuu() {
    datTieuDe('Đã lưu & gần đây');
    const fav = S.fav.map((x) => BK.theoMa[x]).filter(Boolean), gan = S.gan.map((x) => BK.theoMa[x]).filter(Boolean);
    $('#noi').innerHTML = `<div class="dau-cd" style="--m:#ca8a04;--m2:#facc15"><span class="cd-ic to">${IC.sao}</span><div><div class="vet"><a href="#/">Trang chủ</a></div><h1>Đã lưu & xem gần đây</h1><p>Lưu trên máy này (không cần tài khoản)</p></div></div>
      <section class="nhom-cd"><h2>Đã lưu<em>${fav.length}</em></h2>${fav.length ? `<div class="luoi-muc">${fav.map((m) => theMuc(m)).join('')}</div>` : '<p class="trong">Chưa lưu mục nào. Bấm nút ☆ Lưu ở đầu trang kiến thức.</p>'}</section>
      <section class="nhom-cd"><h2>Xem gần đây<em>${gan.length}</em>${gan.length ? '<button class="nut nho" id="xoaGan">Xóa lịch sử</button>' : ''}</h2>${gan.length ? `<div class="luoi-muc">${gan.map((m) => theMuc(m)).join('')}</div>` : '<p class="trong">Chưa có.</p>'}</section>`;
    const x = $('#xoaGan'); if (x) x.onclick = () => { S.gan = []; luu(); veDaLuu(); };
  }

  // ------------------------------------------------------------------ HƯỚNG DẪN
  let suKienCai = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); suKienCai = e; const b = $('#nutCai'); if (b) b.hidden = false; });
  function veHuongDan() {
    datTieuDe('Hướng dẫn');
    const daCai = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    $('#noi').innerHTML = `<div class="dau-cd" style="--m:#0891b2;--m2:#22d3ee"><span class="cd-ic to">${IC.hd}</span><div><div class="vet"><a href="#/">Trang chủ</a></div><h1>Hướng dẫn sử dụng</h1><p>Dùng trên máy tính, iPad, điện thoại — tra cứu được cả khi không có mạng</p></div></div>
    <section class="phan m-xanh"><h2>Cài thành ứng dụng</h2><div class="than">${daCai ? '<p>✅ Bạn đang dùng bản đã cài.</p>' : `
      <button class="nut chinh" id="nutCai" ${suKienCai ? '' : 'hidden'}>Cài ngay</button> <button class="nut" id="nutHdCai">Xem cách cài trên máy này</button>
      <ul class="ds"><li><b>iPhone, iPad (Safari):</b> bấm nút <b>Chia sẻ</b> ⬆ › <b>Thêm vào MH chính</b>.</li><li><b>Android (Chrome):</b> bấm <b>⋮</b> › <b>Cài đặt ứng dụng</b> (hoặc Thêm vào màn hình chính).</li><li><b>Máy tính (Chrome, Edge):</b> bấm biểu tượng cài đặt ở cuối thanh địa chỉ.</li></ul>`}
      <p>Sau lần mở đầu tiên, toàn bộ dữ liệu được lưu trên máy: tra cứu được khi mất mạng.</p></div></section>
    <section class="phan m-cham"><h2>Cách tra cứu</h2><div class="than"><ol class="ds">
      <li><b>Tìm nhanh:</b> bấm ô tìm (hoặc phím <kbd>Ctrl K</kbd>, <kbd>/</kbd>) rồi gõ tên kiến thức, có dấu hay không dấu đều được: “pytago”, “delta”, “dao ham”, “goc noi tiep”.</li>
      <li><b>Theo lớp:</b> ở Trang chủ chọn lớp — chỉ hiện kiến thức có trong chương trình lớp đó.</li>
      <li><b>Theo chuyên đề:</b> chọn chuyên đề ở thanh bên, lọc tiếp theo lớp.</li>
      <li>Mỗi trang kiến thức gồm: khái niệm, công thức, tính chất, hình minh họa, bản chất – chứng minh, ví dụ có lời giải (bấm “Xem lời giải”), dạng bài, lỗi sai cần tránh, kiến thức liên quan.</li>
      <li>Nhãn <span class="chip-muc VD">Vận dụng</span> và <span class="chip-muc NC">Nâng cao</span> giúp phân biệt kiến thức cơ bản trong SGK với phần mở rộng.</li>
      <li>Bấm <b>☆ Lưu</b> để đánh dấu công thức hay dùng; mục <b>Đã lưu & gần đây</b> giữ lịch sử tra cứu.</li>
      <li>Bấm <b>In / PDF</b> để in trang kiến thức (tự mở hết lời giải) hoặc lưu thành PDF.</li>
      <li>Bấm biểu tượng ⧉ cạnh công thức để chép mã LaTeX dán vào Word (Equation › LaTeX), MathType, Overleaf.</li></ol></div></section>
    <section class="phan m-xam"><h2>Thông tin</h2><div class="than"><p>Nội dung biên soạn theo chương trình GDPT 2018 và bộ SGK Toán <b>Kết nối tri thức với cuộc sống</b> lớp 6 – 12. Mã mục (DS, GT, LG, HH, DT, CM, VT, KG, OX, XS, TT, BT) giữ nguyên để giáo viên dẫn chiếu khi giảng dạy.</p><p>Phạm Văn An · 0848 355 888 · <a href="https://www.pva.edu.vn" target="_blank" rel="noopener">www.pva.edu.vn</a></p></div></section>`;
    const hb = $('#nutHdCai'); if (hb) hb.onclick = () => goiYCai(true);
    const b = $('#nutCai'); if (b) b.onclick = async () => { if (!suKienCai) return; suKienCai.prompt(); await suKienCai.userChoice; suKienCai = null; b.hidden = true; };
  }

  function ve404() { datTieuDe('Không tìm thấy'); $('#noi').innerHTML = '<div class="trong to"><h1>Không tìm thấy trang</h1><p><a href="#/">Về Trang chủ</a></p></div>'; }

  // ------------------------------------------------------------------ TÌM KIẾM (Ctrl K)
  let chon = 0, kq = [];
  function moTim(q) {
    $('#timHop').hidden = false; document.body.classList.add('khoa');
    const o = $('#timO'); o.value = q || ''; o.focus(); timNgay();
  }
  function dongTim() { $('#timHop').hidden = true; document.body.classList.remove('khoa'); }
  function timNgay() {
    const q = $('#timO').value.trim();
    kq = q ? BK.tim(q, 40) : S.gan.map((x) => BK.theoMa[x]).filter(Boolean).slice(0, 8);
    if (q && S.lop) kq = kq.filter((m) => m.lop.includes(S.lop)).concat(kq.filter((m) => !m.lop.includes(S.lop)));
    chon = 0;
    const ccKq = q ? BK.congCu.filter((k) => BK.boDau(CONGCU[k].ten + ' ' + CONGCU[k].mo).includes(BK.boDau(q))) : [];
    $('#timKq').innerHTML = (q ? '' : kq.length ? '<div class="tk-nhom">Xem gần đây</div>' : '<div class="tk-trong">Gõ tên kiến thức, định lý, công thức… (có dấu hoặc không dấu)</div>') +
      kq.map((m, i) => { const c = BK.theoCd[m.cd]; return `<a class="tk-dong${i ? '' : ' on'}" href="#/m/${m.ma}" style="${cdMau(c)}"><span class="cd-ic nho">${IC[m.cd]}</span><span class="tk-chu"><b>${noiBat(m.ten, q)}</b><em>${esc(c.ngan)}${m.nhom ? ' · ' + esc(m.nhom) : ''} · ${BK.lopChu(m.lop)}</em></span><span class="ma">${m.ma}</span></a>`; }).join('') +
      (ccKq.length ? '<div class="tk-nhom">Công cụ</div>' + ccKq.map((k) => `<a class="tk-dong" href="#/cong-cu/${k}"><span class="cd-ic nho">${IC.cu}</span><span class="tk-chu"><b>${esc(CONGCU[k].ten)}</b><em>${esc(CONGCU[k].mo)}</em></span></a>`).join('') : '') +
      (q && !kq.length && !ccKq.length ? '<div class="tk-trong">Không tìm thấy. Thử từ khóa ngắn hơn, ví dụ “tam giác”, “căn”, “log”.</div>' : '');
    $$('#timKq .tk-dong').forEach((a) => { a.onclick = () => dongTim(); });
  }
  function noiBat(ten, q) {
    if (!q) return esc(ten);
    const t = BK.boDau(ten), w = BK.boDau(q).split(/\s+/).filter(Boolean);
    const mark = new Array(ten.length).fill(false);
    w.forEach((x) => { let i = t.indexOf(x); while (i >= 0) { for (let j = i; j < i + x.length; j++) mark[j] = true; i = t.indexOf(x, i + 1); } });
    let h = '', on = false; for (let i = 0; i < ten.length; i++) { if (mark[i] !== on) { h += mark[i] ? '<mark>' : '</mark>'; on = mark[i]; } h += esc(ten[i]); }
    return h + (on ? '</mark>' : '');
  }

  // ------------------------------------------------------------------ tiện ích
  function datTieuDe(t) { document.title = (t ? t + ' · ' : '') + 'PVA Bách khoa Toán học'; }
  function chep(t, tb) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => bao(tb)).catch(() => { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); bao(tb); } catch (e) { /* bỏ qua */ } a.remove(); }); }
  let hgBao; function bao(t) { const b = $('#bao'); b.textContent = t; b.classList.add('hien'); clearTimeout(hgBao); hgBao = setTimeout(() => b.classList.remove('hien'), 1800); }

  // ------------------------------------------------------------------ định tuyến
  function dinhTuyen() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const [a, b] = h.split('/');
    document.body.classList.remove('mo-menu');
    document.body.classList.toggle('trang-chu', !a);
    if (!a) veHome(); else if (a === 'cd') veCd(b); else if (a === 'lop') veLop(b); else if (a === 'm') veMuc(b); else if (a === 'cong-cu') veCongCu(b); else if (a === 'da-luu') veDaLuu(); else if (a === 'huong-dan') veHuongDan(); else if (a === 'hay-thi') veHayThi(b); else if (a === 'tim') { veHome(); moTim(b || ''); } else ve404();
    const r = !a ? 'home' : a === 'm' ? 'cd/' + (BK.theoMa[b] || {}).cd : a === 'cong-cu' ? 'cong-cu' : a === 'hay-thi' ? 'hay-thi' : h;
    $$('#nav a, #duoi a').forEach((x) => x.classList.toggle('on', x.dataset.r === r));
    window.scrollTo(0, 0);
    suaThe();
  }

  // Thẻ mục: công thức rộng hơn thẻ thì thay bằng đoạn tóm tắt (tránh bị cắt cụt)
  function suaThe() {
    const lam = () => $$('.tm-ct[data-ma]').forEach((el) => {
      if (el.scrollWidth <= el.clientWidth + 2) return;
      const m = BK.theoMa[el.dataset.ma]; if (!m || !m.tom) return;
      const p = document.createElement('p'); p.innerHTML = BK.dong(m.tom); el.replaceWith(p);
    });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(lam));
  }
  window.addEventListener('resize', () => { clearTimeout(suaThe.h); suaThe.h = setTimeout(suaThe, 200); });

  // ------------------------------------------------------------------ khởi động
  dungKhung();
  window.addEventListener('hashchange', dinhTuyen);
  dinhTuyen();
  $('#nutTim').onclick = () => moTim('');
  $('#duoiTim').onclick = (e) => { e.preventDefault(); moTim(''); };
  $('#nutMenu').onclick = () => document.body.classList.toggle('mo-menu');
  $('#duoiMenu').onclick = (e) => { e.preventDefault(); document.body.classList.toggle('mo-menu'); };
  $('#mang').onclick = () => document.body.classList.remove('mo-menu');
  function doiToi() { S.toi = S.toi === 'toi' ? '' : 'toi'; luu(); dungKhung(); }
  $('#nutToi').onclick = doiToi;
  document.addEventListener('click', (e) => { if (e.target.closest('#heroToi')) doiToi(); });
  $('#timO').addEventListener('input', timNgay);
  $('#timHop').addEventListener('click', (e) => { if (e.target.id === 'timHop') dongTim(); });
  document.addEventListener('keydown', (e) => {
    const dangGo = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); moTim(''); return; }
    if (e.key === '/' && !dangGo && $('#timHop').hidden) { e.preventDefault(); moTim(''); return; }
    if ($('#timHop').hidden) return;
    const ds = $$('#timKq .tk-dong');
    if (e.key === 'Escape') dongTim();
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); chon = (chon + (e.key === 'ArrowDown' ? 1 : -1) + ds.length) % (ds.length || 1); ds.forEach((a, i) => a.classList.toggle('on', i === chon)); if (ds[chon]) ds[chon].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter' && ds[chon]) { e.preventDefault(); location.hash = ds[chon].getAttribute('href'); dongTim(); }
  });
  window.addEventListener('beforeprint', () => $$('details').forEach((d) => { d.open = true; }));

  // ------------------------------------------------------------------ chạy offline + tự cập nhật
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const coSan = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((r) => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') r.update().catch(() => {}); });
      setInterval(() => r.update().catch(() => {}), 30 * 60 * 1000);
    }).catch(() => {});
    let daTai = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (coSan && !daTai) { daTai = true; location.reload(); } });
  }


  // ------------------------------------------------------------------ LƯỢT TRUY CẬP (máy chủ Apps Script của pva.edu.vn)
  // Mỗi máy cộng tối đa 1 lượt / ngày (làm mới trang không cộng thêm). Chưa triển khai máy chủ thì ô đếm tự ẩn.
  var API_DEM = 'https://script.google.com/macros/s/AKfycbwYV7C4jNhW7FW7OaoOSy6tdjHGSXrBdYUt8PkV8JgzfuXCGoXntu6FuUiPuNJ5aKIv/exec';
  var luot = null; // var: veHome có thể chạy trước dòng này
  function veLuot() {
    const el = $('#heroLuot'); if (!el || !luot) return;
    const so = (n) => Number(n).toLocaleString('vi-VN');
    el.innerHTML = `<svg class="i" viewBox="0 0 24 24"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span><b>${so(luot.tong)}</b> lượt truy cập</span><i></i><span>Hôm nay <b>${so(luot.homnay)}</b></span>`;
    el.hidden = false;
  }
  (function demLuot() {
    if (location.protocol !== 'https:' || !window.fetch) return;
    const hn = new Date().toLocaleDateString('sv-SE'), moi = S.demNgay !== hn;
    fetch(API_DEM + '?fn=dem&app=bkt' + (moi ? '&moi=1' : '')).then((r) => r.json()).then((j) => {
      if (!j || !j.ok || !j.data) return;
      if (moi) { S.demNgay = hn; luu(); }
      luot = j.data; veLuot();
    }).catch(() => {});
  })();

  // ------------------------------------------------------------------ GỢI Ý CÀI APP (điện thoại, máy tính bảng)
  // Tự hiện đúng MỘT lần trên mỗi máy, và chỉ khi chưa cài. Khóa riêng (không nằm trong S) để hai cửa sổ không ghi đè nhau.
  const KHOA_CAI = 'bktoan.daMoiCai';
  const daMoiCai = () => { try { return !!(S.hoanCai || localStorage.getItem(KHOA_CAI)); } catch (e) { return true; } }; // không nhớ được thì thôi, khỏi nhắc hoài
  const ghiDaMoi = () => { try { localStorage.setItem(KHOA_CAI, '1'); } catch (e) { /* bỏ qua */ } };
  async function tuGoiYCai() {
    if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) return ghiDaMoi(); // Android: app và Chrome dùng chung bộ nhớ
    if (daMoiCai() || document.hidden) return;
    try { // Chrome Android trả lời được app đã cài hay chưa
      if (navigator.getInstalledRelatedApps && (await navigator.getInstalledRelatedApps()).length) return ghiDaMoi();
    } catch (e) { /* trình duyệt không hỗ trợ */ }
    goiYCai(false);
  }
  function goiYCai(epHien) {
    const ua = navigator.userAgent || '';
    const daCai = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    const dt = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad|iPod/i.test(ua);
    if (daCai || (!epHien && (!dt || daMoiCai()))) return;
    if ($('#tamCai')) return;
    const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const trongApp = (ua.match(/Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|TikTok|musical_ly|Line\//i) || [])[0];
    const tenApp = !trongApp ? '' : /zalo/i.test(trongApp) ? 'Zalo' : /insta/i.test(trongApp) ? 'Instagram' : /tiktok|musical/i.test(trongApp) ? 'TikTok' : /line/i.test(trongApp) ? 'Line' : 'Facebook';
    const chiaSe = '<svg class="i" viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M6 11H5v10h14V11h-1"/></svg>';
    let than;
    if (trongApp) than = `<p>Bạn đang mở trong <b>${tenApp}</b> — trình duyệt này không cài được ứng dụng.</p><ol><li>Bấm <b>•••</b> (hoặc <b>⋮</b>) ở góc trên bên phải.</li><li>Chọn <b>Mở bằng trình duyệt</b> (${ios ? 'Safari' : 'Chrome'}).</li><li>Mở lại trang, bảng hướng dẫn cài sẽ hiện ra.</li></ol><button class="nut chinh" id="tcChep">Chép đường link</button>`;
    else if (ios) than = `<ol><li>Bấm nút <b>Chia sẻ</b> <span class="k-ic">${chiaSe}</span> ở thanh dưới (iPad: góc trên).</li><li>Kéo xuống, chọn <b>Thêm vào MH chính</b>.</li><li>Bấm <b>Thêm</b> — biểu tượng Bách khoa Toán xuất hiện trên màn hình.</li></ol>`;
    else than = suKienCai ? `<p>Cài vào máy để mở nhanh như app, tra cứu cả khi <b>không có mạng</b>.</p><button class="nut chinh" id="tcCai">Cài ngay</button>`
      : `<ol><li>Bấm <b>⋮</b> ở góc trên bên phải trình duyệt.</li><li>Chọn <b>Cài đặt ứng dụng</b> hoặc <b>Thêm vào màn hình chính</b>.</li><li>Bấm <b>Cài đặt</b> để xác nhận.</li></ol>`;
    const el = document.createElement('div');
    el.id = 'tamCai'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Cài ứng dụng');
    el.innerHTML = `<div class="tc-hop"><button class="tc-dong" aria-label="Đóng">✕</button><div class="tc-dau"><img src="icon-192.png" alt="" width="52" height="52"><div><b>Cài Bách khoa Toán lên máy</b><span>Mở nhanh từ màn hình chính · dùng được khi mất mạng</span></div></div><div class="tc-than">${than}</div><button class="tc-sau">Để sau</button></div>`;
    document.body.appendChild(el); ghiDaMoi();
    requestAnimationFrame(() => el.classList.add('hien'));
    const dong = () => { el.classList.remove('hien'); setTimeout(() => el.remove(), 250); };
    el.querySelector('.tc-dong').onclick = dong; el.querySelector('.tc-sau').onclick = dong;
    el.onclick = (e) => { if (e.target === el) dong(); };
    const c = $('#tcCai'); if (c) c.onclick = async () => { suKienCai.prompt(); const r = await suKienCai.userChoice; suKienCai = null; if (r && r.outcome === 'accepted') { el.remove(); } else dong(); };
    const l = $('#tcChep'); if (l) l.onclick = () => chep(location.href.split('#')[0], 'Đã chép link — dán vào Safari/Chrome');
  }
  window.addEventListener('appinstalled', () => { ghiDaMoi(); const t = $('#tamCai'); if (t) t.remove(); });
  setTimeout(tuGoiYCai, 5000);

  // lăn chuột trên ô chọn / ô số: cuộn trang, không đổi giá trị
  document.addEventListener('wheel', (e) => {
    const t = e.target;
    if (t && (t.tagName === 'SELECT' || (t.tagName === 'INPUT' && t.type === 'number'))) { e.preventDefault(); window.scrollBy(0, e.deltaY); }
  }, { passive: false });
})();
