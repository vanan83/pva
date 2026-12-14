# Trang chủ pva.edu.vn → index.html (build.py gọi make). Bốn ô 2×2: trái = Tra cứu xây dựng (tra-cuu-xd/) trên, Phần mềm xây dựng (phan-mem/) dưới;
# phải = Bách khoa Toán học (bach-khoa-toan/) trên, Luyện thi Toán học (lop-toan/) dưới.
import html, json
e = html.escape

SITE = 'https://pva.edu.vn'
FB = 'https://www.facebook.com/profile.php?id=61582040690280'
YT = 'https://www.youtube.com/@PVASOFTWARE'
ICONS = ['pm2', 'pm4', 'pm8', 'pm13', 'pm10', 'f5', 'pm7', 'pm12']   # logo phần mềm hiện trên thẻ
MATHI = ['toanthcs', 'm-parabol', 'm-pytago', 'm-pi', 'toanthpt', 'm-tron', 'm-sigma', 'm-chop']   # logos/<tên>.svg trên thẻ Toán học

CSS = '''
:root{--bg:#07142b;--ink:#eaf1ff;--mut:#a9b8d6;--font:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
*{box-sizing:border-box}html,body{margin:0}body{min-height:100vh;min-height:100svh;display:flex;flex-direction:column;font:16px/1.55 var(--font);color:var(--ink);
background:radial-gradient(900px 520px at 12% -8%,rgba(34,211,238,.20),transparent 60%),radial-gradient(900px 560px at 100% 105%,rgba(34,197,94,.17),transparent 60%),linear-gradient(160deg,#081a3a,#050d1f 70%)}
body::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.35;
background-image:linear-gradient(rgba(148,178,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(148,178,255,.07) 1px,transparent 1px);background-size:44px 44px;
-webkit-mask-image:radial-gradient(ellipse at center,#000 30%,transparent 78%);mask-image:radial-gradient(ellipse at center,#000 30%,transparent 78%)}
a{color:inherit}.wrap{width:100%;max-width:1160px;margin:0 auto;padding:0 20px;position:relative}
.top{padding:18px 0}.top .wrap{display:flex;align-items:center;gap:14px}
.brand{display:flex;align-items:center;gap:12px;text-decoration:none}.brand img{width:46px;height:46px;border-radius:12px;box-shadow:0 6px 18px rgba(3,155,229,.35)}
.brand b{display:block;font-size:1.25rem;letter-spacing:.5px}.brand small{display:block;color:var(--mut);font-size:.8rem;font-weight:600}
.tel{display:flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid rgba(255,255,255,.16);border-radius:99px;text-decoration:none;font-weight:800;
background:rgba(255,255,255,.06);backdrop-filter:blur(6px)}.tel:hover{background:rgba(255,255,255,.12)}
main{flex:1;display:flex;flex-direction:column;justify-content:center;padding:34px 0 34px}
.hrow{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:14px 26px}.brand{text-align:left}
.brand img{width:54px!important;height:54px!important}
.intro{text-align:center;margin:0 auto 30px;max-width:900px}
.eyebrow{display:inline-block;padding:5px 14px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);font-size:.82rem;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#cfe3ff}
h1{margin:14px 0 8px;font-size:clamp(1.75rem,4.4vw,2.9rem);line-height:1.15;letter-spacing:-.5px}
h1 span{background:linear-gradient(90deg,#67e8f9,#fde68a 55%,#86efac);-webkit-background-clip:text;background-clip:text;color:transparent}
.intro p{margin:0;color:var(--mut);font-size:1.06rem}
.cards{display:grid;grid-template-columns:1fr 1fr;grid-template-areas:"xd bk" "pm lt";gap:22px 26px}
.c3{grid-area:xd}.c1{grid-area:pm}.c4{grid-area:bk}.c2{grid-area:lt}
@media(max-width:860px){.cards{grid-template-columns:1fr;grid-template-areas:"xd" "pm" "bk" "lt";gap:16px}}
.card{position:relative;display:flex;flex-direction:column;border-radius:26px;overflow:hidden;text-decoration:none;isolation:isolate;
border:1px solid rgba(255,255,255,.14);box-shadow:0 30px 60px -30px rgba(0,0,0,.75);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,border-color .35s}
.card:hover,.card:focus-visible{transform:translateY(-6px);box-shadow:0 40px 80px -30px rgba(0,0,0,.85);border-color:rgba(255,255,255,.32);outline:none}
.c1{background:linear-gradient(150deg,#0b4f8a,#0e7490 55%,#0a3d66)}
.c2{background:linear-gradient(150deg,#14532d,#1f7a3f 55%,#0f3d22)}
.c3{background:linear-gradient(150deg,#172554,#1d4ed8 58%,#0c4a6e)}
.c4{background:linear-gradient(150deg,#2e1065,#6d28d9 58%,#312e81)}
.c3::before{background:radial-gradient(circle at 15% 50%,rgba(147,197,253,.30),transparent 45%)}
.c4::before{background:radial-gradient(circle at 15% 50%,rgba(221,214,254,.30),transparent 45%)}
.ngang{flex-direction:row}.ngang .vis{width:170px;height:auto;flex:none}
.card:not(.ngang) .vis{height:132px}.card:not(.ngang) .mos{grid-template-columns:repeat(4,52px);gap:12px}.card:not(.ngang) .mos img{width:52px;height:52px;border-radius:13px;padding:5px}.card:not(.ngang) .mos img:nth-child(even){transform:translateY(12px)}
.card:not(.ngang) .body{padding:12px 26px 22px}.card:not(.ngang) .chips{margin-bottom:16px}
.app{width:92px;height:92px;border-radius:26px;box-shadow:0 18px 36px -12px rgba(0,0,0,.65),0 0 0 6px rgba(255,255,255,.10);transition:transform .5s;position:relative;z-index:1}
.card:hover .app{transform:rotate(-6deg) scale(1.08)}
.ky{position:absolute;font:italic 700 1.35rem Georgia,serif;pointer-events:none}.c3 .ky{color:rgba(191,219,254,.42)}.c4 .ky{color:rgba(221,214,254,.45)}
.ngang .body{padding:20px 24px 20px 0}.ngang .body h2{margin:4px 0 6px}.ngang .body p{margin-bottom:10px}.ngang .chips{margin-bottom:14px}
.c3 .lab{color:#bfdbfe}.c4 .lab{color:#ddd6fe}
.c3 .go{background:#bfdbfe;color:#1e3a8a}.c4 .go{background:#ddd6fe;color:#4c1d95}
.c3 .go i{background:#1e3a8a;color:#bfdbfe}.c4 .go i{background:#4c1d95;color:#ddd6fe}
.moi{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:99px;background:#fde047;color:#422006;font-size:.68rem;letter-spacing:.5px;vertical-align:2px}
.card::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;pointer-events:none}
.c1::before{background:radial-gradient(circle at 85% 15%,rgba(165,243,252,.22),transparent 45%)}
.c2::before{background:radial-gradient(circle at 85% 15%,rgba(253,230,138,.22),transparent 45%)}
.vis{position:relative;height:210px;display:grid;place-items:center;overflow:hidden}
.mos{display:grid;grid-template-columns:repeat(4,64px);gap:14px;transform:rotate(-8deg) scale(1.04);transition:transform .5s}
.card:hover .mos{transform:rotate(-5deg) scale(1.1)}
.mos img{width:64px;height:64px;border-radius:16px;background:rgba(255,255,255,.92);padding:6px;box-shadow:0 10px 22px -8px rgba(0,0,0,.55)}
.mos img:nth-child(even){transform:translateY(16px)}

.ban{width:100%;border-radius:16px;box-shadow:0 18px 34px -14px rgba(0,0,0,.7);transition:transform .5s;display:block;height:auto}
.card:hover .ban{transform:scale(1.025)}
.sym{position:absolute;font:italic 700 1.5rem Georgia,serif;color:rgba(253,230,138,.35);pointer-events:none}
.body{padding:22px 26px 26px;display:flex;flex-direction:column;flex:1}
.lab{font-size:.78rem;font-weight:800;letter-spacing:2px;text-transform:uppercase;opacity:.85}
.c1 .lab{color:#a5f3fc}.c2 .lab{color:#fde68a}
.body h2{margin:6px 0 8px;font-size:clamp(1.45rem,2.6vw,1.95rem);line-height:1.2;letter-spacing:-.3px}
.body p{margin:0 0 16px;color:rgba(234,241,255,.86)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.chips span{padding:5px 12px;border-radius:99px;font-size:.86rem;font-weight:700;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.16)}
.go{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-radius:16px;font-weight:900;font-size:1.05rem}
.c1 .go{background:#a5f3fc;color:#0b4f8a}.c2 .go{background:#fde68a;color:#14532d}
.go i{font-style:normal;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;transition:transform .3s}
.c1 .go i{background:#0b4f8a;color:#a5f3fc}.c2 .go i{background:#14532d;color:#fde68a}
.card:hover .go i{transform:translateX(5px)}
footer{padding:18px 0 26px;color:var(--mut);font-size:.9rem;text-align:center}
footer nav .br{flex-basis:100%;height:0}footer nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px}footer a{text-decoration:none;font-weight:700;color:#cfe3ff}footer a:hover{text-decoration:underline}
@media(max-width:700px){main{padding:12px 0 10px;justify-content:flex-start}.intro{margin-bottom:12px}
.hrow{flex-wrap:nowrap;justify-content:space-between;gap:10px}.hrow .eyebrow{display:none}.brand img{width:42px!important;height:42px!important}.brand b{font-size:1.1rem}.brand small{font-size:.7rem;white-space:nowrap}
.tel{padding:8px 12px;font-size:.88rem;white-space:nowrap}.tel span{display:none}.tel::after{content:"Gọi"}
h1{font-size:1.38rem;margin:12px 0 2px}.intro p{font-size:.9rem}
.cards{gap:12px}.body p,.chips,.lab{display:none}.card{border-radius:20px}
.vis{height:116px}.mos{grid-template-columns:repeat(4,42px);gap:9px}.mos img{width:42px;height:42px;border-radius:11px;padding:4px}.mos img:nth-child(even){transform:translateY(10px)}

.body{padding:10px 14px 14px}.body h2{font-size:1.25rem;margin:0 0 10px;text-align:center}
.ngang .vis{width:92px}.app{width:58px;height:58px;border-radius:16px;box-shadow:0 10px 20px -8px rgba(0,0,0,.6),0 0 0 4px rgba(255,255,255,.1)}.ky{display:none}.ngang .body{padding:12px 14px 14px 0}.ngang .body h2{text-align:left;font-size:1.12rem;margin:0 0 8px}.ngang .go{font-size:.92rem;white-space:nowrap}
.card:not(.ngang) .vis{height:116px}.card:not(.ngang) .mos{grid-template-columns:repeat(4,42px);gap:9px}.card:not(.ngang) .mos img{width:42px;height:42px;border-radius:11px;padding:4px}.card:not(.ngang) .mos img:nth-child(even){transform:translateY(10px)}.card:not(.ngang) .body{padding:10px 14px 14px}.go{padding:11px 14px;font-size:.98rem;border-radius:13px}.go i{width:30px;height:30px}
footer{padding:8px 0 14px;font-size:.8rem}footer nav{gap:4px 12px}}
@media(min-width:701px) and (max-height:960px){main{padding:10px 0 8px}.intro{margin-bottom:18px}h1{margin:8px 0 4px;font-size:clamp(1.75rem,3.6vw,2.5rem)}.vis{height:172px}.mos{grid-template-columns:repeat(4,54px);gap:12px}.mos img{width:54px;height:54px;border-radius:14px;padding:5px}.mos img:nth-child(even){transform:translateY(12px)}.body{padding:14px 24px 20px}.body h2{margin:4px 0 6px}.body p{margin:0 0 10px;font-size:.95rem;line-height:1.5}.chips{margin-bottom:14px;gap:6px}.chips span{padding:3px 10px;font-size:.8rem}.go{padding:11px 16px}.go i{width:30px;height:30px}footer{padding:6px 0 12px;font-size:.85rem}.top{padding:10px 0}
.ngang .vis{width:150px}.app{width:80px;height:80px;border-radius:20px}.ngang .body{padding:14px 22px 16px 0}.ngang .body p{font-size:.92rem}.cards{gap:14px 22px}
.card:not(.ngang) .vis{height:118px}.card:not(.ngang) .mos{grid-template-columns:repeat(4,44px);gap:10px}.card:not(.ngang) .mos img{width:44px;height:44px;border-radius:11px;padding:4px}.card:not(.ngang) .mos img:nth-child(even){transform:translateY(9px)}.card:not(.ngang) .body{padding:8px 24px 18px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
'''

