/* BẢNG TRA NHANH — BT01–BT26 */
BK.nap('bt', String.raw`
@@ Bảng số
@BT01 | Bảng cửu chương | 6 | CB | cuu chuong, bang nhan, phep nhan | Multiplication table
# Bảng
gen: cuuchuong
# Ghi nhớ
- Nhân với 9: $9\cdot n=10n-n$. Nhân với 11 số có hai chữ số: $\overline{ab}\cdot11=\overline{a(a+b)b}$ (nhớ nếu $a+b\ge10$).
# Liên quan
BT03

@BT02 | Bảng số nguyên tố nhỏ hơn 1000 | 6 | CB | bang so nguyen to, so nguyen to nho hon 1000, sang Eratosthenes | Prime numbers table
# Bảng
gen: nguyento
# Ghi nhớ
Có **25** số nguyên tố nhỏ hơn 100 và **168** số nguyên tố nhỏ hơn 1000. Số 2 là số nguyên tố chẵn duy nhất.
# Liên quan
DS05, BT07

@BT03 | Bảng bình phương 1–100 | 8 | CB | bang binh phuong, so chinh phuong, n^2 | Table of squares
# Bảng
gen: binhphuong
# Ghi nhớ
Số chính phương chỉ có tận cùng 0, 1, 4, 5, 6, 9. Bình phương số tận cùng 5: $\overline{a5}^2=\overline{[a(a+1)]25}$, ví dụ $35^2=1225$.
# Liên quan
BT04, BT06

@BT04 | Bảng lập phương 1–40 | 8 | CB | bang lap phuong, n^3, can bac ba | Table of cubes
# Bảng
gen: lapphuong
# Liên quan
BT03, DS13

@BT05 | Bảng lũy thừa của 2, 3, 5 | 6 | CB | luy thua 2, luy thua 3, luy thua 5, 2^10 = 1024 | Powers table
# Bảng
gen: luythua
# Ghi nhớ
$2^{10}=1024\approx10^3$; $5^n\cdot2^n=10^n$.
# Liên quan
DS12

@BT06 | Bảng căn bậc hai 1–100 | 9 | CB | bang can bac hai, can thuc, rut gon can | Square roots table
# Bảng
gen: canbachai
# Ghi nhớ
$\sqrt2\approx1{,}414$; $\sqrt3\approx1{,}732$; $\sqrt5\approx2{,}236$.
# Liên quan
DS13, BT03

@BT07 | Bảng dấu hiệu chia hết | 6 | CB | dau hieu chia het, chia het cho 2 3 4 5 8 9 11 | Divisibility table
# Bảng
gen: chiahet
# Liên quan
DS04, BT02

@@ Đại số và giải tích
@BT08 | Bảy hằng đẳng thức đáng nhớ | 8 | CB | hang dang thuc, 7 hang dang thuc dang nho, binh phuong tong, lap phuong tong | Algebraic identities
# Công thức
Bình phương của tổng :: (a+b)^2=a^2+2ab+b^2
Bình phương của hiệu :: (a-b)^2=a^2-2ab+b^2
Hiệu hai bình phương :: a^2-b^2=(a-b)(a+b)
Lập phương của tổng :: (a+b)^3=a^3+3a^2b+3ab^2+b^3
Lập phương của hiệu :: (a-b)^3=a^3-3a^2b+3ab^2-b^3
Tổng hai lập phương :: a^3+b^3=(a+b)(a^2-ab+b^2)
Hiệu hai lập phương :: a^3-b^3=(a-b)(a^2+ab+b^2)
Mở rộng :: (a+b+c)^2=a^2+b^2+c^2+2ab+2bc+2ca
# Liên quan
DS16, DS17

@BT09 | Công thức lượng giác | 11 | CB | cong thuc luong giac, cong thuc cong, nhan doi, ha bac, bien doi tong thanh tich | Trigonometric formulas
# Công thức
Cơ bản :: \sin^2x+\cos^2x=1,\quad1+\tan^2x=\frac1{\cos^2x},\quad1+\cot^2x=\frac1{\sin^2x}
Cộng :: \sin(a\pm b)=\sin a\cos b\pm\cos a\sin b
Cộng :: \cos(a\pm b)=\cos a\cos b\mp\sin a\sin b
Cộng :: \tan(a\pm b)=\frac{\tan a\pm\tan b}{1\mp\tan a\tan b}
Nhân đôi :: \sin2a=2\sin a\cos a,\quad\cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a
Hạ bậc :: \cos^2a=\frac{1+\cos2a}2,\quad\sin^2a=\frac{1-\cos2a}2
Tổng thành tích :: \sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2
Tổng thành tích :: \cos a+\cos b=2\cos\frac{a+b}2\cos\frac{a-b}2,\quad\cos a-\cos b=-2\sin\frac{a+b}2\sin\frac{a-b}2
Tích thành tổng :: \cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)],\quad\sin a\sin b=\frac12[\cos(a-b)-\cos(a+b)]
# Ghi nhớ
"**Cos đối, sin bù, phụ chéo, hơn kém $\pi$ tan, cot**".
# Liên quan
LG08, LG10, BT10

@BT10 | Bảng giá trị lượng giác các góc đặc biệt | 9,11 | CB | gia tri luong giac dac biet, 30 45 60, sin cos tan goc dac biet | Special angle values
# Bảng
gen: giatrilg
# Ghi nhớ
$\sin0^\circ,\sin30^\circ,\sin45^\circ,\sin60^\circ,\sin90^\circ=\dfrac{\sqrt0}2,\dfrac{\sqrt1}2,\dfrac{\sqrt2}2,\dfrac{\sqrt3}2,\dfrac{\sqrt4}2$; côsin theo thứ tự ngược lại.
# Hình
vongtronlg: 30
# Công cụ
vtlg
# Liên quan
LG02, BT09

@BT11 | Bảng đạo hàm | 11 | CB | bang dao ham, dao ham co ban, dao ham ham hop, quy tac tinh dao ham | Derivatives table
# Công thức
Hằng số, lũy thừa :: (c)'=0,\quad(x^n)'=nx^{n-1},\quad(\sqrt x)'=\frac1{2\sqrt x}
Phân thức :: \left(\frac1x\right)'=-\frac1{x^2}
Lượng giác :: (\sin x)'=\cos x,\quad(\cos x)'=-\sin x
Lượng giác :: (\tan x)'=\frac1{\cos^2x},\quad(\cot x)'=-\frac1{\sin^2x}
Mũ :: (e^x)'=e^x,\quad(a^x)'=a^x\ln a
Lôgarit :: (\ln x)'=\frac1x,\quad(\log_ax)'=\frac1{x\ln a}
Quy tắc :: (u\pm v)'=u'\pm v',\quad(uv)'=u'v+uv',\quad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
Hàm hợp :: (u^n)'=nu^{n-1}u',\quad(\sin u)'=u'\cos u,\quad(e^u)'=u'e^u,\quad(\ln u)'=\frac{u'}u
# Liên quan
GT11, GT12, BT12

@BT12 | Bảng nguyên hàm | 12 | CB | bang nguyen ham, nguyen ham co ban, tich phan | Antiderivatives table
# Công thức
Lũy thừa :: \int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\ne-1)
Nghịch đảo :: \int\frac{dx}x=\ln|x|+C
Mũ :: \int e^xdx=e^x+C,\quad\int a^xdx=\frac{a^x}{\ln a}+C
Lượng giác :: \int\sin x\,dx=-\cos x+C,\quad\int\cos x\,dx=\sin x+C
Lượng giác :: \int\frac{dx}{\cos^2x}=\tan x+C,\quad\int\frac{dx}{\sin^2x}=-\cot x+C
Dạng ax + b :: \int(ax+b)^\alpha dx=\frac{(ax+b)^{\alpha+1}}{a(\alpha+1)}+C,\quad\int\frac{dx}{ax+b}=\frac1a\ln|ax+b|+C
Dạng ax + b :: \int e^{ax+b}dx=\frac1ae^{ax+b}+C,\quad\int\cos(ax+b)\,dx=\frac1a\sin(ax+b)+C
# Liên quan
GT19, GT20, BT11

@BT13 | Bảng giới hạn đặc biệt | 11 | CB | gioi han dac biet, gioi han day so, gioi han ham so, vo cuc | Special limits
# Công thức
Dãy số :: \lim\frac1{n^k}=0\ (k>0),\quad\lim q^n=0\ (|q|<1),\quad\lim\frac cn=0
Hàm số tại vô cực :: \lim_{x\to\pm\infty}\frac c{x^k}=0,\quad\lim_{x\to+\infty}x^k=+\infty
Hàm số tại một điểm :: \lim_{x\to0^+}\frac1x=+\infty,\quad\lim_{x\to0^-}\frac1x=-\infty
Đặc biệt (mở rộng) :: \lim_{x\to0}\frac{\sin x}x=1,\quad\lim_{x\to0}\frac{e^x-1}x=1,\quad\lim_{x\to\pm\infty}\left(1+\frac1x\right)^x=e
Cấp số nhân lùi vô hạn :: S=\frac{u_1}{1-q}\ (|q|<1)
# Liên quan
GT07, GT08

@BT14 | Bảng công thức lũy thừa, lôgarit | 11 | CB | cong thuc luy thua, cong thuc logarit, doi co so | Exponent and logarithm rules
# Công thức
Lũy thừa :: a^m\cdot a^n=a^{m+n},\quad\frac{a^m}{a^n}=a^{m-n},\quad(a^m)^n=a^{mn}
Lũy thừa :: (ab)^n=a^nb^n,\quad a^{-n}=\frac1{a^n},\quad a^{\frac mn}=\sqrt[n]{a^m}
Định nghĩa lôgarit :: \log_ab=c\iff a^c=b\quad(0<a\ne1,\ b>0)
Lôgarit :: \log_a(bc)=\log_ab+\log_ac,\quad\log_a\frac bc=\log_ab-\log_ac
Lôgarit :: \log_ab^\alpha=\alpha\log_ab,\quad\log_{a^\beta}b=\frac1\beta\log_ab
Đổi cơ số :: \log_ab=\frac{\log_cb}{\log_ca},\quad\log_ab\cdot\log_ba=1
# Liên quan
DS34, DS35

@BT15 | Bảng xét dấu nhị thức, tam thức | 10 | CB | xet dau tam thuc bac hai, trong trai ngoai cung, xet dau nhi thuc | Sign tables
# Ghi nhớ
- **Nhị thức** $ax+b$: "**phải cùng, trái khác**" — bên phải nghiệm cùng dấu $a$, bên trái trái dấu $a$.
- **Tam thức** $f(x)=ax^2+bx+c$:
| Trường hợp | Dấu của f(x) |
| Δ < 0 | luôn cùng dấu a |
| Δ = 0 | cùng dấu a với mọi x ≠ −b/(2a) |
| Δ > 0 | "trong trái, ngoài cùng": trái dấu a giữa hai nghiệm, cùng dấu a ngoài hai nghiệm |
# Liên quan
DS26, DS28

@BT16 | Dạng đồ thị các hàm số thường gặp | 10,12 | CB | dang do thi, bac ba, trung phuong, phan thuc, parabol | Graph shapes
# Hình
bac1
parabol
bac3
tiemcan
muvalog
# Ghi nhớ
- **Bậc ba**: $a>0$ thì nhánh phải đi lên; có hai cực trị ⇔ $y'=0$ có hai nghiệm phân biệt.
- **Phân thức** $y=\dfrac{ax+b}{cx+d}$: tiệm cận đứng $x=-\dfrac dc$, tiệm cận ngang $y=\dfrac ac$.
# Công cụ
dothi
# Liên quan
GT13, GT16

@@ Hình học
@BT17 | Bảng chu vi, diện tích hình phẳng | 6,9 | CB | cong thuc dien tich, chu vi, hinh tron, hinh thang, tam giac | Area formulas
# Công thức
Hình chữ nhật :: P=2(a+b),\quad S=ab
Hình vuông :: P=4a,\quad S=a^2
Tam giác :: S=\frac12ah=\frac12ab\sin C=\sqrt{p(p-a)(p-b)(p-c)}
Hình thang :: S=\frac{(a+b)h}2
Hình bình hành :: S=ah
Hình thoi :: S=\frac{d_1d_2}2
Hình tròn :: C=2\pi R,\quad S=\pi R^2
Hình quạt n° :: S=\frac{\pi R^2n}{360},\quad l=\frac{\pi Rn}{180}
Tam giác đều cạnh a :: S=\frac{a^2\sqrt3}4
# Liên quan
HH38, HH27

@BT18 | Bảng thể tích, diện tích các khối | 7-12 | CB | cong thuc the tich, dien tich xung quanh, khoi tru, khoi non, khoi cau, khoi chop | Volume formulas
# Công thức
Hình hộp chữ nhật :: V=abc,\quad S_{xq}=2(a+b)c
Hình lập phương :: V=a^3,\quad S_{tp}=6a^2
Lăng trụ :: V=Bh
Hình chóp :: V=\frac13Bh
Hình trụ :: V=\pi r^2h,\quad S_{xq}=2\pi rh
Hình nón :: V=\frac13\pi r^2h,\quad S_{xq}=\pi rl
Nón cụt :: V=\frac13\pi h(r_1^2+r_1r_2+r_2^2)
Hình cầu :: V=\frac43\pi R^3,\quad S=4\pi R^2
# Công cụ
khoi
# Liên quan
KH02, KG17, KG18

@BT19 | Bảng công thức vectơ | 10 | CB | cong thuc vecto, quy tac ba diem, trung diem, trong tam, tich vo huong | Vector formulas
# Công thức
Quy tắc ba điểm :: \overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC},\quad\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}
Hình bình hành :: \overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}
Trung điểm :: \overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}
Trọng tâm :: \overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0
Tích vô hướng :: \vec a\cdot\vec b=|\vec a||\vec b|\cos(\vec a,\vec b)
# Liên quan
VT05, VT07, VT09

@BT20 | Bảng công thức tọa độ Oxy | 10 | CB | cong thuc toa do oxy, khoang cach, duong thang, duong tron, goc | Coordinate formulas (plane)
# Công thức
Vectơ, độ dài :: \overrightarrow{AB}=(x_B-x_A;y_B-y_A),\quad AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}
Trung điểm, trọng tâm :: I\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right),\quad G\left(\frac{\sum x}3;\frac{\sum y}3\right)
Đường thẳng :: a(x-x_0)+b(y-y_0)=0
Khoảng cách :: d(M,\Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}
Góc hai đường thẳng :: \cos\varphi=\frac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\sqrt{a_2^2+b_2^2}}
Đường tròn :: (x-a)^2+(y-b)^2=R^2
Elip, hypebol, parabol :: \frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad y^2=2px
# Công cụ
oxy
# Liên quan
VT11, VT15, VT20

@BT21 | Bảng công thức tọa độ Oxyz | 12 | CB | cong thuc oxyz, mat phang, duong thang, mat cau, khoang cach | Coordinate formulas (space)
# Công thức
Độ dài :: AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}
Tích vô hướng :: \vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3
Mặt phẳng :: A(x-x_0)+B(y-y_0)+C(z-z_0)=0
Đường thẳng :: \frac{x-x_0}a=\frac{y-y_0}b=\frac{z-z_0}c
Khoảng cách điểm – mặt phẳng :: d=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}
Mặt cầu :: (x-a)^2+(y-b)^2+(z-c)^2=R^2
# Liên quan
OX01, OX05, OX11

@@ Xác suất – thống kê
@BT22 | Bảng công thức tổ hợp, xác suất | 10,12 | CB | cong thuc to hop, chinh hop, hoan vi, xac suat, Bayes | Probability formulas
# Công thức
Hoán vị, chỉnh hợp, tổ hợp :: P_n=n!,\quad A_n^k=\frac{n!}{(n-k)!},\quad C_n^k=\frac{n!}{k!(n-k)!}
Xác suất cổ điển :: P(A)=\frac{n(A)}{n(\Omega)},\quad P(\bar A)=1-P(A)
Cộng, nhân :: P(A\cup B)=P(A)+P(B)-P(AB),\quad P(AB)=P(A)P(B)\ \text{(độc lập)}
Có điều kiện :: P(A\mid B)=\frac{P(AB)}{P(B)}
Toàn phần, Bayes :: P(A)=P(B)P(A\mid B)+P(\bar B)P(A\mid\bar B),\quad P(B\mid A)=\frac{P(B)P(A\mid B)}{P(A)}
# Công cụ
tohop
# Liên quan
XS19, XS21, XS26

@BT23 | Bảng công thức thống kê | 10,12 | CB | cong thuc thong ke, trung binh, phuong sai, do lech chuan, tu phan vi | Statistics formulas
# Công thức
Số trung bình :: \bar x=\frac1N\sum n_ix_i
Phương sai :: s^2=\frac1N\sum n_i(x_i-\bar x)^2=\overline{x^2}-\bar x^2
Độ lệch chuẩn :: s=\sqrt{s^2}
Khoảng biến thiên, tứ phân vị :: R=x_{max}-x_{min},\quad\Delta_Q=Q_3-Q_1
Giá trị bất thường :: x<Q_1-1{,}5\Delta_Q\ \text{hoặc}\ x>Q_3+1{,}5\Delta_Q
# Công cụ
thongke
# Liên quan
XS07, XS11

@@ Đơn vị, kí hiệu, thuật ngữ
@BT24 | Bảng đơn vị đo | 6 | CB | bang don vi do, do dai, dien tich, the tich, khoi luong, thoi gian | Units table
# Bảng
| Đại lượng | Đơn vị và quan hệ |
| Độ dài | 1 km = 10 hm = 100 dam = 1000 m; 1 m = 10 dm = 100 cm = 1000 mm |
| Diện tích | 1 m² = 100 dm² = 10 000 cm²; 1 ha = 10 000 m²; 1 km² = 100 ha |
| Thể tích | 1 m³ = 1000 dm³ = 1 000 000 cm³; 1 dm³ = 1 lít; 1 cm³ = 1 ml |
| Khối lượng | 1 tấn = 10 tạ = 100 yến = 1000 kg; 1 kg = 1000 g |
| Thời gian | 1 giờ = 60 phút = 3600 giây; 1 ngày = 24 giờ |
| Vận tốc | 1 m/s = 3,6 km/h |
| Góc | 180° = π rad; 1° = 60′; 1 rad ≈ 57,3° |
# Công cụ
doidv
# Liên quan
TT16

@BT25 | Bảng kí hiệu toán học | 6-12 | CB | ki hieu toan hoc, thuoc, khong thuoc, tap con, suy ra, tuong duong, vo cuc | Mathematical symbols
# Bảng
| Kí hiệu | Đọc là | Ví dụ |
| $\in,\ \notin$ | thuộc, không thuộc | $2\in\N$ |
| $\subset$ | là tập con của | $\N\subset\Z$ |
| $\cap,\ \cup,\ \setminus$ | giao, hợp, hiệu | $A\cap B$ |
| $\varnothing$ | tập rỗng | |
| $\Rightarrow,\ \iff$ | suy ra, tương đương | $x=2\Rightarrow x^2=4$ |
| $\forall,\ \exists$ | với mọi, tồn tại | $\forall x\in\R$ |
| $\N,\Z,\Q,\R$ | tập số tự nhiên, nguyên, hữu tỉ, thực | |
| $\perp,\ \parallel$ | vuông góc, song song | $a\perp b$ |
| $\sim,\ \cong$ | đồng dạng, bằng nhau | $\triangle ABC\backsim\triangle DEF$ |
| $\infty$ | vô cực | $\lim\limits_{x\to+\infty}$ |
| $\sum,\ \int$ | tổng, tích phân | $\sum_{i=1}^n i$ |
| $\lvert x\rvert$ | giá trị tuyệt đối | $\lvert-3\rvert=3$ |
# Liên quan
DS01, BT26

@BT26 | Thuật ngữ Toán học Việt – Anh | 6-12 | CB | thuat ngu toan tieng anh, tu vung toan, english math terms, song ngu | Vietnamese–English math glossary
# Bảng
| Tiếng Việt | Tiếng Anh |
| Số tự nhiên, số nguyên | natural number, integer |
| Phân số, tử số, mẫu số | fraction, numerator, denominator |
| Số nguyên tố, hợp số | prime number, composite number |
| Ước chung lớn nhất, bội chung nhỏ nhất | greatest common divisor, least common multiple |
| Phương trình, bất phương trình | equation, inequality |
| Nghiệm, tập nghiệm | solution (root), solution set |
| Hàm số, đồ thị, tập xác định | function, graph, domain |
| Đạo hàm, tích phân, nguyên hàm | derivative, integral, antiderivative |
| Giới hạn, liên tục | limit, continuous |
| Cấp số cộng, cấp số nhân | arithmetic progression, geometric progression |
| Tam giác cân, đều, vuông | isosceles, equilateral, right triangle |
| Cạnh huyền, đường trung tuyến, đường cao | hypotenuse, median, altitude |
| Đường phân giác, trung trực | angle bisector, perpendicular bisector |
| Đường tròn, bán kính, đường kính, dây cung | circle, radius, diameter, chord |
| Tiếp tuyến, cát tuyến | tangent, secant |
| Hình bình hành, hình thang, hình thoi | parallelogram, trapezoid, rhombus |
| Chu vi, diện tích, thể tích | perimeter, area, volume |
| Vectơ, tích vô hướng | vector, dot product |
| Hình chóp, lăng trụ, hình trụ, hình nón, hình cầu | pyramid, prism, cylinder, cone, sphere |
| Xác suất, biến cố, không gian mẫu | probability, event, sample space |
| Trung bình, trung vị, mốt, phương sai | mean, median, mode, variance |
> Mỗi mục trong bách khoa đều ghi tên tiếng Anh ở đầu bài — có thể tìm kiếm bằng tiếng Anh.
# Liên quan
BT25
`);
