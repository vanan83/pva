# Trang riêng "Lớp toán Thầy An" → lop-toan/index.html (build.py gọi hàm make). Sửa nội dung ở các biến dưới đây.
import html, json
e = html.escape

SITE = 'https://pva.edu.vn'
URL = SITE + '/lop-toan/'
NAME = 'Lớp toán Thầy An'
ADDR = '71 Huỳnh Ngọc Đủ, Phường Hoà Xuân, Thành phố Đà Nẵng'
MAPQ = '71 Huỳnh Ngọc Đủ, Hòa Xuân, Đà Nẵng'
PHONES = [('Thầy An', '0848.355.888', '0848355888'), ('Cô Anh', '0917.800.365', '0917800365')]
FB = 'https://www.facebook.com/profile.php?id=61582040690280'
GXEM = 'https://maps.google.com/?cid=4277891894102699294'   # xem đánh giá Google
GVIET = 'https://g.page/r/CR6tgy8DIF47EBM/review'           # viết đánh giá Google
# Máy chủ Apps Script của PVA (thư mục apps-script) – nhận xét phụ huynh; quản trị ở lop-toan/0848355888/
API = 'https://script.google.com/macros/s/AKfycbwYV7C4jNhW7FW7OaoOSy6tdjHGSXrBdYUt8PkV8JgzfuXCGoXntu6FuUiPuNJ5aKIv/exec'
ADMIN_DIR = '0848355888'
# logo: tên trong logos/ (không ghi đuôi = .svg); hướng dẫn: tệp trong huong-dan/ hoặc link đầy đủ
APPS = [('Bé vui học Tiểu học', 'Lớp 1 → 5 · Toán, Tiếng Việt, Tiếng Anh', 'https://vanan83.github.io/hoclop1/', 'tieuhoc.webp', 'https://vanan83.github.io/hoclop1/huong-dan/'),
        ('Luyện Toán THCS', 'Toán 6 → 9 · 101 dạng bài', 'https://vanan83.github.io/toanthcs/', 'toanthcs', 'Luyen_Toan_THCS.pdf'),
        ('Luyện Toán THPT', 'Toán 10 → 12 · 79 dạng bài', 'https://vanan83.github.io/toanthpt/', 'toanthpt', 'Luyen_Toan_THPT.pdf')]
INSTALL = 'Cai_app_len_dien_thoai.pdf'   # trong thư mục huong-dan/ ở gốc trang
# Cách B: đề mới bỏ vào thư mục Drive công khai → trang tự hiện. DRIVE_FOLDER = ID thư mục (để trống = tắt).
# Tên tệp: 'De so 4.pdf' + 'De so 4 - dap an.pdf' (tệp có chữ 'dap an'/'đáp án'/'loi giai' là đáp án của đề cùng tên).
DRIVE_FOLDER = '1Z7GAVfOYxuGgGVcAsge4-l35sLky0zxy'   # 34. Gia su › Lop Thay An-Co Anh › De thi vao 10 - dang len web
DRIVE_KEY = 'AIzaSyCNAwXlmapNaATgzTXJzzj0CH9LROHRuKY'   # khoá 'PVA Music' (GCP), phải cho phép https://pva.edu.vn/*
# Đề thi thử vào 10: (mã, tên, ngày đăng, ghi chú). Tệp đặt ở lop-toan/de-thi-vao-10/<mã>.pdf và <mã>-dap-an.pdf (đáp án có thể bỏ trống).
DETHI = [
 ('de-03', 'Đề thi thử vào lớp 10 – Đề số 3', '30/11/2026', '5 bài tự luận · 120 phút · kèm đáp án và hướng dẫn chấm'),
 ('de-02', 'Đề thi thử vào lớp 10 – Đề số 2', '30/11/2026', '5 bài tự luận · 120 phút · kèm đáp án và hướng dẫn chấm'),
 ('de-01', 'Đề thi thử vào lớp 10 – Đề số 1', '30/11/2026', '5 bài tự luận · 120 phút · kèm đáp án và hướng dẫn chấm'),
]
WHY = [('🎓', 'Nền tảng vững chắc', 'Củng cố kiến thức từ cơ bản đến nâng cao, lấp lỗ hổng cho học sinh mất gốc.'),
       ('🎯', 'Phương pháp hiệu quả', 'Giảng dễ hiểu, tập trung vào bản chất – hiểu vì sao chứ không học thuộc cách làm.'),
       ('💎', 'Luyện tập chắc tay', 'Lộ trình rõ ràng, mục tiêu cụ thể; luyện thêm ở nhà bằng app với câu hỏi không bao giờ hết.'),
       ('📖', 'Tự tin bứt phá', 'Tiến bộ rõ rệt qua từng bài kiểm tra, tự tin bước vào kỳ thi.')]
CLASSES = [('Lớp 6 → 10', 'Ôn thi vào lớp 10', 'Học sinh THCS, đặc biệt học sinh lớp 9 ôn thi vào 10: nắm chắc kiến thức, luyện dạng đề thi vào 10 của Đà Nẵng.'),
           ('Lớp 11 → Đại học', 'Ôn thi tốt nghiệp THPT', 'Học sinh lớp 11, 12 chuẩn bị sớm cho kỳ thi tốt nghiệp THPT và xét tuyển đại học.'),
           ('Kèm 1 – 1', 'Theo nhu cầu', 'Phù hợp học sinh mất gốc hoặc cần tăng tốc trước kỳ thi; lộ trình riêng cho từng em.')]
TEACH = ['Giảng viên đại học, 20 năm kinh nghiệm giảng dạy.', '20 năm kinh nghiệm luyện thi vào lớp 10 và THPT Quốc gia.',
         'Phương pháp giảng dễ hiểu, tập trung vào bản chất, giúp học sinh tiến bộ rõ rệt.',
         'Lớp nhóm nhỏ 2 – 3 học sinh hoặc tối đa 6 bạn – thầy theo sát từng em.']
FAQ = [('Lớp học ở đâu?', f'Lớp học tại {ADDR}. Bấm "Chỉ đường" trên trang để mở Google Maps.'),
       ('Lớp nhận dạy những lớp nào?', 'Lớp 6 đến lớp 10 (ôn thi vào 10) và lớp 11, 12 (ôn thi tốt nghiệp THPT, xét tuyển đại học). Có nhận kèm 1 – 1.'),
       ('Mỗi lớp có bao nhiêu học sinh?', 'Nhóm nhỏ 2 – 3 học sinh hoặc lớp tối đa 6 bạn để thầy theo sát từng em.'),
       ('Học phí và lịch học thế nào?', 'Học phí và lịch học tuỳ lớp và hình thức học. Phụ huynh gọi hoặc nhắn Zalo để được tư vấn cụ thể.'),
       ('Ngoài giờ học trên lớp, học sinh luyện tập thế nào?', 'Học sinh được cấp tài khoản app Luyện Toán THCS / THPT: câu hỏi theo đúng bài trong sách giáo khoa, có lời giải từng câu, thầy theo dõi được tiến bộ của từng em.')]