# Link cũ dạng pva.edu.vn/#tcvn, #toan-hoc… vẫn tới đúng chỗ
REDIRECT = '''(function(){var h=location.hash;if(!h)return;
if(h==='#toan-hoc')location.replace('lop-toan/');
else if(/^#(phan-mem|tcvn|lien-he|quan-tri)$/.test(h))location.replace('phan-mem/'+h);})();'''


def make(VER, n_soft=20, n_std=4, n_bk=0):
    ld = {'@context': 'https://schema.org', '@type': 'Organization', 'name': 'PVA – Phạm Văn An', 'url': SITE + '/', 'logo': SITE + '/favicon.png',
          'telephone': '+84848355888', 'sameAs': [YT, FB]}
    mos = ''.join(f'<img src="logos/{k}.webp?v={VER}" width="64" height="64" alt="" loading="eager" decoding="async">' for k in ICONS)
    mos2 = ''.join(f'<img src="logos/{k}.svg?v={VER}" width="64" height="64" alt="" decoding="async">' for k in MATHI)
    return f'''<!doctype html>
<html lang="vi" translate="no" class="notranslate"><head>
<meta charset="utf-8"><meta name="google" content="notranslate">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>PVA – Phần mềm, Tra cứu xây dựng & Toán học | Phạm Văn An</title>
<meta name="description" content="PVA – Phạm Văn An: phần mềm thiết kế kết cấu và tra cứu xây dựng theo TCVN cho kỹ sư; Bách khoa toàn thư Toán học lớp 6–12 và Lớp toán Thầy An luyện thi vào 10, THPT Quốc gia tại Hòa Xuân, Đà Nẵng.">
<link rel="canonical" href="{SITE}/">
<meta property="og:type" content="website"><meta property="og:url" content="{SITE}/"><meta property="og:locale" content="vi_VN">
<meta property="og:title" content="PVA – Phần mềm xây dựng & Luyện thi Toán học"><meta property="og:description" content="Phần mềm kết cấu theo TCVN · Lớp toán Thầy An – luyện thi vào 10 và THPT Quốc gia.">
<meta property="og:image" content="{SITE}/logos/lop-toan-thay-an.webp"><meta name="theme-color" content="#07142b">
<link rel="icon" type="image/svg+xml" href="logo.svg"><link rel="alternate icon" type="image/png" href="favicon.png"><link rel="apple-touch-icon" href="favicon.png">
<script>{REDIRECT}</script>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style></head><body>
<main><div class="wrap">
  <div class="intro"><div class="hrow">
    <a class="brand" href="./"><img src="logo.svg" width="54" height="54" alt="PVA"><span><b>PVA</b><small>Phạm Văn An · KSXD – Giáo viên Toán</small></span></a>
    <span class="eyebrow">Chào mừng đến với PVA</span>
    <a class="tel" href="tel:0848355888">📞 <span>0848.355.888</span></a></div>
    <h1>Bạn muốn tìm <span>điều gì</span> hôm nay?</h1>
    <p>Chọn một lĩnh vực bên dưới để bắt đầu.</p></div>
  <div class="cards">
    <a class="card c3 ngang" href="tra-cuu-xd/">
      <div class="vis"><span class="ky" style="left:12%;top:14%">Ø</span><span class="ky" style="right:12%;top:20%">M</span><span class="ky" style="left:16%;bottom:14%">Q</span><span class="ky" style="right:10%;bottom:12%">kN</span><img class="app" src="tra-cuu-xd/icon.svg" width="104" height="104" alt="Tra cứu xây dựng"></div>
      <div class="body"><span class="lab">PVA Tra cứu</span><h2>Tra cứu xây dựng</h2>
        <p>Chọn thép dầm, sàn, biểu đồ M, Q, tải trọng TCVN 2737:2023, vật liệu TCVN 5574:2018 – dùng ngay trên trình duyệt.</p>
        <div class="chips"><span>Chọn thép</span><span>Nội lực M, Q</span><span>Không cần cài</span></div>
        <span class="go">Mở tra cứu xây dựng <i>→</i></span></div>
    </a>
    <a class="card c4 ngang" href="bach-khoa-toan/">
      <div class="vis"><span class="ky" style="left:12%;top:14%">π</span><span class="ky" style="right:12%;top:18%">∑</span><span class="ky" style="left:14%;bottom:14%">√x</span><span class="ky" style="right:12%;bottom:12%">∫</span><img class="app" src="bach-khoa-toan/icon.svg" width="104" height="104" alt="Bách khoa Toán học"></div>
      <div class="body"><span class="lab">Bách khoa toàn thư<span class="moi">MỚI</span></span><h2>Tra cứu Toán học</h2>
        <p>Định nghĩa, công thức, hình minh họa, ví dụ giải chi tiết cho Toán lớp 6 → 12 theo SGK Kết nối tri thức.</p>
        <div class="chips"><span>Lớp 6 → 12</span>{f'<span>{n_bk} mục</span>' if n_bk else ''}<span>Dùng offline</span></div>
        <span class="go">Mở tra cứu Toán học <i>→</i></span></div>
    </a>
    <a class="card c1" href="phan-mem/">
      <div class="vis"><div class="mos">{mos}</div></div>
      <div class="body"><span class="lab">PVA Software</span><h2>Phần mềm xây dựng</h2>
        <p>Thiết kế kết cấu sàn, dầm, cột, móng, tải trọng gió theo TCVN 5574:2018, 2737:2023, 10304:2025.</p>
        <div class="chips"><span>{n_soft} phần mềm</span><span>Tiêu chuẩn TCVN</span><span>Tải dùng thử</span></div>
        <span class="go">Vào trang phần mềm <i>→</i></span></div>
    </a>
    <a class="card c2" href="lop-toan/">
      <div class="vis"><span class="sym" style="left:7%;top:12%">√x</span><span class="sym" style="right:7%;bottom:12%">∞</span><div class="mos">{mos2}</div></div>
      <div class="body"><span class="lab">Lớp toán Thầy An</span><h2>Luyện thi Toán học</h2>
        <p>Toán 6 → 12, ôn thi vào 10 và tốt nghiệp THPT tại Hòa Xuân, Đà Nẵng – nhóm nhỏ, kèm 1 – 1.</p>
        <div class="chips"><span>Lớp 6 → 12</span><span>Đề thi thử vào 10</span><span>App luyện Toán</span></div>
        <span class="go">Vào trang Toán học <i>→</i></span></div>
    </a>
  </div>
</div></main>
<footer><div class="wrap">
  <nav><a href="tel:0848355888">Thầy An 0848.355.888</a><a href="tel:0917800365">Cô Anh 0917.800.365</a><i class="br"></i><a href="https://www.google.com/maps/search/?api=1&amp;query=71+Hu%E1%BB%B3nh+Ng%E1%BB%8Dc+%C4%90%E1%BB%A7%2C+H%C3%B2a+Xu%C3%A2n%2C+%C4%90%C3%A0+N%E1%BA%B5ng" target="_blank" rel="noopener">📍 71 Huỳnh Ngọc Đủ, Phường Hoà Xuân, Thành phố Đà Nẵng</a></nav>
</div></footer>
</body></html>
'''
