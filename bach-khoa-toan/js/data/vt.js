/* Chuyên đề VECTƠ & TỌA ĐỘ PHẲNG — VT01–VT25 */
BK.nap('vt', String.raw`
@@ Vectơ
@VT01 | Khái niệm vectơ | 10 | CB | vecto, diem dau diem cuoi, do dai vecto, vecto khong | Vector
# Khái niệm
**Vectơ** là một đoạn thẳng **có hướng**: chỉ rõ điểm đầu và điểm cuối. Vectơ có điểm đầu $A$, điểm cuối $B$ kí hiệu $\overrightarrow{AB}$; còn kí hiệu $\vec a,\ \vec u$.
**Độ dài** vectơ $|\overrightarrow{AB}|=AB$. **Vectơ – không** $\vec0$ có điểm đầu trùng điểm cuối ($\overrightarrow{AA}$), độ dài 0, cùng phương cùng hướng với mọi vectơ.
**Giá** của vectơ là đường thẳng đi qua điểm đầu và điểm cuối.
# Hình
vecto
# Ví dụ
? Có bao nhiêu vectơ khác $\vec0$ có điểm đầu, điểm cuối là các đỉnh của tam giác $ABC$?
Mỗi cặp hai đỉnh cho 2 vectơ: $3\cdot2=6$ vectơ.
# Lỗi sai
- Viết $\overrightarrow{AB}=\overrightarrow{BA}$ (hai vectơ ngược hướng).
- Nhầm vectơ với độ dài của nó.
# Liên quan
VT02, VT03

@VT02 | Hai vectơ cùng phương, cùng hướng | 10 | CB | cung phuong, cung huong, nguoc huong, gia song song | Collinear vectors
# Khái niệm
Hai vectơ **cùng phương** nếu giá của chúng song song hoặc trùng nhau. Hai vectơ cùng phương thì hoặc **cùng hướng**, hoặc **ngược hướng**.
# Tính chất
Ba điểm phân biệt $A, B, C$ thẳng hàng ⇔ $\overrightarrow{AB}$ và $\overrightarrow{AC}$ cùng phương.
# Hình
cungphuong
# Liên quan
VT03, VT07, VT13

@VT03 | Hai vectơ bằng nhau | 10 | CB | hai vecto bang nhau, cung huong cung do dai, hinh binh hanh | Equal vectors
# Khái niệm
$\vec a=\vec b$ khi chúng **cùng hướng và cùng độ dài**. Hai vectơ **đối nhau** khi ngược hướng, cùng độ dài.
# Tính chất
- $ABCD$ là hình bình hành ⇔ $\overrightarrow{AB}=\overrightarrow{DC}$.
- $M$ là trung điểm $AB$ ⇔ $\overrightarrow{AM}=\overrightarrow{MB}$.
# Ví dụ
? Lục giác đều $ABCDEF$ tâm $O$. Tìm các vectơ bằng $\overrightarrow{AB}$ có điểm đầu, điểm cuối là các điểm đã cho.
$\overrightarrow{OC},\ \overrightarrow{FO},\ \overrightarrow{ED}$.
# Liên quan
VT01, HH33

@VT04 | Tổng và hiệu hai vectơ | 10 | CB | tong hai vecto, hieu hai vecto, vecto doi, trung diem, trong tam | Vector addition and subtraction
# Khái niệm
**Tổng** $\vec a+\vec b$: lấy $A$ tùy ý, vẽ $\overrightarrow{AB}=\vec a$, $\overrightarrow{BC}=\vec b$ thì $\vec a+\vec b=\overrightarrow{AC}$.
**Hiệu** $\vec a-\vec b=\vec a+(-\vec b)$.
# Công thức
Trung điểm I của AB :: \overrightarrow{IA}+\overrightarrow{IB}=\vec0
Trọng tâm G của △ABC :: \overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0
Tính chất :: \vec a+\vec b=\vec b+\vec a,\quad(\vec a+\vec b)+\vec c=\vec a+(\vec b+\vec c),\quad\vec a+\vec0=\vec a
# Hình
quytac3diem
# Ví dụ
? Chứng minh với bốn điểm bất kì: $\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{CB}$.
$\overrightarrow{AB}+\overrightarrow{CD}=\overrightarrow{AD}+\overrightarrow{DB}+\overrightarrow{CB}+\overrightarrow{BD}=\overrightarrow{AD}+\overrightarrow{CB}$.
# Liên quan
VT05, VT06

@VT05 | Quy tắc ba điểm | 10 | CB | quy tac ba diem, quy tac tru, chen diem | Triangle rule
# Công thức
Quy tắc cộng :: \overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}
Quy tắc trừ :: \overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}
# Ghi nhớ
- Cộng: "điểm cuối vectơ trước trùng điểm đầu vectơ sau" — **nối đuôi**.
- Trừ: hai vectơ **chung gốc** $O$: $\overrightarrow{OB}-\overrightarrow{OA}=\overrightarrow{AB}$ (cuối trừ đầu).
# Hình
quytac3diem
# Ví dụ
? Rút gọn $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CD}+\overrightarrow{DA}$.
$=\overrightarrow{AA}=\vec0$.
# Liên quan
VT04, VT06

@VT06 | Quy tắc hình bình hành | 10 | CB | quy tac hinh binh hanh, tong hai vecto chung goc, hop luc | Parallelogram rule
# Công thức
ABCD là hình bình hành :: \overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}
# Hình
quytachbh
# Ứng dụng
**Vật lí:** hợp lực của hai lực đồng quy là đường chéo hình bình hành dựng trên hai lực đó.
# Ví dụ
? Hai lực $\vec F_1,\ \vec F_2$ cùng độ lớn 100 N, hợp với nhau góc $60^\circ$. Tính độ lớn hợp lực.
Hình bình hành là hình thoi; hợp lực là đường chéo: $F=2\cdot100\cos30^\circ=100\sqrt3\approx173$ N.
# Liên quan
VT04, HH33

@VT07 | Tích của vectơ với một số | 10 | CB | tich vecto voi mot so, k.a, cung phuong, phan phoi | Scalar multiplication
# Khái niệm
Tích $k\vec a$ ($k\ne0,\ \vec a\ne\vec0$) là vectơ **cùng hướng** với $\vec a$ nếu $k>0$, **ngược hướng** nếu $k<0$, có độ dài $|k|\cdot|\vec a|$.
# Công thức
Tính chất :: k(\vec a+\vec b)=k\vec a+k\vec b,\quad(h+k)\vec a=h\vec a+k\vec a,\quad h(k\vec a)=(hk)\vec a
Điều kiện cùng phương :: \vec a\ \text{và}\ \vec b\ne\vec0\ \text{cùng phương}\iff\exists k:\ \vec a=k\vec b
Trung điểm, với mọi M :: \overrightarrow{MA}+\overrightarrow{MB}=2\overrightarrow{MI}
Trọng tâm, với mọi M :: \overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}
# Hình
tichso
# Ví dụ
? $M$ là trung điểm $BC$ của $\triangle ABC$, $G$ là trọng tâm. Biểu diễn $\overrightarrow{AG}$ theo $\overrightarrow{AB},\overrightarrow{AC}$.
$\overrightarrow{AG}=\dfrac23\overrightarrow{AM}=\dfrac23\cdot\dfrac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)=\dfrac13\overrightarrow{AB}+\dfrac13\overrightarrow{AC}$.
# Liên quan
VT08, VT13

@VT08 | Phân tích một vectơ theo hai vectơ không cùng phương | 10 | VD | phan tich vecto, bieu dien vecto, hai vecto khong cung phuong | Vector decomposition
# Định lý
Cho $\vec a,\ \vec b$ không cùng phương. Mọi vectơ $\vec x$ đều phân tích được **duy nhất** dưới dạng $\vec x=h\vec a+k\vec b$.
# Phương pháp
Dùng quy tắc ba điểm (chèn điểm), quy tắc hình bình hành, tính chất trung điểm, trọng tâm và tỉ số độ dài trên cùng đường thẳng.
# Ví dụ
? $\triangle ABC$, $D$ thuộc $BC$ với $BD=2DC$. Phân tích $\overrightarrow{AD}$ theo $\overrightarrow{AB},\overrightarrow{AC}$.
$\overrightarrow{AD}=\overrightarrow{AB}+\dfrac23\overrightarrow{BC}=\overrightarrow{AB}+\dfrac23\left(\overrightarrow{AC}-\overrightarrow{AB}\right)=\dfrac13\overrightarrow{AB}+\dfrac23\overrightarrow{AC}$.
# Liên quan
VT07

@VT09 | Tích vô hướng của hai vectơ | 10 | CB | tich vo huong, a.b, |a||b|cos, binh phuong vo huong, cong, luc | Dot product
# Công thức
Định nghĩa :: \vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos(\vec a,\vec b)
Bình phương vô hướng :: \vec a^2=|\vec a|^2
Biểu thức tọa độ :: \vec a=(x;y),\ \vec b=(x';y')\Rightarrow\vec a\cdot\vec b=xx'+yy'
Vuông góc :: \vec a\perp\vec b\iff\vec a\cdot\vec b=0
Tính chất :: \vec a\cdot\vec b=\vec b\cdot\vec a,\quad\vec a(\vec b+\vec c)=\vec a\cdot\vec b+\vec a\cdot\vec c
# Ứng dụng
**Vật lí:** công của lực $A=\vec F\cdot\vec s=F\cdot s\cdot\cos\alpha$.
# Hình
gocvecto
# Ví dụ
? Tam giác đều $ABC$ cạnh $a$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$ và $\overrightarrow{AB}\cdot\overrightarrow{BC}$.
$\overrightarrow{AB}\cdot\overrightarrow{AC}=a^2\cos60^\circ=\dfrac{a^2}2$. $\overrightarrow{AB}\cdot\overrightarrow{BC}=a^2\cos120^\circ=-\dfrac{a^2}2$ (góc giữa hai vectơ là $120^\circ$, không phải $60^\circ$).
# Lỗi sai
- Lấy góc giữa hai vectơ **không chung gốc** bằng góc của tam giác — phải đưa về chung gốc.
- $(\vec a\cdot\vec b)^2=\vec a^2\cdot\vec b^2$ (sai).
# Liên quan
VT10, VT14, OX03

@VT10 | Góc giữa hai vectơ | 10 | CB | goc giua hai vecto, cos goc, chung goc | Angle between vectors
# Khái niệm
Từ một điểm $O$ vẽ $\overrightarrow{OA}=\vec a$, $\overrightarrow{OB}=\vec b$. Góc $\widehat{AOB}$ (từ $0^\circ$ đến $180^\circ$) là góc giữa hai vectơ, kí hiệu $(\vec a,\vec b)$.
# Công thức
Côsin góc :: \cos(\vec a,\vec b)=\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}=\frac{xx'+yy'}{\sqrt{x^2+y^2}\cdot\sqrt{x'^2+y'^2}}
# Hình
gocvecto
# Ví dụ
? Tính góc giữa $\vec a=(1;2)$ và $\vec b=(-3;1)$.
$\cos=\dfrac{-3+2}{\sqrt5\cdot\sqrt{10}}=-\dfrac{1}{5\sqrt2}\approx-0{,}141$ ⇒ góc $\approx98{,}1^\circ$.
# Liên quan
VT09, VT18

@@ Tọa độ vectơ
@VT11 | Tọa độ của vectơ và của điểm | 10 | CB | toa do vecto, toa do diem, he truc Oxy, vecto don vi i j, do dai vecto | Coordinates
# Khái niệm
Trong hệ $Oxy$ với vectơ đơn vị $\vec i,\ \vec j$: $\vec u=x\vec i+y\vec j\iff\vec u=(x;y)$. Tọa độ của điểm $M$ là tọa độ của $\overrightarrow{OM}$.
# Công thức
Vectơ AB :: \overrightarrow{AB}=(x_B-x_A;\ y_B-y_A)
Độ dài :: |\vec u|=\sqrt{x^2+y^2},\qquad AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}
Phép toán :: \vec u\pm\vec v=(x\pm x';\ y\pm y'),\qquad k\vec u=(kx;\ ky)
Bằng nhau :: \vec u=\vec v\iff x=x',\ y=y'
# Hình
toadovecto
# Ví dụ
? $A(1;2),\ B(4;6)$. Tính $\overrightarrow{AB}$ và $AB$.
$\overrightarrow{AB}=(3;4)$, $AB=5$.
? Tìm $D$ để $ABCD$ là hình bình hành với $A(1;2),\ B(4;6),\ C(7;3)$.
$\overrightarrow{AD}=\overrightarrow{BC}=(3;-3)\Rightarrow D(4;-1)$.
# Công cụ
oxy
# Liên quan
VT12, VT13, BT20

@VT12 | Tọa độ trung điểm, trọng tâm | 10 | CB | toa do trung diem, toa do trong tam, chia doan thang | Midpoint and centroid coordinates
# Công thức
Trung điểm :: I\left(\frac{x_A+x_B}2;\ \frac{y_A+y_B}2\right)
Trọng tâm :: G\left(\frac{x_A+x_B+x_C}3;\ \frac{y_A+y_B+y_C}3\right)
Điểm chia MA = k·MB (mở rộng) :: \overrightarrow{MA}=k\overrightarrow{MB}\Rightarrow x_M=\frac{x_A-kx_B}{1-k}
# Ví dụ
? $A(2;-1),\ B(4;5),\ C(-3;2)$. Tìm trung điểm $AB$ và trọng tâm $\triangle ABC$.
$I(3;2)$; $G(1;2)$.
# Công cụ
oxy
# Liên quan
VT11, HH23

@VT13 | Điều kiện ba điểm thẳng hàng | 10 | CB | ba diem thang hang, vecto cung phuong toa do, ti le toa do | Collinearity condition
# Công thức
Cùng phương theo tọa độ :: \vec u=(x;y),\ \vec v=(x';y')\ \text{cùng phương}\iff xy'-x'y=0
Thẳng hàng :: A,B,C\ \text{thẳng hàng}\iff\overrightarrow{AB}=k\overrightarrow{AC}
# Ví dụ
? Tìm $m$ để $A(1;1),\ B(3;2),\ C(m;4)$ thẳng hàng.
$\overrightarrow{AB}=(2;1)$, $\overrightarrow{AC}=(m-1;3)$: $2\cdot3-1\cdot(m-1)=0\iff m=7$.
# Liên quan
VT02, CM05

@VT14 | Điều kiện hai vectơ vuông góc | 10 | CB | hai vecto vuong goc, tich vo huong bang 0, xx'+yy'=0, truc tam toa do | Perpendicularity condition
# Công thức
Vuông góc :: \vec u\perp\vec v\iff xx'+yy'=0
# Ví dụ
? Tìm $m$ để $\vec u=(2;m)$ vuông góc với $\vec v=(3;-6)$.
$6-6m=0\iff m=1$.
? $A(1;2),\ B(3;1),\ C(2;4)$. Tìm chân đường cao $H$ kẻ từ $C$ của $\triangle ABC$.
$H\in AB$: $H=(1+2t;2-t)$. $\overrightarrow{CH}\cdot\overrightarrow{AB}=0$: $2(2t-1)-(-t-2)=0\iff t=0$ ⇒ $H(1;2)\equiv A$ (tam giác vuông tại $A$).
# Liên quan
VT09, CM04

@@ Đường thẳng và đường tròn trong Oxy
@VT15 | Phương trình tổng quát của đường thẳng | 10 | CB | phuong trinh tong quat, vecto phap tuyen, ax+by+c=0, doan chan, he so goc | General equation of a line
# Khái niệm
$\vec n=(a;b)\ne\vec0$ là **vectơ pháp tuyến** của $\Delta$ nếu giá của nó vuông góc với $\Delta$.
# Công thức
Qua M(x₀; y₀), VTPT (a; b) :: a(x-x_0)+b(y-y_0)=0
Dạng tổng quát :: ax+by+c=0\quad(a^2+b^2\ne0)
Theo đoạn chắn :: \frac xa+\frac yb=1\ \text{(qua } (a;0),\ (0;b))
Theo hệ số góc :: y=k(x-x_0)+y_0
Liên hệ VTPT – VTCP :: \vec n=(a;b)\Rightarrow\vec u=(-b;a)\ \text{hoặc}\ (b;-a)
# Hình
dtoxy
# Ví dụ
? Viết phương trình đường thẳng qua $A(1;-2)$ có VTPT $\vec n=(3;4)$.
$3(x-1)+4(y+2)=0\iff3x+4y+5=0$.
? Viết phương trình đường thẳng qua $A(1;2),\ B(3;-2)$.
$\overrightarrow{AB}=(2;-4)$ ⇒ VTPT $(2;1)$: $2(x-1)+(y-2)=0\iff2x+y-4=0$.
# Công cụ
oxy
# Liên quan
VT16, VT17, BT20

@VT16 | Phương trình tham số của đường thẳng | 10 | CB | phuong trinh tham so, vecto chi phuong, x=x0+at | Parametric equation of a line
# Khái niệm
$\vec u\ne\vec0$ là **vectơ chỉ phương** của $\Delta$ nếu giá của nó song song hoặc trùng với $\Delta$.
# Công thức
Qua M(x₀; y₀), VTCP (u₁; u₂) :: \begin{cases}x=x_0+u_1t\\y=y_0+u_2t\end{cases}\quad(t\in\R)
# Ví dụ
? Viết phương trình tham số của đường thẳng qua $A(2;-1)$ và $B(5;3)$.
$\vec u=\overrightarrow{AB}=(3;4)$: $\begin{cases}x=2+3t\\y=-1+4t\end{cases}$.
? Chuyển $\begin{cases}x=1+2t\\y=3-t\end{cases}$ về dạng tổng quát.
VTCP $(2;-1)$ ⇒ VTPT $(1;2)$, qua $(1;3)$: $x+2y-7=0$.
# Liên quan
VT15, OX05

@VT17 | Vị trí tương đối của hai đường thẳng | 10 | CB | vi tri tuong doi hai duong thang, cat nhau, song song, trung nhau, giao diem | Relative position of two lines
# Công thức
Hai đường a₁x + b₁y + c₁ = 0 và a₂x + b₂y + c₂ = 0 :: \text{cắt nhau}\iff a_1b_2-a_2b_1\ne0
Song song (hệ số khác 0) :: \frac{a_1}{a_2}=\frac{b_1}{b_2}\ne\frac{c_1}{c_2}
Trùng nhau :: \frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}
> Số giao điểm bằng số nghiệm của hệ hai phương trình.
# Ví dụ
? Xét vị trí của $d_1:\ x-2y+1=0$ và $d_2:\ -3x+6y-3=0$.
$\dfrac1{-3}=\dfrac{-2}6=\dfrac1{-3}$ ⇒ trùng nhau.
# Liên quan
DS25, VT18

@VT18 | Góc giữa hai đường thẳng | 10 | CB | goc giua hai duong thang, cos phi, vecto phap tuyen | Angle between two lines
# Công thức
Theo VTPT :: \cos\varphi=\frac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\cdot\sqrt{a_2^2+b_2^2}}
Vuông góc :: \Delta_1\perp\Delta_2\iff a_1a_2+b_1b_2=0
> Góc giữa hai đường thẳng nằm trong $[0^\circ;90^\circ]$ nên có dấu trị tuyệt đối.
# Ví dụ
? Tính góc giữa $x-y+1=0$ và $x+2=0$.
$\cos\varphi=\dfrac{|1\cdot1+(-1)\cdot0|}{\sqrt2\cdot1}=\dfrac{\sqrt2}2\Rightarrow\varphi=45^\circ$.
# Liên quan
VT10, VT17

@VT19 | Khoảng cách từ một điểm đến một đường thẳng | 10 | CB | khoang cach tu diem den duong thang, |ax0+by0+c|/sqrt(a^2+b^2) | Point-to-line distance
# Công thức
Khoảng cách :: d(M,\Delta)=\frac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}
Hai đường song song :: d=\frac{|c_1-c_2|}{\sqrt{a^2+b^2}}\ \ (\text{cùng } a,b)
# Hình
kcdiemdt
# Ví dụ
? Tính khoảng cách từ $M(1;2)$ đến $\Delta:\ 3x-4y+15=0$.
$d=\dfrac{|3-8+15|}{5}=2$.
# Công cụ
oxy
# Liên quan
VT15, VT21, OX09

@VT20 | Phương trình đường tròn | 10 | CB | phuong trinh duong tron, tam ban kinh, x^2+y^2-2ax-2by+c=0 | Equation of a circle
# Công thức
Tâm I(a; b), bán kính R :: (x-a)^2+(y-b)^2=R^2
Dạng khai triển :: x^2+y^2-2ax-2by+c=0,\quad R=\sqrt{a^2+b^2-c}\ (a^2+b^2-c>0)
# Hình
dtronoxy
# Ví dụ
? Viết phương trình đường tròn đường kính $AB$ với $A(1;1),\ B(5;3)$.
Tâm $I(3;2)$, $R=\dfrac{AB}2=\sqrt5$: $(x-3)^2+(y-2)^2=5$.
? Tìm tâm, bán kính của $x^2+y^2-4x+6y-3=0$.
$a=2,\ b=-3$, $R=\sqrt{4+9+3}=4$. Tâm $I(2;-3)$.
# Lỗi sai
- Đọc tâm sai dấu: $(x+1)^2$ ứng với $a=-1$.
- Phương trình dạng khai triển có hệ số $x^2,y^2$ khác 1 phải chia trước.
# Liên quan
VT21, DT01

@VT21 | Phương trình tiếp tuyến của đường tròn | 10 | CB | tiep tuyen duong tron oxy, tiep tuyen tai diem, d(I,Δ)=R | Tangent to a circle (coordinates)
# Công thức
Tiếp tuyến tại M(x₀; y₀) thuộc đường tròn tâm I(a; b) :: (a-x_0)(x-x_0)+(b-y_0)(y-y_0)=0
Điều kiện tiếp xúc :: d(I,\Delta)=R
# Ví dụ
? Viết tiếp tuyến của $(x-1)^2+(y-2)^2=25$ tại $M(4;6)$.
VTPT $\overrightarrow{IM}=(3;4)$: $3(x-4)+4(y-6)=0\iff3x+4y-36=0$.
# Liên quan
VT20, DT06

@@ Ba đường conic
@VT22 | Đường elip | 10 | CB | elip, ellipse, tieu diem, truc lon, truc nho, MF1+MF2=2a | Ellipse
# Khái niệm
Elip là tập hợp các điểm $M$ có **tổng khoảng cách** đến hai tiêu điểm $F_1, F_2$ không đổi: $MF_1+MF_2=2a$ ($2a>F_1F_2=2c$).
# Công thức
Phương trình chính tắc :: \frac{x^2}{a^2}+\frac{y^2}{b^2}=1\quad(a>b>0)
Liên hệ :: b^2=a^2-c^2,\quad F_1(-c;0),\ F_2(c;0)
Độ dài trục :: \text{trục lớn } 2a,\quad\text{trục nhỏ } 2b
# Hình
elip
# Ví dụ
? Viết phương trình chính tắc của elip có trục lớn 10, tiêu cự 6.
$a=5,\ c=3,\ b^2=16$: $\dfrac{x^2}{25}+\dfrac{y^2}{16}=1$.
# Ứng dụng
Quỹ đạo các hành tinh quanh Mặt Trời là elip; mặt cắt của nhiều mái vòm, cửa vòm.
# Liên quan
VT23, VT24

@VT23 | Đường hypebol | 10 | CB | hypebol, hyperbola, |MF1-MF2|=2a, tiem can | Hyperbola
# Khái niệm
Hypebol là tập hợp các điểm $M$ có **giá trị tuyệt đối của hiệu khoảng cách** đến hai tiêu điểm không đổi: $|MF_1-MF_2|=2a$ ($0<2a<2c$).
# Công thức
Phương trình chính tắc :: \frac{x^2}{a^2}-\frac{y^2}{b^2}=1\quad(a,b>0)
Liên hệ :: c^2=a^2+b^2
Tiệm cận (mở rộng) :: y=\pm\frac bax
# Hình
hypebol
# Ví dụ
? Hypebol $\dfrac{x^2}{16}-\dfrac{y^2}9=1$ có tiêu điểm ở đâu?
$c^2=16+9=25\Rightarrow F_1(-5;0),\ F_2(5;0)$.
# Liên quan
VT22, VT24

@VT24 | Đường parabol | 10 | CB | parabol conic, tieu diem, duong chuan, y^2=2px | Parabola (conic)
# Khái niệm
Parabol là tập hợp các điểm $M$ **cách đều** một điểm cố định $F$ (tiêu điểm) và một đường thẳng cố định $\Delta$ (đường chuẩn) không đi qua $F$.
# Công thức
Phương trình chính tắc :: y^2=2px\quad(p>0)
Tiêu điểm, đường chuẩn :: F\left(\frac p2;0\right),\quad\Delta:\ x=-\frac p2
# Hình
parabolconic
# Ví dụ
? Tìm tiêu điểm và đường chuẩn của $y^2=8x$.
$2p=8\Rightarrow p=4$: $F(2;0)$, đường chuẩn $x=-2$.
# Ứng dụng
Ăng-ten chảo, đèn pha: tia sáng từ tiêu điểm phản xạ thành chùm song song.
# Liên quan
VT22, GT03

@VT25 | Phép biến hình: tịnh tiến, đối xứng, quay, vị tự | 9,11 | NC | phep tinh tien, phep doi xung, phep quay, phep vi tu, phep doi hinh, dong dang | Geometric transformations
# Khái niệm
Chương trình 2018: **phép quay** học ở lớp 9; các phép biến hình khác nằm trong **chuyên đề học tập lớp 11**.
- **Tịnh tiến** theo $\vec v$: $M\mapsto M'$ với $\overrightarrow{MM'}=\vec v$.
- **Đối xứng trục** $d$: $d$ là trung trực của $MM'$. **Đối xứng tâm** $O$: $O$ là trung điểm $MM'$.
- **Quay** tâm $O$ góc $\alpha$: $OM'=OM$, $(OM,OM')=\alpha$.
- **Vị tự** tâm $O$ tỉ số $k\ne0$: $\overrightarrow{OM'}=k\overrightarrow{OM}$.
# Công thức
Tịnh tiến theo (a; b) :: x'=x+a,\quad y'=y+b
Đối xứng qua O :: x'=-x,\quad y'=-y
Đối xứng qua Ox :: x'=x,\quad y'=-y
Vị tự tâm O tỉ số k :: x'=kx,\quad y'=ky
# Tính chất
- Tịnh tiến, đối xứng, quay là **phép dời hình**: bảo toàn khoảng cách.
- Vị tự tỉ số $k$ biến đoạn thẳng thành đoạn thẳng dài gấp $|k|$ lần; là một **phép đồng dạng**.
# Hình
tinhtien
doixung
# Ví dụ
? Tìm ảnh của $A(1;-2)$ qua phép tịnh tiến theo $\vec v=(3;1)$ và qua phép đối xứng tâm $O$.
Tịnh tiến: $A'(4;-1)$; đối xứng tâm: $A''(-1;2)$.
# Liên quan
HH10, HH17
`);