CSS = '''
:root{--g:#14532d;--g2:#166534;--g3:#1f7a3f;--cr:#fdf6e3;--yl:#fde68a;--ink:#1c2b22;--mut:#55665b;--line:#dfe7dc;--font:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font:16px/1.6 var(--font);color:var(--ink);background:#f6f8f3}
a{color:inherit}img{max-width:100%}.wrap{max-width:1120px;margin:0 auto;padding:0 18px}
.top{position:sticky;top:0;z-index:10;background:linear-gradient(90deg,var(--g),var(--g3));color:#fff;box-shadow:0 4px 16px rgba(0,0,0,.18)}
.top-in{display:flex;align-items:center;gap:14px;min-height:62px}.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:900;font-size:1.15rem}
.brand span small{display:block;font-weight:600;font-size:.72rem;opacity:.8}.brand i{font-style:normal;display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:var(--yl);color:var(--g);font-size:1.3rem}
.nav{display:flex;gap:4px;margin-left:auto}.nav a{padding:6px 12px;border-radius:99px;text-decoration:none;font-weight:700;font-size:.92rem;opacity:.92}.nav a:hover{background:rgba(255,255,255,.14)}
.call{padding:8px 14px;border-radius:99px;background:var(--yl);color:var(--g);font-weight:900;text-decoration:none;white-space:nowrap}
@media(max-width:820px){.nav{display:none}.call{margin-left:auto}}@media(max-width:520px){.brand{font-size:1rem;white-space:nowrap}.brand i{width:34px;height:34px}.call{padding:8px 12px;font-size:.92rem}}
.hero{padding:20px 0 10px}.ban{border-radius:20px;overflow:hidden;box-shadow:0 18px 40px -18px rgba(0,0,0,.5)}.ban img{display:block;width:100%;height:auto}
h1{font-size:clamp(1.5rem,3.4vw,2.3rem);line-height:1.25;margin:22px 0 8px;color:var(--g)}.lead{font-size:1.08rem;color:var(--mut);margin:0 0 16px}
.ctas{display:flex;flex-wrap:wrap;gap:10px}.ctas .mo{display:none}@media(max-width:700px){.ctas{display:grid}.ctas .pc{display:none}.ctas .mo{display:inline-flex}}@media(max-width:700px){.ctas{grid-template-columns:1fr 1fr}.ctas .btn{justify-content:center;padding:12px 8px}}.btn{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;gap:8px;padding:12px 18px;border-radius:14px;font-weight:800;text-decoration:none;border:0;cursor:pointer;font:inherit;font-weight:800}
.b1{background:var(--g2);color:#fff}.b2{background:#0068ff;color:#fff}.b3{background:var(--yl);color:var(--g)}.b4{background:#1877f2;color:#fff}.b5{background:#ea4335;color:#fff}
.btn:hover{filter:brightness(1.07);transform:translateY(-1px)}
section{padding:14px 0}@media(max-width:700px){section{padding:10px 0}}h2{font-size:1.5rem;line-height:1.3;margin:0 0 4px;color:var(--g)}.sub{color:var(--mut);margin:0 0 12px}
.sh{display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:8px 14px 8px 8px;border-radius:14px;color:#fff;font-size:1.3rem;background:linear-gradient(90deg,var(--g),var(--g3));box-shadow:0 8px 18px -12px rgba(20,83,45,.8);border-bottom:3px solid #eab308}.sh i{font-style:normal;flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--yl);font-size:1.15rem}@media(max-width:700px){.sh{font-size:1.15rem}.sh i{width:32px;height:32px;font-size:1rem}}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;box-shadow:0 8px 22px -14px rgba(20,83,45,.35)}
.card .ic{font-size:1.8rem}.why .card h3{display:flex;align-items:center;gap:8px;margin:0 0 4px}.why .ic{font-size:1.3rem;line-height:1}.card h3{margin:6px 0 4px;color:var(--g)}.card p{margin:0;color:var(--mut)}
.card .tag{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:99px;background:#e7f3e8;color:var(--g2);font-weight:800;font-size:.82rem}
.teach{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center}@media(max-width:820px){.teach{grid-template-columns:1fr}}
.teach ul{margin:0;padding-left:20px}.teach li{margin:6px 0}.quote{background:var(--cr);border-left:6px solid var(--g2);border-radius:14px;padding:16px 18px;font-size:1.05rem;color:var(--g)}
.app{display:flex;flex-wrap:wrap;gap:14px;align-items:center}.app img{width:58px;height:58px;border-radius:14px;flex:none}.app h3{margin:0}.app>div:nth-child(2){flex:1;min-width:150px}
.aacts{display:flex;gap:8px;flex-wrap:wrap}.app .btn{padding:9px 14px}.b6{background:#e7f3e8;color:var(--g2)}.b7{background:#7c3aed;color:#fff}
.form{display:grid;gap:12px;grid-template-columns:1fr 1fr}@media(max-width:700px){.form{grid-template-columns:1fr}}
.form label{display:grid;gap:4px;font-weight:700;font-size:.92rem}.form .full{grid-column:1/-1}
.form input,.form select,.form textarea{font:inherit;font-size:16px;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;background:#fff}
.form input:focus,.form select:focus,.form textarea:focus{outline:none;border-color:var(--g3);box-shadow:0 0 0 3px #d6eedc}
.note{font-size:.9rem;color:var(--mut)}.ok{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;background:#e7f3e8;color:var(--g);font-weight:700}
.map{display:grid;grid-template-columns:1fr 1.3fr;gap:18px}@media(max-width:820px){.map{grid-template-columns:1fr}}
.map iframe{width:100%;height:320px;border:0;border-radius:18px}.ph{display:grid;grid-template-columns:1fr 92px 92px;align-items:center;gap:8px;margin:10px 0;padding:10px 12px;background:#fff;border:1px solid var(--line);border-radius:16px}.ph .who{line-height:1.25}.ph .who span{display:block;color:var(--mut);font-size:.88rem}.ph b{font-size:1.2rem;color:var(--g)}.ph .btn{padding:10px 8px}.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}@media(max-width:420px){.ph{grid-template-columns:1fr 1fr}.ph .who{grid-column:1/-1}}
details{background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px 16px;margin:8px 0}summary{font-weight:800;cursor:pointer;color:var(--g)}details p{margin:8px 0 2px;color:var(--mut)}
footer{background:var(--g);color:#e6f2e8;padding:18px 0 90px;margin-top:12px;font-size:.92rem}footer a{color:var(--yl);text-decoration:none;font-weight:700}footer a:hover{text-decoration:underline}
.promo{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;background:linear-gradient(90deg,var(--cr),#fff)}
.fab{position:fixed;left:12px;right:12px;bottom:12px;z-index:20;display:none;gap:8px}.fab a{flex:1;justify-content:center;padding:12px 6px;font-size:.95rem;box-shadow:0 8px 20px -8px rgba(0,0,0,.45)}
@media(max-width:700px){.fab{display:flex}}
.nxday{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 24px)/3);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding:2px 2px 8px;scrollbar-width:thin}
@media(max-width:900px){.nxday{grid-auto-columns:calc((100% - 12px)/2)}}@media(max-width:600px){.nxday{grid-auto-columns:86%}}
.nxc{scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:8px;background:#fff;border:1px solid var(--line);border-top:4px solid #eab308;border-radius:16px;padding:12px 16px;box-shadow:0 8px 22px -14px rgba(20,83,45,.35)}
.nxs{color:#f59e0b;letter-spacing:2px;font-size:1.05rem;line-height:1}.nxs i{font-style:normal;color:#e5e7eb}
.nxc blockquote{margin:0;flex:1;color:var(--ink)}.nxc blockquote p{margin:0}.nxc p.gon{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.nxm{border:0;background:none;padding:2px 0;color:var(--g3);font:inherit;font-weight:800;cursor:pointer}
.nxc figcaption{display:flex;align-items:center;gap:10px;line-height:1.25}.nxc figcaption small{display:block;color:var(--mut);font-size:.82rem}
.av{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:#fff;font-weight:800}
.nxf{display:flex;flex-wrap:wrap;gap:6px 16px;margin:6px 0 0;font-size:.92rem}.nxf a{color:var(--g3);font-weight:800;text-decoration:none}.nxf a:hover{text-decoration:underline}
'''

