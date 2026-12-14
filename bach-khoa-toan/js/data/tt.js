/* Chuyên đề TOÁN THỰC TẾ — TT01–TT18 */
BK.nap('tt', String.raw`
@@ Lập phương trình, tỉ lệ, phần trăm
@TT01 | Giải bài toán bằng cách lập phương trình | 8,9 | CB | giai bai toan bang cach lap phuong trinh, dat an, dieu kien cua an, toan chuyen dong, toan nang suat | Word problems with equations
# Phương pháp
1. **Chọn ẩn**, đặt đơn vị và điều kiện cho ẩn.
2. Biểu diễn các đại lượng chưa biết theo ẩn và các đại lượng đã biết.
3. **Lập phương trình** biểu thị mối quan hệ.
4. Giải phương trình, **đối chiếu điều kiện**, trả lời.
# Ví dụ
? Một mảnh vườn hình chữ nhật có chu vi 56 m, chiều dài hơn chiều rộng 4 m. Tính diện tích.
Gọi chiều rộng là $x$ (m, $x>0$), chiều dài $x+4$: $2(2x+4)=56\iff x=12$. Diện tích $12\cdot16=192\ \text{m}^2$.
? Hai vòi cùng chảy thì đầy bể sau 6 giờ. Vòi I chảy một mình nhanh hơn vòi II 5 giờ. Hỏi mỗi vòi chảy một mình bao lâu đầy bể?
Gọi thời gian vòi I là $x$ giờ ($x>0$): $\dfrac1x+\dfrac1{x+5}=\dfrac16\iff x^2-7x-30=0\iff x=10$ (loại $-3$). Vòi I: 10 giờ, vòi II: 15 giờ.
# Lỗi sai
- Quên đặt điều kiện cho ẩn và nhận cả nghiệm âm.
- Bài năng suất: cộng **thời gian** thay vì cộng **phần việc làm trong 1 giờ**.
# Liên quan
DS20, DS29, TT04

@TT02 | Phần trăm: giảm giá, tăng giá, thuế VAT | 6,7 | CB | giam gia, khuyen mai, thue VAT, tang gia, phan tram lien tiep | Percentages in practice
# Công thức
Giảm p% :: \text{Giá mới}=\text{Giá cũ}\cdot(1-p\%)
Tăng p% :: \text{Giá mới}=\text{Giá cũ}\cdot(1+p\%)
Giá có thuế VAT 10% :: \text{Giá thanh toán}=\text{Giá chưa thuế}\cdot1{,}1
# Ví dụ
? Áo giá 400 000 đồng, giảm 20%, sau đó giảm thêm 10% trên giá đã giảm. Giá cuối cùng?
$400\,000\cdot0{,}8\cdot0{,}9=288\,000$ đồng (tức giảm 28%, không phải 30%).
? Hóa đơn ghi tổng thanh toán 550 000 đồng đã gồm VAT 10%. Giá chưa thuế?
$550\,000:1{,}1=500\,000$ đồng.
# Lỗi sai
- Giảm 20% rồi giảm tiếp 10% **không** bằng giảm 30%.
- Tăng 10% rồi giảm 10% không trở về giá ban đầu (còn 99%).
# Liên quan
DS09, TT03

@TT03 | Tính tiền điện bậc thang | 7,9 | VD | tien dien bac thang, kWh, bieu gia dien, hoa don dien | Tiered electricity pricing
# Phương pháp
Chia số điện tiêu thụ theo từng **bậc** (bậc 1: 0–50 kWh, bậc 2: 51–100, bậc 3: 101–200, bậc 4: 201–300…), nhân với đơn giá của bậc rồi cộng lại; sau đó cộng thuế VAT.
> Đơn giá thay đổi theo từng thời kì; ví dụ dưới đây dùng số làm tròn để minh họa.
# Ví dụ
? Đơn giá: bậc 1 là 1 900 đ, bậc 2 là 1 950 đ, bậc 3 là 2 250 đ (mỗi kWh). Nhà dùng 160 kWh. Tính tiền (chưa thuế).
$50\cdot1900+50\cdot1950+60\cdot2250=95\,000+97\,500+135\,000=327\,500$ đồng.
# Lỗi sai
- Lấy toàn bộ số điện nhân với đơn giá bậc cao nhất.
# Liên quan
TT02

@TT04 | Bài toán lập hệ phương trình | 9 | CB | lap he phuong trinh, bai toan mua ban, pha tron, nong do, chu so | Word problems with systems
# Phương pháp
Chọn **hai ẩn** ứng với hai đại lượng chưa biết, lập **hai phương trình** từ hai dữ kiện, giải hệ, đối chiếu điều kiện.
# Ví dụ
? Mua 3 quyển vở và 2 cây bút hết 36 nghìn; mua 2 quyển vở và 3 cây bút hết 34 nghìn. Tính giá mỗi loại.
$\begin{cases}3x+2y=36\\2x+3y=34\end{cases}\Rightarrow x=8,\ y=6$: vở 8 nghìn, bút 6 nghìn.
? Trộn dung dịch muối 10% với dung dịch 25% để được 300 g dung dịch 15%. Cần bao nhiêu gam mỗi loại?
$\begin{cases}x+y=300\\0{,}1x+0{,}25y=45\end{cases}\Rightarrow x=200,\ y=100$.
# Công cụ
hpt
# Liên quan
DS25, TT01

@TT05 | Tỉ lệ bản đồ, tỉ lệ xích | 6,7 | CB | ti le ban do, ti le xich, khoang cach thuc te, ban ve | Map scale
# Công thức
Tỉ lệ bản đồ :: T=\frac{\text{khoảng cách trên bản đồ}}{\text{khoảng cách thực tế}}\quad(\text{cùng đơn vị})
# Ví dụ
? Bản đồ tỉ lệ $1:500\,000$; hai thành phố cách nhau 6 cm trên bản đồ. Khoảng cách thực tế?
$6\cdot500\,000=3\,000\,000$ cm $=30$ km.
? Bản vẽ nhà tỉ lệ $1:100$, phòng khách dài 4,5 m. Trên bản vẽ dài bao nhiêu?
$450:100=4{,}5$ cm.
# Lỗi sai
- Quên đổi cm sang km (1 km = 100 000 cm).
# Công cụ
doidv
# Liên quan
DS09, TT16

@@ Tài chính
@TT06 | Lãi đơn, lãi kép, gửi tiết kiệm | 9,11 | CB | lai don, lai kep, gui tiet kiem, lai suat, so tien nhan duoc | Simple and compound interest
# Công thức
Lãi đơn :: T=A(1+nr)
Lãi kép :: T=A(1+r)^n
Gửi đều A mỗi kì (đầu kì) :: T=A\cdot\frac{(1+r)^n-1}{r}\cdot(1+r)
Số kì để đạt T (lãi kép) :: n=\log_{1+r}\frac TA
# Ví dụ
? Gửi 100 triệu, lãi kép 6%/năm. Sau 5 năm nhận bao nhiêu?
$T=100\cdot1{,}06^5\approx133{,}82$ triệu đồng.
? Sau ít nhất bao nhiêu năm số tiền trên gấp đôi?
$1{,}06^n\ge2\iff n\ge\log_{1{,}06}2\approx11{,}9$ ⇒ 12 năm.
# Lỗi sai
- Lãi suất theo năm nhưng gửi theo tháng: phải dùng $r=\dfrac{6\%}{12}$ và $n$ là số tháng.
# Công cụ
laisuat
# Liên quan
DS33, DS35, TT07

@TT07 | Vay trả góp | 11,12 | VD | tra gop, vay ngan hang, tra deu hang thang, du no | Loan repayment
# Công thức
Trả đều m mỗi kì, vay A, lãi r/kì, n kì :: m=\frac{A\cdot r\cdot(1+r)^n}{(1+r)^n-1}
# Bản chất
Sau mỗi kì, dư nợ được nhân $(1+r)$ rồi trừ $m$. Sau $n$ kì dư nợ bằng 0: $A(1+r)^n-m\dfrac{(1+r)^n-1}{r}=0$ (tổng cấp số nhân).
# Ví dụ
? Vay 50 triệu, lãi 1%/tháng, trả đều trong 12 tháng. Mỗi tháng trả bao nhiêu?
$m=\dfrac{50\cdot0{,}01\cdot1{,}01^{12}}{1{,}01^{12}-1}\approx4{,}44$ triệu đồng.
# Công cụ
laisuat
# Liên quan
TT06, DS33

@TT08 | Tăng trưởng mũ: dân số, vi khuẩn, phóng xạ | 11,12 | VD | tang truong dan so, vi khuan, phong xa, chu ki ban ra, ham mu | Exponential growth and decay
# Công thức
Tăng trưởng :: S=A\cdot e^{rt}\quad\text{hoặc}\quad S=A(1+r)^t
Phân rã phóng xạ (chu kì bán rã T) :: m(t)=m_0\left(\frac12\right)^{t/T}
# Ví dụ
? Dân số 100 triệu, tăng 1%/năm. Sau 10 năm?
$100\cdot1{,}01^{10}\approx110{,}5$ triệu người.
? Chất phóng xạ có chu kì bán rã 5 năm. Sau 15 năm còn bao nhiêu phần trăm?
$\left(\dfrac12\right)^3=12{,}5\%$.
# Liên quan
DS35, GT03

@TT18 | Mô hình mũ – lôgarit: độ pH, độ Richter, decibel | 11 | VD | do pH, do richter, dong dat, decibel, cuong do am, thang logarit | Logarithmic scales: pH, Richter, decibel
# Khái niệm
Nhiều đại lượng trong thực tế biến thiên rất rộng nên được đo bằng **thang lôgarit**: tăng 1 đơn vị trên thang ứng với **gấp 10 lần** đại lượng gốc.
# Công thức
Độ pH :: \text{pH}=-\log\left[\text{H}^+\right]
Độ lớn động đất (thang Richter) :: M=\log\frac A{A_0}
Mức cường độ âm :: L=10\log\frac I{I_0}\ (\text{dB}),\qquad I_0=10^{-12}\ \text{W/m}^2
# Ví dụ
? Dung dịch có nồng độ $\left[\text{H}^+\right]=10^{-3}$ mol/L. Tính độ pH.
$\text{pH}=-\log10^{-3}=3$ (môi trường axit).
? Trận động đất $8$ độ Richter có biên độ gấp bao nhiêu lần trận $6$ độ?
$M_1-M_2=\log\dfrac{A_1}{A_2}=2$ nên $\dfrac{A_1}{A_2}=10^2=100$ lần.
? Âm thanh $80$ dB có cường độ gấp bao nhiêu lần âm thanh $50$ dB?
$10\log\dfrac{I_1}{I_2}=30$ nên $\dfrac{I_1}{I_2}=10^3=1000$ lần.
? Cường độ âm tăng gấp đôi thì mức cường độ âm tăng bao nhiêu?
$\Delta L=10\log2\approx3{,}01$ dB.
# Lỗi sai
- Nghĩ tăng 1 độ Richter là mạnh gấp đôi (thực ra biên độ gấp 10 lần).
- Cộng trực tiếp mức cường độ âm: hai nguồn 60 dB không tạo ra 120 dB (chỉ khoảng 63 dB).
# Liên quan
DS34, DS35, TT08, DS42

@@ Đo đạc và hình học thực tế
@TT09 | Đo chiều cao, khoảng cách gián tiếp | 8,9 | CB | do chieu cao, bong nang, goc nang, cay, toa nha, be rong song, tam giac dong dang | Indirect measurement
# Phương pháp
- **Dùng bóng nắng / tam giác đồng dạng:** $\dfrac{h}{\text{bóng của vật}}=\dfrac{\text{chiều cao cọc}}{\text{bóng của cọc}}$.
- **Dùng góc nâng:** đứng cách chân tháp $d$, đo góc nâng $\alpha$: $h=d\cdot\tan\alpha+\text{chiều cao mắt}$.
# Hình
tslggocnhon
# Ví dụ
? Cột cờ có bóng dài 9 m, cùng lúc cây cọc cao 1,5 m có bóng dài 1,2 m. Cột cờ cao bao nhiêu?
$h=9\cdot\dfrac{1{,}5}{1{,}2}=11{,}25$ m.
? Đứng cách tòa nhà 30 m, nhìn đỉnh với góc nâng $40^\circ$, mắt cao 1,6 m. Tòa nhà cao bao nhiêu?
$h=30\tan40^\circ+1{,}6\approx25{,}2+1{,}6=26{,}8$ m.
# Liên quan
HH17, LG18, LG17

@TT10 | Diện tích: lát nền, sơn tường, đất đai | 6,7 | CB | lat nen, son tuong, so vien gach, dien tich dat, chi phi | Area in practice
# Phương pháp
Tính diện tích cần phủ (trừ phần cửa, phần không làm), chia cho diện tích một viên gạch hoặc nhân với đơn giá; luôn **đổi cùng đơn vị**.
# Ví dụ
? Nền nhà $6\ \text{m}\times4\ \text{m}$ lát gạch $40\ \text{cm}\times40\ \text{cm}$. Cần bao nhiêu viên?
$\dfrac{24}{0{,}16}=150$ viên.
? Sơn 4 bức tường phòng dài 5 m, rộng 4 m, cao 3 m, trừ cửa tổng $5\ \text{m}^2$; 1 lít sơn phủ $10\ \text{m}^2$. Cần bao nhiêu lít?
$S=2(5+4)\cdot3-5=49\ \text{m}^2$ ⇒ cần $4{,}9$ lít (mua 5 lít).
# Công cụ
doidv
# Liên quan
HH38, KH02

@TT11 | Thể tích: bể nước, bồn chứa, khối bê tông | 7,9 | CB | the tich be nuoc, bon nuoc, be tong, lit, m3 | Volume in practice
# Ghi nhớ
$1\ \text{m}^3=1000\ \text{lít}$; $1\ \text{dm}^3=1\ \text{lít}$; $1\ \text{cm}^3=1\ \text{ml}$.
# Ví dụ
? Bồn nước hình trụ đường kính 1 m, cao 1,4 m. Chứa được bao nhiêu lít?
$V=\pi\cdot0{,}5^2\cdot1{,}4\approx1{,}1\ \text{m}^3=1100$ lít.
? Đổ bê tông móng băng dài 20 m, tiết diện $0{,}4\ \text{m}\times0{,}5\ \text{m}$. Cần bao nhiêu khối bê tông?
$20\cdot0{,}4\cdot0{,}5=4\ \text{m}^3$.
# Công cụ
khoi
# Liên quan
KH02, KH05, TT16

@TT12 | Chuyển động: quãng đường, vận tốc, thời gian | 6,8 | CB | chuyen dong, van toc, quang duong, thoi gian, ngoc dong, xuoi dong, gap nhau | Motion problems
# Công thức
Quãng đường :: s=v\cdot t
Gặp nhau (ngược chiều) :: t=\frac{s}{v_1+v_2}
Đuổi kịp (cùng chiều) :: t=\frac{s}{v_1-v_2}
Xuôi, ngược dòng :: v_{xuôi}=v+v_{nước},\quad v_{ngược}=v-v_{nước}
# Ví dụ
? Hai xe đi ngược chiều từ A và B cách nhau 180 km, vận tốc 40 km/h và 50 km/h. Sau bao lâu gặp nhau?
$t=\dfrac{180}{90}=2$ giờ.
# Lỗi sai
- Không đổi phút sang giờ (20 phút $=\dfrac13$ giờ).
# Liên quan
TT01, TT15

@@ Tối ưu và giải tích ứng dụng
@TT13 | Tối ưu hình học: hộp, bể, hàng rào | 12 | VD | thiet ke hop, be khong nap, hang rao dien tich lon nhat, toi uu vat lieu | Geometric optimization
# Phương pháp
Đặt ẩn $x$, biểu diễn đại lượng cần tối ưu thành hàm $f(x)$ trên miền xác định thực tế, lập bảng biến thiên (đạo hàm) hoặc dùng BĐT Cô-si.
# Ví dụ
? Từ tấm tôn vuông cạnh 60 cm, cắt bốn góc bốn hình vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để thể tích lớn nhất.
$V=x(60-2x)^2$, $0<x<30$. $V'=(60-2x)(60-6x)=0\Rightarrow x=10$. $V_{max}=10\cdot40^2=16\,000\ \text{cm}^3$.
? Rào một mảnh đất hình chữ nhật sát bờ sông (không rào cạnh sông) bằng 100 m lưới. Diện tích lớn nhất?
Cạnh vuông góc bờ là $x$: $S=x(100-2x)$, lớn nhất khi $x=25$: $S=1250\ \text{m}^2$.
# Liên quan
GT22, DS22

@TT14 | Tối ưu kinh tế: lợi nhuận, chi phí | 12 | VD | loi nhuan lon nhat, chi phi nho nhat, gia ban toi uu, doanh thu | Economic optimization
# Phương pháp
Lợi nhuận = Doanh thu − Chi phí. Biểu diễn theo ẩn (giá bán, sản lượng), tìm giá trị lớn nhất bằng đạo hàm hoặc đỉnh parabol.
# Ví dụ
? Bán 1 sản phẩm giá 50 nghìn thì bán được 400 sản phẩm/tháng; cứ tăng giá 1 nghìn thì bán giảm 5 sản phẩm. Giá vốn 30 nghìn. Tìm giá bán để lợi nhuận lớn nhất.
Giá $50+x$: $L=(20+x)(400-5x)=-5x^2+300x+8000$, lớn nhất khi $x=30$ ⇒ giá 80 nghìn, lợi nhuận 12,5 triệu.
# Liên quan
GT22, TT13

@TT15 | Vận tốc, gia tốc; quãng đường bằng tích phân | 11,12 | VD | van toc tuc thoi, gia toc, dao ham quang duong, tich phan van toc | Velocity and acceleration
# Công thức
Vận tốc tức thời :: v(t)=s'(t)
Gia tốc :: a(t)=v'(t)=s''(t)
Quãng đường từ t = a đến t = b (v ≥ 0) :: s=\int_a^b v(t)\,dt
# Ví dụ
? Ô tô đang chạy 20 m/s thì phanh, chuyển động chậm dần với $v(t)=20-5t$ (m/s). Ô tô đi thêm bao nhiêu mét?
Dừng khi $t=4$: $s=\displaystyle\int_0^4(20-5t)\,dt=80-40=40$ m.
# Liên quan
GT11, GT20

@TT16 | Đổi đơn vị đo | 6 | CB | doi don vi, do dai, dien tich, the tich, khoi luong, thoi gian, van toc km/h m/s | Unit conversion
# Ghi nhớ
- Độ dài: mỗi đơn vị liền kề gấp **10** lần (km, hm, dam, m, dm, cm, mm).
- Diện tích: gấp **100** lần; $1\ \text{ha}=10\,000\ \text{m}^2$.
- Thể tích: gấp **1000** lần; $1\ \text{m}^3=1000\ \text{dm}^3=1000\ \text{lít}$.
- Vận tốc: $1\ \text{m/s}=3{,}6\ \text{km/h}$.
# Ví dụ
? Đổi 72 km/h ra m/s; đổi $2{,}5\ \text{ha}$ ra $\text{m}^2$.
$72:3{,}6=20$ m/s; $25\,000\ \text{m}^2$.
# Công cụ
doidv
# Liên quan
BT24, TT11

@TT17 | Bài toán quy hoạch tuyến tính | 10 | VD | quy hoach tuyen tinh, loi nhuan lon nhat, mien nghiem, dinh cua mien da giac | Linear programming
# Phương pháp
1. Đặt ẩn $x, y$; lập **hệ bất phương trình** ràng buộc và hàm mục tiêu $F=ax+by$.
2. Vẽ **miền nghiệm** (đa giác).
3. Giá trị lớn nhất / nhỏ nhất của $F$ đạt tại **một đỉnh** của đa giác: tính $F$ tại các đỉnh và so sánh.
# Ví dụ
? Xưởng làm bàn và ghế: bàn lãi 2 triệu, ghế lãi 1 triệu. Mỗi tuần có tối đa 40 giờ công (bàn 4 giờ, ghế 1 giờ) và tối đa 16 đơn vị gỗ (bàn 1, ghế 1). Làm bao nhiêu bàn, ghế để lãi nhiều nhất?
$\begin{cases}4x+y\le40\\x+y\le16\\x,y\ge0\end{cases}$; đỉnh $(0;0),(10;0),(8;8),(0;16)$. $F=2x+y$: $0;20;24;16$ ⇒ làm 8 bàn, 8 ghế, lãi 24 triệu.
# Liên quan
DS27, DS26
`);
