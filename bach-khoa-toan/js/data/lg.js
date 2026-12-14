/* Chuyên đề LƯỢNG GIÁC — LG01–LG18 */
BK.nap('lg', String.raw`
@@ Lượng giác trong tam giác vuông (lớp 9)
@LG17 | Tỉ số lượng giác của góc nhọn | 9 | CB | ti so luong giac, sin cos tan cot goc nhon, canh doi, canh ke, canh huyen, goc phu nhau | Trigonometric ratios
# Khái niệm
Trong tam giác vuông, với góc nhọn $\alpha$:
$$\sin\alpha=\frac{\text{đối}}{\text{huyền}},\quad\cos\alpha=\frac{\text{kề}}{\text{huyền}},\quad\tan\alpha=\frac{\text{đối}}{\text{kề}},\quad\cot\alpha=\frac{\text{kề}}{\text{đối}}$$
# Hình
tslggocnhon | $\sin\alpha=\dfrac{BC}{AC}$, $\cos\alpha=\dfrac{AB}{AC}$, $\tan\alpha=\dfrac{BC}{AB}$
# Tính chất
- $0<\sin\alpha<1$, $0<\cos\alpha<1$ với góc nhọn.
- **Hai góc phụ nhau** ($\alpha+\beta=90^\circ$): sin góc này bằng cos góc kia, tan góc này bằng cot góc kia.
- Khi $\alpha$ tăng từ $0^\circ$ đến $90^\circ$: $\sin\alpha,\tan\alpha$ tăng; $\cos\alpha,\cot\alpha$ giảm.
# Công thức
Góc phụ nhau :: \sin\alpha=\cos(90^\circ-\alpha),\quad\tan\alpha=\cot(90^\circ-\alpha)
Hệ thức :: \sin^2\alpha+\cos^2\alpha=1,\quad\tan\alpha=\frac{\sin\alpha}{\cos\alpha},\quad\tan\alpha\cdot\cot\alpha=1
# Ghi nhớ
Câu vần: **"Sin đi học (đối/huyền), Cos không hư (kề/huyền), Tan đoàn kết (đối/kề), Cot kết đoàn (kề/đối)."**
# Ví dụ
? Tam giác $ABC$ vuông tại $A$, $AB=3$, $AC=4$. Tính các tỉ số lượng giác của góc $B$.
$BC=5$. $\sin B=\dfrac{AC}{BC}=\dfrac45$, $\cos B=\dfrac35$, $\tan B=\dfrac43$, $\cot B=\dfrac34$.
? Biết $\sin\alpha=0{,}6$ (góc nhọn). Tính $\cos\alpha,\ \tan\alpha$.
$\cos\alpha=\sqrt{1-0{,}36}=0{,}8$; $\tan\alpha=\dfrac{0{,}6}{0{,}8}=0{,}75$.
# Lỗi sai
- Lấy cạnh đối, cạnh kề theo nhầm góc (phải xét đúng góc đang tính).
- Tính tỉ số lượng giác của góc vuông bằng định nghĩa trên (chỉ dùng cho góc nhọn).
# Liên quan
LG18, LG03, HH26

@LG18 | Hệ thức giữa cạnh và góc trong tam giác vuông – Giải tam giác vuông | 9 | CB | he thuc canh va goc, giai tam giac vuong, do chieu cao, goc nang, goc ha | Solving right triangles
# Công thức
Cạnh góc vuông theo cạnh huyền :: b=a\sin B=a\cos C
Cạnh góc vuông theo cạnh kia :: b=c\tan B=c\cot C
# Phát biểu
Trong tam giác vuông, mỗi cạnh góc vuông bằng:
- cạnh huyền nhân **sin góc đối** hoặc nhân **cos góc kề**;
- cạnh góc vuông kia nhân **tan góc đối** hoặc nhân **cot góc kề**.
**Giải tam giác vuông:** biết hai yếu tố (trong đó ít nhất một cạnh) thì tìm được các cạnh, góc còn lại.
# Hình
tslggocnhon
# Ví dụ
? Một cái thang dài 4 m dựa vào tường, tạo với mặt đất góc $65^\circ$. Chân thang cách tường bao xa?
$d=4\cos65^\circ\approx1{,}69$ m.
? Từ điểm cách chân tháp 50 m, nhìn đỉnh tháp với góc nâng $36^\circ$. Tính chiều cao tháp (mắt cao 1,5 m).
$h=50\tan36^\circ+1{,}5\approx36{,}3+1{,}5=37{,}8$ m.
# Liên quan
LG17, TT09, HH26

@@ Góc lượng giác và giá trị lượng giác
@LG01 | Đổi độ sang radian và ngược lại | 11 | CB | radian, do, doi don vi goc, do dai cung, rad | Degrees and radians
# Khái niệm
Cung có độ dài bằng bán kính có số đo **1 radian**. Nửa đường tròn có số đo $180^\circ=\pi$ rad.
# Công thức
Độ → radian :: \alpha\ (\text{rad})=\frac{\pi\cdot a^\circ}{180}
Radian → độ :: a^\circ=\frac{180\cdot\alpha}{\pi}
Độ dài cung :: l=R\alpha\quad(\alpha\ \text{tính bằng rad})
1 radian :: 1\ \text{rad}\approx57^\circ17'45''
# Bảng
| Độ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ | $120^\circ$ | $135^\circ$ | $150^\circ$ | $180^\circ$ | $270^\circ$ | $360^\circ$ |
| Radian | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ | $\frac{2\pi}3$ | $\frac{3\pi}4$ | $\frac{5\pi}6$ | $\pi$ | $\frac{3\pi}2$ | $2\pi$ |
# Ví dụ
? Đổi $72^\circ$ sang radian và $\dfrac{5\pi}{12}$ sang độ.
$72^\circ=\dfrac{72\pi}{180}=\dfrac{2\pi}5$; $\dfrac{5\pi}{12}=\dfrac{5\cdot180^\circ}{12}=75^\circ$.
? Tính độ dài cung $60^\circ$ trên đường tròn bán kính 9 cm.
$l=9\cdot\dfrac\pi3=3\pi\approx9{,}42$ cm.
# Công cụ
doidv
# Liên quan
LG02, DT17

@LG02 | Vòng tròn lượng giác – Giá trị lượng giác của góc | 10,11 | CB | duong tron luong giac, goc luong giac, sin cos tan cot, truc sin, truc cos | Unit circle
# Khái niệm
**Đường tròn lượng giác**: tâm $O$, bán kính 1, chiều dương ngược chiều kim đồng hồ, gốc $A(1;0)$.
Với góc lượng giác $\alpha$, điểm $M$ trên đường tròn sao cho $(OA,OM)=\alpha$:
- $\cos\alpha$ = **hoành độ** của $M$; $\sin\alpha$ = **tung độ** của $M$.
- $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ ($\cos\alpha\ne0$), $\cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}$ ($\sin\alpha\ne0$).
Lớp 10 xét góc $0^\circ\le\alpha\le180^\circ$ trên **nửa** đường tròn đơn vị.
# Công thức
Giới hạn giá trị :: -1\le\sin\alpha\le1,\quad-1\le\cos\alpha\le1
Tuần hoàn :: \sin(\alpha+k2\pi)=\sin\alpha,\quad\cos(\alpha+k2\pi)=\cos\alpha,\quad\tan(\alpha+k\pi)=\tan\alpha
Số đo góc lượng giác :: (Ou,Ov)=\alpha+k360^\circ\quad(k\in\Z)
# Hình
vongtronlg: 35
# Công cụ
vtlg
# Ví dụ
? Tính $\sin\dfrac{13\pi}{6}$ và $\cos\dfrac{7\pi}{3}$.
$\sin\dfrac{13\pi}6=\sin\left(\dfrac\pi6+2\pi\right)=\dfrac12$; $\cos\dfrac{7\pi}3=\cos\dfrac\pi3=\dfrac12$.
# Liên quan
LG01, LG03, LG04

@LG03 | Bảng giá trị lượng giác các góc đặc biệt | 9-11 | CB | gia tri luong giac dac biet, goc 30 45 60, bang gia tri | Special angle values
# Bảng
gen: giatrilg
# Ghi nhớ
- $\sin0^\circ,\sin30^\circ,\sin45^\circ,\sin60^\circ,\sin90^\circ$ lần lượt là $\dfrac{\sqrt0}2,\dfrac{\sqrt1}2,\dfrac{\sqrt2}2,\dfrac{\sqrt3}2,\dfrac{\sqrt4}2$.
- Giá trị $\cos$ đọc theo thứ tự ngược lại.
- $\tan30^\circ=\dfrac1{\sqrt3}$, $\tan45^\circ=1$, $\tan60^\circ=\sqrt3$.
# Ví dụ
? Tính $A=\sin30^\circ+\cos60^\circ-\tan45^\circ$.
$A=\dfrac12+\dfrac12-1=0$.
? Tính $\sin120^\circ$ và $\cos135^\circ$.
$\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}2$; $\cos135^\circ=-\cos45^\circ=-\dfrac{\sqrt2}2$.
# Công cụ
vtlg
# Liên quan
LG02, LG06, BT10

@LG04 | Dấu của các giá trị lượng giác | 11 | CB | dau sin cos tan, goc phan tu, nhat ca nhi sin tam tan tu cos | Signs of trig functions
# Bảng
| Góc phần tư | I | II | III | IV |
| $\sin\alpha$ | + | + | − | − |
| $\cos\alpha$ | + | − | − | + |
| $\tan\alpha,\ \cot\alpha$ | + | − | + | − |
# Hình
daulg
# Ghi nhớ
**"Nhất cả, nhị sin, tam tan, tứ cos"**: góc phần tư I tất cả dương; II chỉ sin dương; III chỉ tan (cot) dương; IV chỉ cos dương.
# Ví dụ
? Cho $\dfrac\pi2<\alpha<\pi$, $\sin\alpha=\dfrac35$. Tính $\cos\alpha$, $\tan\alpha$.
$\cos^2\alpha=1-\dfrac9{25}=\dfrac{16}{25}$; góc phần tư II nên $\cos\alpha=-\dfrac45$, $\tan\alpha=-\dfrac34$.
# Lỗi sai
- Quên chọn dấu khi khai căn từ $\sin^2+\cos^2=1$.
# Liên quan
LG02, LG05

@LG05 | Hệ thức lượng giác cơ bản | 9-11 | CB | sin^2+cos^2=1, 1+tan^2, 1+cot^2, tan cot, he thuc co ban | Pythagorean identities
# Công thức
Cơ bản :: \sin^2\alpha+\cos^2\alpha=1
Tan, cot :: \tan\alpha=\frac{\sin\alpha}{\cos\alpha},\quad\cot\alpha=\frac{\cos\alpha}{\sin\alpha},\quad\tan\alpha\cdot\cot\alpha=1
Theo tan :: 1+\tan^2\alpha=\frac1{\cos^2\alpha}
Theo cot :: 1+\cot^2\alpha=\frac1{\sin^2\alpha}
# Bản chất
$M(\cos\alpha;\sin\alpha)$ nằm trên đường tròn bán kính 1 nên theo Pythagore $\cos^2\alpha+\sin^2\alpha=OM^2=1$. Chia hai vế cho $\cos^2\alpha$ (hoặc $\sin^2\alpha$) được hai hệ thức còn lại.
# Ví dụ
? Cho $\tan\alpha=2$. Tính $\cos^2\alpha$ và $A=\dfrac{\sin\alpha+\cos\alpha}{\sin\alpha-\cos\alpha}$.
$\cos^2\alpha=\dfrac1{1+4}=\dfrac15$. Chia tử và mẫu của $A$ cho $\cos\alpha$: $A=\dfrac{\tan\alpha+1}{\tan\alpha-1}=3$.
? Chứng minh $\sin^4x-\cos^4x=2\sin^2x-1$.
$=(\sin^2x-\cos^2x)(\sin^2x+\cos^2x)=\sin^2x-(1-\sin^2x)=2\sin^2x-1$.
# Liên quan
LG04, LG17

@LG06 | Giá trị lượng giác của các góc có liên quan đặc biệt | 10,11 | CB | cung lien ket, goc doi, goc bu, goc phu, hon kem pi, cos doi sin bu phu cheo | Related angles
# Công thức
Góc đối :: \cos(-\alpha)=\cos\alpha,\ \sin(-\alpha)=-\sin\alpha,\ \tan(-\alpha)=-\tan\alpha
Góc bù :: \sin(\pi-\alpha)=\sin\alpha,\ \cos(\pi-\alpha)=-\cos\alpha,\ \tan(\pi-\alpha)=-\tan\alpha
Góc phụ :: \sin\left(\frac\pi2-\alpha\right)=\cos\alpha,\ \cos\left(\frac\pi2-\alpha\right)=\sin\alpha,\ \tan\left(\frac\pi2-\alpha\right)=\cot\alpha
Hơn kém π :: \sin(\pi+\alpha)=-\sin\alpha,\ \cos(\pi+\alpha)=-\cos\alpha,\ \tan(\pi+\alpha)=\tan\alpha
Hơn kém π/2 :: \sin\left(\frac\pi2+\alpha\right)=\cos\alpha,\ \cos\left(\frac\pi2+\alpha\right)=-\sin\alpha
# Ghi nhớ
**"Cos đối, sin bù, phụ chéo, hơn kém π tan cot"**: góc đối thì cos bằng nhau; góc bù thì sin bằng nhau; góc phụ thì sin góc này bằng cos góc kia; hơn kém $\pi$ thì tan, cot bằng nhau.
# Ví dụ
? Rút gọn $A=\sin(\pi-x)+\cos\left(\dfrac\pi2-x\right)+\sin(\pi+x)$.
$A=\sin x+\sin x-\sin x=\sin x$.
? Tính $\cos150^\circ$, $\sin\dfrac{7\pi}6$.
$\cos150^\circ=-\cos30^\circ=-\dfrac{\sqrt3}2$; $\sin\dfrac{7\pi}6=-\sin\dfrac\pi6=-\dfrac12$.
# Liên quan
LG03, LG07

@@ Công thức biến đổi
@LG07 | Công thức cộng | 11 | CB | cong thuc cong, sin(a+b), cos(a+b), tan(a+b), sin cos sin cos, cos cos sin sin | Addition formulas
# Công thức
Cos tổng – hiệu :: \cos(a\pm b)=\cos a\cos b\mp\sin a\sin b
Sin tổng – hiệu :: \sin(a\pm b)=\sin a\cos b\pm\cos a\sin b
Tan tổng – hiệu :: \tan(a\pm b)=\frac{\tan a\pm\tan b}{1\mp\tan a\tan b}
# Ghi nhớ
**"Sin thì sin cos cos sin, cos thì cos cos sin sin dấu trừ (đổi dấu)."**
# Ví dụ
? Tính $\cos15^\circ$.
$\cos(45^\circ-30^\circ)=\dfrac{\sqrt2}2\cdot\dfrac{\sqrt3}2+\dfrac{\sqrt2}2\cdot\dfrac12=\dfrac{\sqrt6+\sqrt2}4$.
? Tính $\tan75^\circ$.
$\tan(45^\circ+30^\circ)=\dfrac{1+\frac{\sqrt3}3}{1-\frac{\sqrt3}3}=2+\sqrt3$.
# Lỗi sai
- $\sin(a+b)=\sin a+\sin b$ (sai).
- Nhầm dấu ở công thức cos: $\cos(a+b)$ có dấu **trừ**.
# Liên quan
LG08, LG10, BT09

@LG08 | Công thức nhân đôi, nhân ba | 11 | CB | nhan doi, sin2a, cos2a, tan2a, nhan ba, sin3a, cos3a | Double and triple angle
# Công thức
Sin nhân đôi :: \sin2a=2\sin a\cos a
Cos nhân đôi :: \cos2a=\cos^2a-\sin^2a=2\cos^2a-1=1-2\sin^2a
Tan nhân đôi :: \tan2a=\frac{2\tan a}{1-\tan^2a}
Nhân ba (mở rộng) :: \sin3a=3\sin a-4\sin^3a,\qquad\cos3a=4\cos^3a-3\cos a
# Ví dụ
? Cho $\sin a=\dfrac35$, $0<a<\dfrac\pi2$. Tính $\sin2a$, $\cos2a$.
$\cos a=\dfrac45$. $\sin2a=2\cdot\dfrac35\cdot\dfrac45=\dfrac{24}{25}$; $\cos2a=1-2\cdot\dfrac9{25}=\dfrac7{25}$.
? Tính $A=\sin15^\circ\cos15^\circ$.
$A=\dfrac12\sin30^\circ=\dfrac14$.
# Lỗi sai
- $\sin2a=2\sin a$ (sai).
# Liên quan
LG07, LG09

@LG09 | Công thức hạ bậc | 11 | CB | ha bac, sin^2, cos^2, tan^2 | Power-reduction formulas
# Công thức
Hạ bậc cos² :: \cos^2a=\frac{1+\cos2a}2
Hạ bậc sin² :: \sin^2a=\frac{1-\cos2a}2
Hạ bậc tan² :: \tan^2a=\frac{1-\cos2a}{1+\cos2a}
# Bản chất
Rút từ công thức nhân đôi $\cos2a=2\cos^2a-1=1-2\sin^2a$.
# Ví dụ
? Tính $\cos^2\dfrac\pi8$.
$=\dfrac{1+\cos\frac\pi4}2=\dfrac{2+\sqrt2}4$.
? Giải $\sin^2x=\dfrac14$.
$\dfrac{1-\cos2x}2=\dfrac14\iff\cos2x=\dfrac12\iff x=\pm\dfrac\pi6+k\pi$.
# Liên quan
LG08, GT19

@LG10 | Công thức biến đổi tích thành tổng | 11 | CB | tich thanh tong, cos a cos b, sin a sin b, sin a cos b | Product-to-sum
# Công thức
cos·cos :: \cos a\cos b=\frac12\left[\cos(a-b)+\cos(a+b)\right]
sin·sin :: \sin a\sin b=\frac12\left[\cos(a-b)-\cos(a+b)\right]
sin·cos :: \sin a\cos b=\frac12\left[\sin(a-b)+\sin(a+b)\right]
# Ví dụ
? Tính $\cos75^\circ\cos15^\circ$.
$=\dfrac12(\cos60^\circ+\cos90^\circ)=\dfrac14$.
# Liên quan
LG07, LG11

@LG11 | Công thức biến đổi tổng thành tích | 11 | CB | tong thanh tich, cos a + cos b, sin a + sin b, cos cong cos bang hai cos cos | Sum-to-product
# Công thức
cos + cos :: \cos a+\cos b=2\cos\frac{a+b}2\cos\frac{a-b}2
cos − cos :: \cos a-\cos b=-2\sin\frac{a+b}2\sin\frac{a-b}2
sin + sin :: \sin a+\sin b=2\sin\frac{a+b}2\cos\frac{a-b}2
sin − sin :: \sin a-\sin b=2\cos\frac{a+b}2\sin\frac{a-b}2
# Ghi nhớ
**"Cos cộng cos bằng hai cos cos; cos trừ cos bằng trừ hai sin sin; sin cộng sin bằng hai sin cos; sin trừ sin bằng hai cos sin."**
# Ví dụ
? Giải $\sin x+\sin3x=0$.
$2\sin2x\cos x=0\iff\sin2x=0\iff x=\dfrac{k\pi}2$ (đã bao gồm nghiệm của $\cos x=0$).
# Liên quan
LG10, LG13

@@ Hàm số và phương trình lượng giác
@LG12 | Hàm số lượng giác và đồ thị | 11 | CB | ham so luong giac, do thi sin cos tan cot, chu ki, tap gia tri | Trigonometric functions and graphs
# Bảng
| Hàm số | Tập xác định | Tập giá trị | Chu kì | Tính chẵn lẻ |
| $y=\sin x$ | $\R$ | $[-1;1]$ | $2\pi$ | lẻ |
| $y=\cos x$ | $\R$ | $[-1;1]$ | $2\pi$ | chẵn |
| $y=\tan x$ | $x\ne\frac\pi2+k\pi$ | $\R$ | $\pi$ | lẻ |
| $y=\cot x$ | $x\ne k\pi$ | $\R$ | $\pi$ | lẻ |
# Hình
sincos
tancot
# Tính chất
- $y=\sin x$ đồng biến trên $\left(-\dfrac\pi2+k2\pi;\dfrac\pi2+k2\pi\right)$.
- $y=\cos x$ đồng biến trên $(-\pi+k2\pi;k2\pi)$, nghịch biến trên $(k2\pi;\pi+k2\pi)$.
- $y=\tan x$ đồng biến trên mỗi khoảng xác định; đồ thị có tiệm cận đứng $x=\dfrac\pi2+k\pi$.
# Ví dụ
? Tìm GTLN, GTNN của $y=3\sin x-1$.
$-1\le\sin x\le1\Rightarrow-4\le y\le2$. Max $2$ khi $x=\dfrac\pi2+k2\pi$; min $-4$ khi $x=-\dfrac\pi2+k2\pi$.
# Công cụ
dothi
# Liên quan
GT06, LG13

@LG13 | Phương trình lượng giác cơ bản | 11 | CB | phuong trinh luong giac co ban, sin x = m, cos x = m, tan x = m, cot x = m, nghiem | Basic trigonometric equations
# Công thức
sin x = sin α :: \sin x=\sin\alpha\iff\left[\begin{array}{l}x=\alpha+k2\pi\\x=\pi-\alpha+k2\pi\end{array}\right.
cos x = cos α :: \cos x=\cos\alpha\iff x=\pm\alpha+k2\pi
tan x = tan α :: \tan x=\tan\alpha\iff x=\alpha+k\pi
cot x = cot α :: \cot x=\cot\alpha\iff x=\alpha+k\pi
Trường hợp đặc biệt :: \sin x=0\iff x=k\pi;\quad\cos x=0\iff x=\frac\pi2+k\pi;\quad\sin x=1\iff x=\frac\pi2+k2\pi
> $\sin x=m$, $\cos x=m$ có nghiệm khi và chỉ khi $-1\le m\le1$. Với giá trị không đặc biệt dùng $\arcsin m$, $\arccos m$.
# Ví dụ
? Giải $\sin x=\dfrac12$.
$x=\dfrac\pi6+k2\pi$ hoặc $x=\dfrac{5\pi}6+k2\pi$ $(k\in\Z)$.
? Giải $\cos\left(2x-\dfrac\pi3\right)=-\dfrac{\sqrt2}2$.
$2x-\dfrac\pi3=\pm\dfrac{3\pi}4+k2\pi\iff x=\dfrac{13\pi}{24}+k\pi$ hoặc $x=-\dfrac{5\pi}{24}+k\pi$.
? Giải $\tan(x+30^\circ)=\sqrt3$.
$x+30^\circ=60^\circ+k180^\circ\iff x=30^\circ+k180^\circ$.
# Lỗi sai
- Quên họ nghiệm $\pi-\alpha$ của phương trình sin.
- Chia $k2\pi$ cho 2 mà quên: $2x=\alpha+k2\pi\Rightarrow x=\dfrac\alpha2+k\pi$.
- Trộn đơn vị độ và radian trong cùng một công thức nghiệm.
# Công cụ
vtlg
# Liên quan
LG12, LG14

@LG14 | Phương trình lượng giác thường gặp | 11 | NC | phuong trinh bac hai doi voi ham luong giac, a sin x + b cos x = c, phuong trinh dang cap, dat an phu | Trigonometric equations
# Khái niệm
Chương trình 2018 chỉ yêu cầu phương trình cơ bản; các dạng dưới đây là **mở rộng**, thường gặp trong đề học sinh giỏi, thi đánh giá năng lực.
# Phương pháp
1. **Bậc hai theo một hàm số lượng giác:** đặt $t=\sin x$ (điều kiện $|t|\le1$)…
2. **Phương trình $a\sin x+b\cos x=c$:** chia hai vế cho $\sqrt{a^2+b^2}$, đưa về $\sin(x+\varphi)=\dfrac{c}{\sqrt{a^2+b^2}}$. Có nghiệm ⇔ $a^2+b^2\ge c^2$.
3. **Đẳng cấp bậc hai** $a\sin^2x+b\sin x\cos x+c\cos^2x=d$: xét $\cos x=0$, rồi chia cho $\cos^2x$ để được phương trình theo $\tan x$.
4. **Biến đổi tổng thành tích** đưa về phương trình tích.
# Công thức
Biến đổi :: a\sin x+b\cos x=\sqrt{a^2+b^2}\sin(x+\varphi),\ \ \cos\varphi=\frac a{\sqrt{a^2+b^2}},\ \sin\varphi=\frac b{\sqrt{a^2+b^2}}
# Ví dụ
? Giải $2\sin^2x-3\sin x+1=0$.
$t=\sin x$: $2t^2-3t+1=0\Rightarrow t=1$ hoặc $t=\dfrac12$.
$x=\dfrac\pi2+k2\pi$; $x=\dfrac\pi6+k2\pi$; $x=\dfrac{5\pi}6+k2\pi$.
? Giải $\sqrt3\sin x+\cos x=\sqrt2$.
Chia 2: $\sin\left(x+\dfrac\pi6\right)=\dfrac{\sqrt2}2\iff x=\dfrac\pi{12}+k2\pi$ hoặc $x=\dfrac{7\pi}{12}+k2\pi$.
# Liên quan
LG13, LG07, LG11

@@ Hệ thức lượng trong tam giác (lớp 10)
@LG15 | Định lý côsin – Định lý sin | 10 | CB | dinh ly cosin, dinh ly sin, giai tam giac, ban kinh duong tron ngoai tiep, a/sinA=2R | Law of cosines, law of sines
# Phát biểu
Trong tam giác $ABC$ với $BC=a,\ CA=b,\ AB=c$, $R$ là bán kính đường tròn ngoại tiếp:
# Công thức
Định lý côsin :: a^2=b^2+c^2-2bc\cos A
Hệ quả :: \cos A=\frac{b^2+c^2-a^2}{2bc}
Định lý sin :: \frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R
# Tính chất
- Định lý côsin là **mở rộng** của định lý Pythagore ($A=90^\circ\Rightarrow\cos A=0$).
- $\cos A<0\iff a^2>b^2+c^2\iff$ góc $A$ tù.
# Hình
tamgiac
ngoaitiep
# Ví dụ
? Tam giác có $b=5,\ c=8,\ \hat A=60^\circ$. Tính $a$.
$a^2=25+64-2\cdot5\cdot8\cdot\dfrac12=49\Rightarrow a=7$.
? Tam giác có $a=6,\ \hat A=30^\circ$. Tính $R$.
$2R=\dfrac{6}{\sin30^\circ}=12\Rightarrow R=6$.
? Hai tàu rời cảng cùng lúc theo hai hướng hợp nhau $60^\circ$, vận tốc 30 km/h và 40 km/h. Sau 2 giờ hai tàu cách nhau bao xa?
Quãng đường 60 km và 80 km: $d^2=60^2+80^2-2\cdot60\cdot80\cdot\cos60^\circ=5200\Rightarrow d\approx72{,}1$ km.
# Công cụ
tamgiac
# Lỗi sai
- Định lý côsin quên hệ số 2 hoặc dùng sai góc (góc phải **xen giữa** hai cạnh $b,c$).
- Định lý sin: biết hai cạnh và góc không xen giữa có thể có **hai** tam giác thỏa mãn.
# Liên quan
LG16, HH18, HH28

@LG16 | Hệ thức lượng trong tam giác – Diện tích, trung tuyến | 10 | CB | cong thuc dien tich tam giac, 1/2 ab sinC, heron, abc/4R, pr, do dai trung tuyen, giai tam giac | Triangle area formulas
# Công thức
Theo đường cao :: S=\frac12a\cdot h_a
Hai cạnh và góc xen giữa :: S=\frac12bc\sin A=\frac12ca\sin B=\frac12ab\sin C
Heron :: S=\sqrt{p(p-a)(p-b)(p-c)},\quad p=\frac{a+b+c}2
Bán kính ngoại tiếp :: S=\frac{abc}{4R}
Bán kính nội tiếp :: S=pr
Độ dài trung tuyến :: m_a^2=\frac{2b^2+2c^2-a^2}4
# Hình
dientichtg
heron
# Ví dụ
? Tam giác có ba cạnh 13, 14, 15. Tính $S,\ R,\ r$.
$p=21$; $S=\sqrt{21\cdot8\cdot7\cdot6}=84$; $R=\dfrac{13\cdot14\cdot15}{4\cdot84}=\dfrac{65}8$; $r=\dfrac{84}{21}=4$.
? Tính diện tích tam giác có $b=6,\ c=8,\ \hat A=150^\circ$.
$S=\dfrac12\cdot6\cdot8\cdot\sin150^\circ=12$.
# Công cụ
tamgiac
# Liên quan
LG15, HH27, HH28
`);