JS = '''
document.getElementById('dk').addEventListener('submit', function (ev) {
  ev.preventDefault();
  var f = ev.target, v = function (n) { return (f[n].value || '').trim(); };
  if (!v('ph') || !v('sdt')) { alert('Vui lòng nhập họ tên và số điện thoại.'); return; }
  var t = 'ĐĂNG KÝ TƯ VẤN – LỚP TOÁN THẦY AN\\nPhụ huynh: ' + v('ph') + '\\nĐiện thoại: ' + v('sdt') + '\\nHọc sinh: ' + (v('hs') || '—') + ' · ' + v('lop') +
    '\\nNhu cầu: ' + v('nc') + (v('gc') ? '\\nGhi chú: ' + v('gc') : '');
  var ok = document.getElementById('dkOk');
  var go = function () { ok.style.display = 'block'; setTimeout(function () { location.href = 'https://zalo.me/0848355888'; }, 900); };
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(go, function () { prompt('Sao chép nội dung này rồi gửi qua Zalo:', t); go(); });
  else { prompt('Sao chép nội dung này rồi gửi qua Zalo:', t); go(); }
});
/* Nhận xét phụ huynh: hiện ngay bản đã lưu trong máy, rồi lấy bản mới từ máy chủ (quản trị ở lop-toan/0848355888/) */
(function () {
  var box = document.getElementById('nhan-xet'), day = document.getElementById('nxDay'), last = '';
  var NG = { google: 'Đánh giá Google', zalo: 'Qua Zalo', facebook: 'Qua Facebook', tructiep: 'Gửi trực tiếp' };
  var MAU = ['#7c3aed', '#0d9488', '#dc2626', '#2563eb', '#c2410c', '#15803d'];
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function the(r) {
    var s = Math.max(0, Math.min(5, r.sao | 0)), th = /^(\\d{4})-(\\d\\d)$/.exec(r.thang || ''), ten = String(r.ten || '').trim();
    var phu = [r.ghiChu, NG[r.nguon], th ? th[2] + '/' + th[1] : ''].filter(Boolean).map(esc).join(' · ');
    var k = 0; for (var i = 0; i < ten.length; i++) k = (k * 31 + ten.charCodeAt(i)) % 997;
    return '<figure class="nxc" role="listitem">' + (s ? '<div class="nxs" role="img" aria-label="' + s + ' trên 5 sao">' + '★★★★★'.slice(0, s) + '<i>' + '★★★★★'.slice(s) + '</i></div>' : '') +
      '<blockquote><p class="gon">' + esc(r.noiDung) + '</p><button type="button" class="nxm" hidden>Đọc tiếp</button></blockquote>' +
      '<figcaption><span class="av" style="background:' + MAU[k % MAU.length] + '" aria-hidden="true">' + esc(ten.charAt(0).toUpperCase()) + '</span><span><b>' + esc(ten) + '</b>' + (phu ? '<small>' + phu + '</small>' : '') + '</span></figcaption></figure>';
  }
  function cat() { day.querySelectorAll('.nxc blockquote').forEach(function (q) { var p = q.firstChild; if (p.classList.contains('gon')) q.lastChild.hidden = p.scrollHeight <= p.clientHeight + 2; }); }
  function ve(ds) {
    var h = Array.isArray(ds) ? ds.map(the).join('') : '';
    if (h === last) return;
    last = h; day.innerHTML = h; box.hidden = !h; cat();
  }
  day.addEventListener('click', function (ev) {
    var b = ev.target.closest('.nxm'); if (!b) return;
    var gon = b.previousSibling.classList.toggle('gon'); b.textContent = gon ? 'Đọc tiếp' : 'Thu gọn';
  });
  window.addEventListener('resize', cat);
  try { ve(JSON.parse(localStorage.getItem('lt.nx') || '[]')); } catch (e) {}
  if (!NX_API) return;
  fetch(NX_API + '?fn=nhanxet').then(function (r) { return r.json(); }).then(function (j) {
    if (!j || !j.ok || !Array.isArray(j.data)) return;   // máy chủ chưa cập nhật: giữ nguyên
    try { localStorage.setItem('lt.nx', JSON.stringify(j.data)); } catch (e) {}
    ve(j.data);
  }).catch(function () {});
})();
'''

def make(VER):
    q = MAPQ.replace(' ', '+')
    tel = ''.join(f'<div class="ph"><div class="who"><span>{n}</span><b>{s}</b></div><a class="btn b1" href="tel:{d}">📞 Gọi</a><a class="btn b2" href="https://zalo.me/{d}" target="_blank" rel="noopener">💬 Zalo</a></div>' for n, s, d in PHONES)
    ld = {'@context': 'https://schema.org', '@type': 'EducationalOrganization', 'name': NAME, 'alternateName': 'Lớp toán Thầy An / Cô Anh',
          'description': 'Lớp luyện Toán lớp 6 đến 12 tại Hòa Xuân, Đà Nẵng: ôn thi vào lớp 10, ôn thi tốt nghiệp THPT, kèm 1-1.',
          'url': URL, 'image': SITE + '/logos/lop-toan-thay-an.webp', 'telephone': '+84848355888', 'sameAs': [FB],
          'address': {'@type': 'PostalAddress', 'streetAddress': '71 Huỳnh Ngọc Đủ', 'addressLocality': 'Phường Hòa Xuân', 'addressRegion': 'Đà Nẵng', 'addressCountry': 'VN'},
          'contactPoint': [{'@type': 'ContactPoint', 'telephone': '+84' + d[1:], 'name': n, 'contactType': 'customer service', 'availableLanguage': 'vi'} for n, s, d in PHONES]}
    faq = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': a, 'acceptedAnswer': {'@type': 'Answer', 'text': b}} for a, b in FAQ]}
    return f'''<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Lớp toán Thầy An – Luyện thi vào 10, THPT Quốc gia tại Hòa Xuân, Đà Nẵng</title>
<meta name="description" content="Lớp toán Thầy An (Cô Anh) tại 71 Huỳnh Ngọc Đủ, Hòa Xuân, Đà Nẵng: dạy Toán lớp 6 đến 12, ôn thi vào lớp 10, ôn thi tốt nghiệp THPT, kèm 1-1. Nhóm nhỏ 2–6 học sinh, giảng viên 20 năm kinh nghiệm. Gọi 0848.355.888.">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website"><meta property="og:url" content="{URL}"><meta property="og:locale" content="vi_VN">
<meta property="og:title" content="Lớp toán Thầy An – Hòa Xuân, Đà Nẵng"><meta property="og:description" content="Toán lớp 6 → 12 · Ôn thi vào 10 · Ôn thi THPT Quốc gia · Nhóm nhỏ, kèm 1-1. ĐT/Zalo 0848.355.888 – 0917.800.365.">
<meta property="og:image" content="{SITE}/logos/lop-toan-thay-an.webp"><meta name="theme-color" content="#14532d">
<link rel="icon" type="image/svg+xml" href="../logos/toanthpt.svg">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script type="application/ld+json">{json.dumps(faq, ensure_ascii=False)}</script>
<style>{CSS}</style></head><body>
<header class="top"><div class="wrap top-in">
  <a class="brand" href="#"><i>∑</i><span>Lớp toán Thầy An<small>Hòa Xuân · Đà Nẵng</small></span></a>
  <nav class="nav"><a href="#lop-hoc">Lớp học</a><a href="#giao-vien">Giáo viên</a><a href="de-thi-vao-10/">📝 Đề thi vào 10</a><a href="#app">Học cùng app</a><a href="#dang-ky">Đăng ký</a><a href="#lien-he">Liên hệ</a></nav>
  <a class="call" href="tel:0848355888">📞 0848.355.888</a>
</div></header>
<main>
<section class="hero"><div class="wrap">
  <div class="ban"><img src="../logos/lop-toan-thay-an.webp?v={VER}" width="1280" height="534" alt="Lớp toán Thầy An – Lớp 6 đến 10 và 11 đến Đại học – Hòa Xuân, Đà Nẵng"></div>
  <h1>Lớp toán Thầy An – Luyện thi vào 10 và THPT Quốc gia tại Hòa Xuân, Đà Nẵng</h1>
  <p class="lead">Dạy Toán lớp 6 đến lớp 12 theo nhóm nhỏ hoặc kèm 1 – 1. Nền tảng vững chắc – Bứt phá điểm số – Tự tin tương lai.</p>
  <div class="ctas"><a class="btn b1 pc" href="tel:0848355888">📞 Gọi Thầy An</a><a class="btn b2 pc" href="https://zalo.me/0848355888" target="_blank" rel="noopener">💬 Nhắn Zalo</a><a class="btn b3 pc" href="#dang-ky">✍️ Đăng ký tư vấn</a><a class="btn b4 pc" href="{FB}" target="_blank" rel="noopener">👍 Trang Facebook</a><a class="btn b7" href="#app">📱 Học cùng app</a><a class="btn b1 mo" href="de-thi-vao-10/">📝 Đề thi vào 10</a></div>
</div></section>

<section id="nhan-xet" hidden><div class="wrap"><h2 class="sh"><i>💬</i>Phụ huynh nói về lớp</h2>
  <div class="nxday" id="nxDay" role="list" tabindex="0" aria-label="Nhận xét của phụ huynh"></div>
  <p class="nxf"><a href="{GXEM}" target="_blank" rel="noopener">⭐ Xem tất cả đánh giá trên Google ›</a><a href="{GVIET}" target="_blank" rel="noopener">✍️ Viết đánh giá</a></p>
</div></section>

<section><div class="wrap"><h2 class="sh"><i>🌟</i>Vì sao phụ huynh chọn lớp</h2><p class="sub">Lớp nhỏ, thầy theo sát từng em, có công cụ luyện tập riêng tại nhà.</p>
  <div class="grid why">{''.join(f'<div class="card"><h3><span class="ic">{i}</span>{e(t)}</h3><p>{e(d)}</p></div>' for i, t, d in WHY)}</div></div></section>

<section id="lop-hoc"><div class="wrap"><h2 class="sh"><i>🏫</i>Các lớp đang nhận</h2><p class="sub">Nhóm nhỏ 2 – 3 học sinh hoặc lớp tối đa 6 bạn; có nhận kèm 1 – 1.</p>
  <div class="grid">{''.join(f'<div class="card"><h3>{e(a)}</h3><span class="tag">{e(b)}</span><p style="margin-top:8px">{e(c)}</p></div>' for a, b, c in CLASSES)}</div></div></section>

<section id="de-thi"><div class="wrap"><h2 class="sh"><i>📝</i>Đề thi thử vào lớp 10 – miễn phí</h2><div class="card promo">
  <div><p class="sub" style="margin:0">Bộ đề luyện thi vào 10 môn Toán của lớp, có đáp án và hướng dẫn chấm. Học sinh tải về làm, phụ huynh gửi cho con qua Zalo.</p></div>
  <a class="btn b3" href="de-thi-vao-10/">Xem và tải đề ›</a></div></div></section>

<section id="giao-vien"><div class="wrap"><h2 class="sh"><i>👨‍🏫</i>Giáo viên</h2><div class="teach">
  <div><p class="sub">Thầy Phạm Văn An</p><ul>{''.join(f'<li>{e(x)}</li>' for x in TEACH)}</ul></div>
  <div class="quote">“Học Toán không phải học thuộc cách làm. Khi các em hiểu bản chất, điểm số sẽ tự đến.”<br><small>— Thầy An</small></div>
</div></div></section>

<section id="app"><div class="wrap"><h2 class="sh"><i>📱</i>Học cùng app</h2><p class="sub">Học sinh lớp 6 → 12 của lớp được cấp tài khoản Luyện Toán để luyện thêm ở nhà: câu hỏi theo đúng bài trong sách giáo khoa Kết nối tri thức, mỗi câu có lời giải, thầy theo dõi tiến bộ từng em; lớp in được đề kiểm tra trắc nghiệm + tự luận.</p>
  <div class="grid">{''.join(f'<div class="card app"><img src="../logos/{k if "." in k else k + ".svg"}?v={VER}" alt=""><div><h3>{e(n)}</h3><p>{e(d)}</p></div><div class="aacts"><a class="btn b1" href="{u}" target="_blank" rel="noopener">▶ Mở app</a><a class="btn b6" href="{hd if hd.startswith("http") else f"../huong-dan/{hd}?v={VER}"}" target="_blank" rel="noopener">📘 Hướng dẫn</a></div></div>' for n, d, u, k, hd in APPS)}</div>
  <p class="note" style="margin-top:12px">📱 Cài app lên điện thoại để mở nhanh như app thật: <a href="../huong-dan/{INSTALL}?v={VER}" target="_blank" rel="noopener"><b>xem hướng dẫn cài lên iPhone, Android, máy tính</b></a>.</p></div></section>

<section id="dang-ky"><div class="wrap"><h2 class="sh"><i>✍️</i>Đăng ký tư vấn / học thử</h2><p class="sub">Điền thông tin rồi bấm gửi: nội dung được chép sẵn, app Zalo mở ra – phụ huynh chỉ cần dán và gửi cho Thầy An.</p>
  <form id="dk" class="form card">
    <label>Họ tên phụ huynh *<input name="ph" autocomplete="name" required></label>
    <label>Số điện thoại *<input name="sdt" type="tel" autocomplete="tel" required></label>
    <label>Tên học sinh<input name="hs"></label>
    <label>Học sinh đang học<select name="lop">{''.join(f'<option>Lớp {k}</option>' for k in range(6, 13))}</select></label>
    <label class="full">Nhu cầu<select name="nc"><option>Ôn thi vào lớp 10</option><option>Ôn thi tốt nghiệp THPT / đại học</option><option>Lấy lại kiến thức cơ bản (mất gốc)</option><option>Nâng cao, học trước chương trình</option><option>Kèm 1 – 1</option></select></label>
    <label class="full">Ghi chú (thời gian rảnh, học lực hiện tại…)<textarea name="gc" rows="3"></textarea></label>
    <div class="full"><div class="two"><button class="btn b2" type="submit">💬 Gửi qua Zalo</button><a class="btn b1" href="tel:0848355888">📞 Gọi ngay</a></div>
      <p class="note">Thông tin chỉ dùng để thầy cô liên hệ tư vấn.</p><div class="ok" id="dkOk">Đã chép nội dung đăng ký. Zalo đang mở – dán (giữ ngón tay › Dán) vào khung chat rồi bấm Gửi.</div></div>
  </form></div></section>

<section id="lien-he"><div class="wrap"><h2 class="sh"><i>📍</i>Liên hệ</h2><div class="map">
  <div><p><b>📍 {e(ADDR)}</b></p>{tel}
    <div class="two"><a class="btn b5" href="https://www.google.com/maps/search/?api=1&amp;query={q}" target="_blank" rel="noopener">🧭 Chỉ đường</a><a class="btn b4" href="{FB}" target="_blank" rel="noopener">👍 Facebook</a></div>
    <div class="two"><a class="btn b1" href="{GXEM}" target="_blank" rel="noopener">⭐ Xem đánh giá</a><a class="btn b3" href="{GVIET}" target="_blank" rel="noopener">✍️ Viết đánh giá</a></div></div>
  <iframe title="Bản đồ Lớp toán Thầy An" src="https://www.google.com/maps?q={q}&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div></div></section>

<section><div class="wrap"><h2 class="sh"><i>❓</i>Câu hỏi thường gặp</h2>{''.join(f'<details><summary>{e(a)}</summary><p>{e(b)}</p></details>' for a, b in FAQ)}</div></section>
</main>
<footer><div class="wrap">
  <b>{NAME}</b> · {e(ADDR)}<br>Thầy An: <a href="tel:0848355888">0848.355.888</a> · Cô Anh: <a href="tel:0917800365">0917.800.365</a> · <a href="{FB}" target="_blank" rel="noopener">Facebook</a> · <a href="../">🏠 Trang chủ pva.edu.vn</a>
</div></footer>
<div class="fab"><a class="btn b1" href="tel:0848355888">📞 Gọi</a><a class="btn b2" href="https://zalo.me/0848355888" target="_blank" rel="noopener">💬 Zalo</a><a class="btn b3" href="#dang-ky">✍️ Đăng ký</a></div>
<script>var NX_API = {json.dumps(API)};</script>
<script>{JS}</script>
</body></html>
'''

SITEMAP = lambda VER: f'''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>{SITE}/</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
  <url><loc>{SITE}/phan-mem/</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
  <url><loc>{SITE}/tra-cuu-xd/</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
  <url><loc>{SITE}/bach-khoa-toan/</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
  <url><loc>{URL}</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
  <url><loc>{URL}de-thi-vao-10/</loc><lastmod>{VER[:10].replace('.', '-')}</lastmod></url>
</urlset>
'''
ROBOTS = f'User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n'

DT_CSS = """
.dts{display:grid;gap:14px}.dt{display:flex;flex-wrap:wrap;gap:12px 18px;align-items:center}.dt .no{flex:none;display:grid;place-items:center;width:56px;height:64px;border-radius:12px;
background:linear-gradient(160deg,#fff,#fdf6e3);border:1px solid var(--line);box-shadow:inset 0 -6px 0 #b91c1c;font-weight:900;color:var(--g);font-size:1.2rem}
.dt .inf{flex:1;min-width:220px}.dt h3{margin:0;color:var(--g)}.dt p{margin:2px 0 0;color:var(--mut);font-size:.92rem}.dt .acts{display:flex;flex-wrap:wrap;gap:8px}.dt .btn{padding:9px 13px;font-size:.92rem}
@media(max-width:700px){.dt .acts{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));width:100%}.dt .btn{padding:10px 4px;font-size:.88rem}}
.dt.hl{outline:3px solid var(--yl);box-shadow:0 0 0 6px #fef3c7}.howto{background:var(--cr)}.howto ol{margin:6px 0 0;padding-left:20px}
.toast{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#14532d;color:#fff;padding:10px 16px;border-radius:12px;font-weight:700;display:none;z-index:30;max-width:92vw}
"""
DT_JS = """
function share(id, title) {
  var url = location.origin + location.pathname + '#' + id, t = title + ' – Lớp toán Thầy An\\n' + url;
  var done = function () { var x = document.getElementById('toast'); x.textContent = 'Đã chép link đề. Dán vào Zalo / Messenger để gửi.'; x.style.display = 'block'; setTimeout(function () { x.style.display = 'none'; }, 3000); };
  if (navigator.share) { navigator.share({ title: title, text: title + ' – Lớp toán Thầy An', url: url }).catch(function () {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { prompt('Sao chép link này:', url); });
  else prompt('Sao chép link này:', url);
}
function mark() { document.querySelectorAll('.dt').forEach(function (c) { c.classList.toggle('hl', '#' + c.id === location.hash); }); var c = location.hash && document.getElementById(location.hash.slice(1)); if (c) c.scrollIntoView({ block: 'center' }); }
window.addEventListener('hashchange', mark); mark();
"""

DRIVE_JS = """
(function () {
  if (!DRIVE_FOLDER) return;
  var box = document.getElementById('dts'), ld = document.getElementById('dload'); ld.style.display = 'block';
  var norm = function (t) { return t.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var isKey = function (n) { return /dap\\s*an|dapan|loi\\s*giai|huong\\s*dan\\s*cham/.test(norm(n)); };
  var base = function (n) { return norm(n).replace(/\\.pdf$/, '').replace(/[-_–(\\[]*\\s*(dap\\s*an|dapan|loi\\s*giai|huong\\s*dan\\s*cham)\\s*[)\\]]*/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); };
  var q = encodeURIComponent("'" + DRIVE_FOLDER + "' in parents and trashed=false and mimeType='application/pdf'");
  fetch('https://www.googleapis.com/drive/v3/files?q=' + q + '&orderBy=createdTime desc&pageSize=200&fields=files(id,name,createdTime)&key=' + DRIVE_KEY)
    .then(function (r) { return r.json(); }).then(function (j) {
      ld.style.display = 'none';
      if (!j.files) return;
      var de = [], keys = {};
      j.files.forEach(function (f) { if (isKey(f.name)) keys[base(f.name)] = f; else de.push(f); });
      var html = '', n = N_STATIC + de.length;
      de.forEach(function (f, i) {
        var t = f.name.replace(/\\.pdf$/i, ''), k = keys[base(f.name)], id = 'g-' + f.id.slice(0, 12), d = new Date(f.createdTime);
        var day = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear();
        html += '<article class="card dt" id="' + id + '"><div class="no">' + (n - i) + '</div><div class="inf"><h3>' + esc(t) + '</h3><p>Đăng ngày ' + day + '</p></div>' +
          '<div class="acts"><a class="btn b1" href="https://drive.google.com/file/d/' + f.id + '/view" target="_blank" rel="noopener">📖 Xem đề</a>' +
          (k ? '<a class="btn b3" href="https://drive.google.com/file/d/' + k.id + '/view" target="_blank" rel="noopener">🔑 Đáp án</a>' : '') +
          '<button class="btn b2" onclick="share(\\'' + id + '\\', this.closest(\\'.dt\\').querySelector(\\'h3\\').textContent)">🔗 Gửi link</button></div></article>';
      });
      ld.insertAdjacentHTML('afterend', html); mark();
    }).catch(function () { ld.style.display = 'none'; });
})();
"""

def make_dethi(VER, exists=lambda f: True):
    head = make(VER).split('<main>')[0]
    head = head.replace('<title>Lớp toán Thầy An – Luyện thi vào 10, THPT Quốc gia tại Hòa Xuân, Đà Nẵng</title>', '<title>Đề thi thử vào lớp 10 môn Toán có đáp án – Lớp toán Thầy An, Đà Nẵng</title>')
    head = head.replace('content="Lớp toán Thầy An (Cô Anh) tại 71', 'content="Tải miễn phí đề thi thử vào lớp 10 môn Toán có đáp án, hướng dẫn chấm của Lớp toán Thầy An – Hòa Xuân, Đà Nẵng. Lớp tại 71')
    head = head.replace(f'<link rel="canonical" href="{URL}">', f'<link rel="canonical" href="{URL}de-thi-vao-10/">').replace(f'content="{URL}"', f'content="{URL}de-thi-vao-10/"')
    head = head.replace('href="../logos/', 'href="../../logos/').replace('<style>', '<style>' + DT_CSS)
    head = head.replace('<a class="brand" href="#">', '<a class="brand" href="../">')
    head = head.replace('<nav class="nav"><a href="#lop-hoc">Lớp học</a><a href="#giao-vien">Giáo viên</a><a href="de-thi-vao-10/">📝 Đề thi vào 10</a><a href="#app">Học cùng app</a><a href="#dang-ky">Đăng ký</a><a href="#lien-he">Liên hệ</a></nav>',
                        '<nav class="nav"><a href="../#lop-hoc">Lớp học</a><a href="../#giao-vien">Giáo viên</a><a href="./">📝 Đề thi vào 10</a><a href="../#app">Học cùng app</a><a href="../#dang-ky">Đăng ký</a><a href="../#lien-he">Liên hệ</a></nav>')
    cards = ''
    for i, (k, t, d, note) in enumerate(DETHI):
        key = f'{k}-dap-an.pdf'
        cards += f'''<article class="card dt" id="{k}"><div class="no">{len(DETHI) - i}</div><div class="inf"><h3>{e(t)}</h3><p>Đăng ngày {e(d)} · {e(note)}</p></div>
  <div class="acts"><a class="btn b1" href="{k}.pdf?v={VER}" target="_blank" rel="noopener">📖 Xem đề</a>{f'<a class="btn b3" href="{key}?v={VER}" target="_blank" rel="noopener">🔑 Đáp án</a>' if exists(key) else ''}
  <button class="btn b2" onclick="share('{k}', '{e(t)}')">🔗 Gửi link</button></div></article>'''
    return head + f'''<main>
<section><div class="wrap">
  <h1>📝 Đề thi thử vào lớp 10 môn Toán</h1>
  <p class="lead">Bộ đề luyện thi vào 10 của Lớp toán Thầy An, có đáp án và hướng dẫn chấm. Tải miễn phí, in ra làm như thi thật.</p>
  <div class="card howto"><b>Cách luyện hiệu quả:</b><ol><li>In đề, bấm giờ đúng thời gian làm bài, làm nghiêm túc như thi thật.</li>
    <li>Làm xong mới mở <b>Đáp án</b> để tự chấm theo hướng dẫn chấm.</li><li>Câu sai: xem lời giải, rồi luyện thêm dạng đó trong app <a href="https://vanan83.github.io/toanthcs/" target="_blank" rel="noopener">Luyện Toán THCS</a>.</li>
    <li>Cần thầy chữa bài, nhận xét: chụp bài làm gửi Zalo <b>0848.355.888</b>.</li></ol></div>
</div></section>
<section><div class="wrap"><h2 class="sh"><i>📚</i>Danh sách đề</h2><p class="sub">Bấm <b>Gửi link</b> để chia sẻ đúng đề đó qua Zalo, Messenger.</p><div class="dts" id="dts"><p class="note" id="dload" style="display:none">⏳ Đang tải đề mới…</p>{cards}</div></div></section>
<section><div class="wrap"><div class="card promo"><div><h2>Muốn con được kèm luyện thi vào 10?</h2><p class="sub" style="margin:0">Lớp nhóm nhỏ 2 – 6 học sinh tại 71 Huỳnh Ngọc Đủ, Hoà Xuân. Thầy An 0848.355.888 · Cô Anh 0917.800.365.</p></div>
  <a class="btn b3" href="../#dang-ky">✍️ Đăng ký tư vấn</a></div></div></section>
</main>
<footer><div class="wrap"><b>{NAME}</b> · {e(ADDR)}<br>Thầy An: <a href="tel:0848355888">0848.355.888</a> · Cô Anh: <a href="tel:0917800365">0917.800.365</a> · <a href="{FB}" target="_blank" rel="noopener">Facebook</a> · <a href="../">Trang lớp học</a></div></footer>
<div class="fab"><a class="btn b1" href="tel:0848355888">📞 Gọi</a><a class="btn b2" href="https://zalo.me/0848355888" target="_blank" rel="noopener">💬 Zalo</a><a class="btn b3" href="../#dang-ky">✍️ Đăng ký</a></div>
<div class="toast" id="toast"></div>
<script>var DRIVE_FOLDER = {json.dumps(DRIVE_FOLDER)}, DRIVE_KEY = {json.dumps(DRIVE_KEY)}, N_STATIC = {len(DETHI)};</script>
<script>{DT_JS}{DRIVE_JS}</script>
</body></html>
'''

# ===== Trang quản trị nhận xét: lop-toan/0848355888/ (đăng nhập bằng tài khoản quản trị TCVN của pva.edu.vn) =====
ADMIN_HTML = r'''<!doctype html>
<html lang="vi"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Quản trị nhận xét – Lớp toán Thầy An</title>
<link rel="icon" type="image/svg+xml" href="../../logos/toanthpt.svg"><meta name="theme-color" content="#14532d">
<style>
:root{--g:#14532d;--g3:#1f7a3f;--yl:#fde68a;--ink:#1c2b22;--mut:#55665b;--line:#dfe7dc}
*{box-sizing:border-box}[hidden]{display:none!important}body{margin:0;font:16px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:var(--ink);background:#f6f8f3}
header{position:sticky;top:0;z-index:5;background:linear-gradient(90deg,var(--g),var(--g3));color:#fff;padding:10px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
header b{font-size:1.1rem;margin-right:auto}header a,header button{color:var(--g);background:var(--yl);border:0;border-radius:99px;padding:6px 12px;font:inherit;font-weight:800;text-decoration:none;cursor:pointer}
main{max-width:860px;margin:0 auto;padding:14px}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px;margin:0 0 12px;box-shadow:0 8px 22px -14px rgba(20,83,45,.35)}
h2{margin:0 0 10px;color:var(--g);font-size:1.2rem}label{display:grid;gap:4px;font-weight:700;font-size:.92rem}
input,select,textarea{font:inherit;padding:9px 11px;border:1.5px solid var(--line);border-radius:12px;background:#fff;width:100%}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--g3);box-shadow:0 0 0 3px #d6eedc}
.f{display:grid;gap:10px;grid-template-columns:1fr 1fr}.f .full{grid-column:1/-1}@media(max-width:600px){.f{grid-template-columns:1fr}}
.ck{display:flex;align-items:center;gap:8px;font-weight:700}.ck input{width:20px;height:20px;accent-color:var(--g3)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 16px;border-radius:12px;border:0;font:inherit;font-weight:800;cursor:pointer;background:#e7f3e8;color:var(--g)}
.btn.p{background:var(--g3);color:#fff;min-width:140px}.btn.r{background:#fee2e2;color:#b91c1c}.btn:disabled{opacity:.55;cursor:wait}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.msg{padding:10px 12px;border-radius:12px;margin:0 0 12px;font-weight:700}.msg.ok{background:#e7f3e8;color:var(--g)}.msg.bad{background:#fee2e2;color:#b91c1c}
.it{display:grid;grid-template-columns:34px 1fr auto;gap:10px;align-items:start;padding:12px 0;border-top:1px solid var(--line)}.it:first-of-type{border-top:0}
.it .n{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--yl);color:var(--g);font-weight:900}
.it.off{opacity:.55}.it .s{color:#f59e0b;letter-spacing:1px}.it .t{color:var(--mut);font-size:.88rem}.it p{margin:4px 0 0}
.ia{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.ia .btn{padding:7px 10px;font-size:.88rem}
@media(max-width:600px){.it{grid-template-columns:30px 1fr}.ia{grid-column:1/-1;justify-content:flex-start}}
.tag{display:inline-block;padding:1px 8px;border-radius:99px;font-size:.78rem;font-weight:800;background:#e7f3e8;color:var(--g3)}.tag.off{background:#f3f4f6;color:#6b7280}
#bar{position:fixed;top:0;left:0;height:3px;width:0;background:#eab308;z-index:9;transition:width .3s}
.spin{width:16px;height:16px;border:2.5px solid currentColor;border-right-color:transparent;border-radius:50%;animation:sp .8s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}
#busy{position:fixed;right:12px;bottom:12px;background:var(--g);color:#fff;padding:8px 14px;border-radius:99px;font-weight:700;z-index:9}
.note{color:var(--mut);font-size:.9rem}
</style></head><body>
<div id="bar"></div><div id="busy" hidden></div>
<header><b>💬 Nhận xét phụ huynh</b><a href="../" target="_blank" rel="noopener">Xem trang lớp ›</a><button id="out" hidden>Đăng xuất</button></header>
<main>
<div id="msg" class="msg" hidden></div>
<form id="login" class="card" hidden><h2>🔒 Đăng nhập quản trị</h2>
  <div class="f"><label>Tên đăng nhập<input name="u" autocomplete="username" value="admin" required></label>
  <label>Mật khẩu<input name="p" type="password" autocomplete="current-password" required></label></div>
  <p class="note">Dùng chung tài khoản quản trị Tiêu chuẩn TCVN của pva.edu.vn.</p>
  <div class="acts"><button class="btn p" type="submit">Đăng nhập</button></div></form>
<div id="app" hidden>
  <form id="ed" class="card"><h2 id="edT">➕ Thêm nhận xét</h2>
    <div class="f">
      <label>Tên phụ huynh *<input name="ten" maxlength="80" required placeholder="vd: Hưng Doãn"></label>
      <label>Ghi chú<input name="ghiChu" maxlength="80" placeholder="vd: Phụ huynh lớp 9"></label>
      <label class="full">Nội dung nhận xét *<textarea name="noiDung" rows="4" maxlength="1000" required></textarea></label>
      <label>Nguồn<select name="nguon"><option value="google">Đánh giá Google</option><option value="zalo">Qua Zalo</option><option value="facebook">Qua Facebook</option><option value="tructiep">Gửi trực tiếp</option></select></label>
      <label>Số sao<select name="sao"><option value="5">★★★★★ 5 sao</option><option value="4">★★★★ 4 sao</option><option value="3">★★★ 3 sao</option><option value="0">Không hiện sao</option></select></label>
      <label>Tháng<input name="thang" type="month"></label>
      <label class="ck" style="align-self:end"><input name="hien" type="checkbox" checked> Hiện trên web</label>
    </div>
    <p class="note">Nhận xét lấy từ Zalo, Facebook hoặc gửi trực tiếp: nên hỏi phụ huynh trước khi đăng.</p>
    <div class="acts"><button class="btn p" type="submit" id="luu">💾 Lưu</button><button class="btn" type="button" id="huy" hidden>Huỷ sửa</button></div></form>
  <div class="card"><h2>Danh sách (<span id="dem">0</span>)</h2><p class="note">Trang lớp hiện các nhận xét đang bật, theo đúng thứ tự dưới đây. Đổi xong khoảng 1 phút sau web cập nhật.</p><div id="ds"></div></div>
</div>
</main>
<script>
var API = '__API__';
var $ = function (i) { return document.getElementById(i); }, F = $('ed'), list = [], sua = null;
var NG = { google: 'Google', zalo: 'Zalo', facebook: 'Facebook', tructiep: 'Trực tiếp' };
var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
var tok = function () { try { return JSON.parse(localStorage.getItem('pva.tok') || '""'); } catch (e) { return ''; } };
function msg(t, bad) { var m = $('msg'); m.textContent = t || ''; m.className = 'msg ' + (bad ? 'bad' : 'ok'); m.hidden = !t; if (t && !bad) setTimeout(function () { if (m.textContent === t) m.hidden = true; }, 4000); }
var nBusy = 0, t0, tick;
function busy(btn) {
  var old = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spin"></span>' + old; }
  if (!nBusy++) { t0 = Date.now(); $('bar').style.width = '70%'; tick = setInterval(function () { var s = Math.round((Date.now() - t0) / 1000); if (s >= 1) { $('busy').hidden = false; $('busy').textContent = 'Đang xử lý… ' + s + ' giây'; } }, 500); }
  return function () {
    if (btn) { btn.disabled = false; btn.innerHTML = old; }
    if (!--nBusy) { clearInterval(tick); $('busy').hidden = true; $('bar').style.width = '100%'; setTimeout(function () { if (!nBusy) $('bar').style.width = '0'; }, 400); }
  };
}
function call(fn, args, btn) {
  var stop = busy(btn);
  return fetch(API, { method: 'POST', body: JSON.stringify({ fn: fn, args: args || [], token: tok() }) })
    .then(function (r) { return r.json(); }, function () { throw new Error(navigator.onLine === false ? 'Đang mất mạng.' : 'Không kết nối được máy chủ. Thử lại sau.'); })
    .then(function (j) {
      stop();
      if (j.ok) return j.data;
      if (j.session) { localStorage.removeItem('pva.tok'); show(false); }
      if (/không tồn tại: \w+Nx/.test(j.error || '')) throw new Error('Máy chủ chưa có phần nhận xét: dán Code.gs mới vào Apps Script rồi Triển khai › Quản lý › ✏️ › Phiên bản mới.');
      throw new Error(j.error || 'Lỗi máy chủ.');
    }, function (e) { stop(); throw e; });
}
function show(on) { $('login').hidden = on; $('app').hidden = !on; $('out').hidden = !on; }
function ve(ds) {
  list = ds || []; $('dem').textContent = list.length;
  $('ds').innerHTML = list.length ? list.map(function (x, i) {
    var th = /^(\d{4})-(\d\d)$/.exec(x.thang || '');
    return '<div class="it' + (x.hien ? '' : ' off') + '"><span class="n">' + (i + 1) + '</span><div><b>' + esc(x.ten) + '</b> ' +
      '<span class="tag' + (x.hien ? '' : ' off') + '">' + (x.hien ? 'Đang hiện' : 'Đang ẩn') + '</span><div class="t">' +
      [x.sao ? '<span class="s">' + '★★★★★'.slice(0, x.sao) + '</span>' : '', esc(x.ghiChu), NG[x.nguon] || '', th ? th[2] + '/' + th[1] : ''].filter(Boolean).join(' · ') +
      '</div><p>' + esc(x.noiDung) + '</p></div><div class="ia">' +
      '<button class="btn" data-a="len" data-i="' + i + '"' + (i ? '' : ' disabled') + ' title="Lên">↑</button>' +
      '<button class="btn" data-a="xuong" data-i="' + i + '"' + (i < list.length - 1 ? '' : ' disabled') + ' title="Xuống">↓</button>' +
      '<button class="btn" data-a="an" data-i="' + i + '">' + (x.hien ? '🙈 Ẩn' : '👁 Hiện') + '</button>' +
      '<button class="btn" data-a="sua" data-i="' + i + '">✏️ Sửa</button><button class="btn r" data-a="xoa" data-i="' + i + '">🗑 Xoá</button></div></div>';
  }).join('') : '<p class="note">Chưa có nhận xét nào.</p>';
}
function moi() { sua = null; F.reset(); F.hien.checked = true; $('edT').textContent = '➕ Thêm nhận xét'; $('huy').hidden = true; }
function tai() { return call('listNx').then(function (d) { show(true); ve(d); if ($('msg').classList.contains('bad')) msg(''); }, function (e) { if ($('app').hidden) show(false); msg(e.message, true); }); }
$('login').addEventListener('submit', function (ev) {
  ev.preventDefault(); var f = ev.target;
  call('login', [f.u.value.trim(), f.p.value], f.querySelector('button')).then(function (d) {
    localStorage.setItem('pva.tok', JSON.stringify(d.token)); f.p.value = '';
    if (d.mustChange) { msg('Cần đổi mật khẩu mặc định trước: vào pva.edu.vn/phan-mem/#quan-tri, đổi xong quay lại đây.', true); return; }
    msg(''); tai();
  }, function (e) { msg(e.message, true); });
});
$('out').onclick = function () { call('logout').catch(function () {}); localStorage.removeItem('pva.tok'); show(false); msg('Đã đăng xuất.'); };
F.addEventListener('submit', function (ev) {
  ev.preventDefault();
  var x = { id: sua ? sua.id : '', ten: F.ten.value, ghiChu: F.ghiChu.value, noiDung: F.noiDung.value, nguon: F.nguon.value, sao: +F.sao.value, thang: F.thang.value, hien: F.hien.checked };
  call('saveNx', [x], $('luu')).then(function (d) { ve(d); msg(sua ? 'Đã lưu thay đổi.' : 'Đã thêm nhận xét (nằm đầu danh sách).'); moi(); }, function (e) { msg(e.message, true); });
});
$('huy').onclick = moi;
$('ds').addEventListener('click', function (ev) {
  var b = ev.target.closest('button[data-a]'); if (!b) return;
  var x = list[+b.dataset.i], a = b.dataset.a, ok = function (d) { ve(d); }, bad = function (e) { msg(e.message, true); };
  if (a === 'len' || a === 'xuong') call('moveNx', [x.id, a === 'len' ? -1 : 1], b).then(ok, bad);
  else if (a === 'an') call('showNx', [x.id, !x.hien], b).then(function (d) { ok(d); msg(x.hien ? 'Đã ẩn khỏi web.' : 'Đã hiện lên web.'); }, bad);
  else if (a === 'xoa') { if (confirm('Xoá hẳn nhận xét của "' + x.ten + '"?')) call('deleteNx', [x.id], b).then(function (d) { ok(d); msg('Đã xoá.'); if (sua && sua.id === x.id) moi(); }, bad); }
  else if (a === 'sua') {
    sua = x; F.ten.value = x.ten; F.ghiChu.value = x.ghiChu; F.noiDung.value = x.noiDung; F.nguon.value = x.nguon || 'google';
    F.sao.value = String([0, 3, 4, 5].indexOf(x.sao) >= 0 ? x.sao : 5); F.thang.value = x.thang; F.hien.checked = x.hien;
    $('edT').textContent = '✏️ Sửa nhận xét: ' + x.ten; $('huy').hidden = false; F.scrollIntoView({ behavior: 'smooth' }); F.ten.focus();
  }
});
if (tok()) tai(); else show(false);
</script>
</body></html>
'''
def make_admin():
    return ADMIN_HTML.replace('__API__', API)
