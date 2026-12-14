/* Chuyên đề TỌA ĐỘ KHÔNG GIAN Oxyz — OX01–OX13 */
BK.nap('ox', String.raw`
@@ Vectơ và tọa độ trong không gian
@OX13 | Vectơ trong không gian | 12 | CB | vecto khong gian, quy tac hinh hop, trong tam tu dien, tich vo huong khong gian, goc giua hai vecto | Vectors in space
# Khái niệm
Vectơ trong không gian được định nghĩa như trong mặt phẳng: đoạn thẳng có hướng. Các phép **cộng, trừ, nhân với một số** và **tích vô hướng** giữ nguyên định nghĩa và tính chất (quy tắc ba điểm, quy tắc hình bình hành…).
# Công thức
Quy tắc hình hộp (ABCD.A'B'C'D') :: \vt{AB}+\vt{AD}+\vt{AA'}=\vt{AC'}
Trung điểm I của AB :: \vt{MA}+\vt{MB}=2\vt{MI}
Trọng tâm G của tứ diện ABCD :: \vt{GA}+\vt{GB}+\vt{GC}+\vt{GD}=\vec0
Tích vô hướng :: \vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cos(\vec a,\vec b)
# Ví dụ
? Cho hình hộp $ABCD.A'B'C'D'$. Chứng minh $\vt{AB}+\vt{B'C'}+\vt{DD'}=\vt{AC'}$.
$\vt{B'C'}=\vt{BC}$, $\vt{DD'}=\vt{CC'}$ nên tổng bằng $\vt{AB}+\vt{BC}+\vt{CC'}=\vt{AC'}$.
? Tứ diện đều $ABCD$ cạnh $a$. Tính $\vt{AB}\cdot\vt{AC}$.
Góc $BAC=60^\circ$ nên $\vt{AB}\cdot\vt{AC}=a\cdot a\cdot\cos60^\circ=\dfrac{a^2}2$.
? Hình lập phương $ABCD.A'B'C'D'$ cạnh $a$. Tính góc giữa $\vt{AC}$ và $\vt{A'D}$.
Gắn $A(0;0;0)$, $C(a;a;0)$, $A'(0;0;a)$, $D(0;a;0)$: $\vt{AC}=(a;a;0)$, $\vt{A'D}=(0;a;-a)$. $\cos=\dfrac{a^2}{a\sqrt2\cdot a\sqrt2}=\dfrac12$, góc bằng $60^\circ$.
# Lỗi sai
- Dùng quy tắc hình bình hành cho ba vectơ không đồng phẳng (phải dùng **quy tắc hình hộp**).
- Nhầm góc giữa hai vectơ (từ $0^\circ$ đến $180^\circ$) với góc giữa hai đường thẳng (từ $0^\circ$ đến $90^\circ$).
# Liên quan
OX01, OX02, OX03, VT04, VT09

@OX01 | Hệ trục tọa độ Oxyz; tọa độ điểm, vectơ | 12 | CB | he truc Oxyz, toa do diem khong gian, toa do vecto, i j k | Coordinate system Oxyz
# Khái niệm
Hệ trục $Oxyz$ gồm ba trục $Ox, Oy, Oz$ đôi một vuông góc, vectơ đơn vị $\vec i,\vec j,\vec k$. $\vec u=x\vec i+y\vec j+z\vec k\iff\vec u=(x;y;z)$; tọa độ điểm $M$ là tọa độ $\overrightarrow{OM}$.
# Công thức
Vectơ AB :: \overrightarrow{AB}=(x_B-x_A;\ y_B-y_A;\ z_B-z_A)
Độ dài :: |\vec u|=\sqrt{x^2+y^2+z^2}
Trung điểm :: I\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2;\frac{z_A+z_B}2\right)
Trọng tâm tam giác :: G\left(\frac{x_A+x_B+x_C}3;\frac{y_A+y_B+y_C}3;\frac{z_A+z_B+z_C}3\right)
Hình chiếu của M(a; b; c) :: \text{lên }(Oxy):(a;b;0),\quad\text{lên }Ox:(a;0;0)
# Hình
oxyz
# Ví dụ
? $A(1;2;3),\ B(3;0;-1)$. Tính $AB$ và trung điểm $AB$.
$\overrightarrow{AB}=(2;-2;-4)$, $AB=\sqrt{24}=2\sqrt6$; $I(2;1;1)$.
# Lỗi sai
- Hình chiếu lên mặt phẳng $(Oxy)$ là **cho $z=0$**, không phải cho $x=y=0$.
# Liên quan
OX02, VT11

@OX02 | Biểu thức tọa độ các phép toán vectơ | 12 | CB | phep toan vecto oxyz, cung phuong, cong tru vecto khong gian | Vector operations in coordinates
# Công thức
Cộng, trừ, nhân số :: \vec a\pm\vec b=(a_1\pm b_1;a_2\pm b_2;a_3\pm b_3),\quad k\vec a=(ka_1;ka_2;ka_3)
Cùng phương :: \vec a=k\vec b\iff\frac{a_1}{b_1}=\frac{a_2}{b_2}=\frac{a_3}{b_3}\ \ (b_i\ne0)
# Ví dụ
? Tìm $m, n$ để $\vec a=(2;m;3)$ và $\vec b=(4;6;n)$ cùng phương.
$\dfrac24=\dfrac m6=\dfrac3n\Rightarrow m=3,\ n=6$.
# Liên quan
OX01, OX03

@OX03 | Tích vô hướng trong không gian | 12 | CB | tich vo huong oxyz, goc giua hai vecto khong gian, vuong goc | Dot product in space
# Công thức
Tích vô hướng :: \vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3
Góc :: \cos(\vec a,\vec b)=\frac{\vec a\cdot\vec b}{|\vec a|\cdot|\vec b|}
Vuông góc :: \vec a\perp\vec b\iff a_1b_1+a_2b_2+a_3b_3=0
# Ví dụ
? Tính góc giữa $\vec a=(1;1;0)$ và $\vec b=(0;1;1)$.
$\cos=\dfrac{1}{\sqrt2\cdot\sqrt2}=\dfrac12$ ⇒ $60^\circ$.
# Liên quan
VT09, OX04

@OX04 | Tích có hướng của hai vectơ | 12 | NC | tich co huong, [a,b], vecto phap tuyen, dien tich tam giac khong gian, the tich tu dien | Cross product
# Công thức
Tích có hướng :: [\vec a,\vec b]=\left(\begin{vmatrix}a_2&a_3\\b_2&b_3\end{vmatrix};\begin{vmatrix}a_3&a_1\\b_3&b_1\end{vmatrix};\begin{vmatrix}a_1&a_2\\b_1&b_2\end{vmatrix}\right)
Diện tích tam giác :: S_{ABC}=\frac12\left|[\overrightarrow{AB},\overrightarrow{AC}]\right|
Thể tích tứ diện :: V_{ABCD}=\frac16\left|[\overrightarrow{AB},\overrightarrow{AC}]\cdot\overrightarrow{AD}\right|
> Tích có hướng là kiến thức mở rộng (chuyên đề / nâng cao), rất tiện để tìm vectơ pháp tuyến.
# Tính chất
$[\vec a,\vec b]$ vuông góc với cả $\vec a$ và $\vec b$; $|[\vec a,\vec b]|=|\vec a||\vec b|\sin(\vec a,\vec b)$.
# Ví dụ
? $A(1;0;0),\ B(0;2;0),\ C(0;0;3)$. Tính diện tích tam giác $ABC$.
$\overrightarrow{AB}=(-1;2;0)$, $\overrightarrow{AC}=(-1;0;3)$, $[\ ,\ ]=(6;3;2)$, độ dài 7 ⇒ $S=\dfrac72$.
# Liên quan
OX05, OX06

@@ Mặt phẳng và đường thẳng
@OX05 | Phương trình mặt phẳng | 12 | CB | phuong trinh mat phang, vecto phap tuyen, Ax+By+Cz+D=0, mat phang doan chan | Equation of a plane
# Công thức
Qua M(x₀; y₀; z₀), VTPT (A; B; C) :: A(x-x_0)+B(y-y_0)+C(z-z_0)=0
Dạng tổng quát :: Ax+By+Cz+D=0\quad(A^2+B^2+C^2>0)
Theo đoạn chắn :: \frac xa+\frac yb+\frac zc=1
Qua 3 điểm A, B, C :: \vec n=[\overrightarrow{AB},\overrightarrow{AC}]
# Ví dụ
? Viết phương trình mặt phẳng qua $A(1;-2;3)$, vuông góc với $\vec n=(2;1;-1)$.
$2(x-1)+(y+2)-(z-3)=0\iff2x+y-z+3=0$.
? Viết phương trình mặt phẳng qua $A(2;0;0),\ B(0;3;0),\ C(0;0;-1)$.
$\dfrac x2+\dfrac y3-z=1\iff3x+2y-6z-6=0$.
# Liên quan
OX06, OX07, BT21

@OX06 | Phương trình đường thẳng trong không gian | 12 | CB | phuong trinh duong thang oxyz, tham so, chinh tac, vecto chi phuong | Line in space
# Công thức
Tham số :: \begin{cases}x=x_0+at\\y=y_0+bt\\z=z_0+ct\end{cases}
Chính tắc (a, b, c ≠ 0) :: \frac{x-x_0}a=\frac{y-y_0}b=\frac{z-z_0}c
# Ví dụ
? Viết phương trình đường thẳng qua $A(1;2;3)$ và vuông góc với mặt phẳng $2x-y+z-1=0$.
VTCP $=(2;-1;1)$: $\dfrac{x-1}2=\dfrac{y-2}{-1}=\dfrac{z-3}1$.
# Liên quan
OX05, OX07, VT16

@OX07 | Vị trí tương đối (đường thẳng, mặt phẳng) | 12 | VD | vi tri tuong doi oxyz, song song mat phang, vuong goc, cat nhau, cheo nhau | Relative positions in space
# Công thức
Hai mặt phẳng song song :: \frac{A}{A'}=\frac{B}{B'}=\frac{C}{C'}\ne\frac{D}{D'}
Hai mặt phẳng vuông góc :: AA'+BB'+CC'=0
Đường thẳng d (VTCP u) song song hoặc nằm trong (P) :: \vec u\cdot\vec n=0
Đường thẳng d vuông góc (P) :: \vec u\ \text{cùng phương}\ \vec n
# Phương pháp
Hai đường thẳng $d_1, d_2$: nếu $\vec u_1,\vec u_2$ cùng phương thì song song hoặc trùng; nếu không, giải hệ tìm giao điểm: có nghiệm → cắt nhau, vô nghiệm → chéo nhau.
# Ví dụ
? Xét vị trí của $d:\ x=1+t,\ y=2t,\ z=3-t$ và $(P):\ x+y+3z-5=0$.
Thay vào: $1+t+2t+9-3t-5=5\ne0$ với mọi $t$ ⇒ vô nghiệm ⇒ $d\parallel(P)$.
# Liên quan
OX05, OX06

@OX08 | Góc trong không gian Oxyz | 12 | VD | goc giua hai duong thang oxyz, goc duong thang mat phang, goc hai mat phang | Angles in Oxyz
# Công thức
Hai đường thẳng :: \cos\varphi=\frac{|\vec u_1\cdot\vec u_2|}{|\vec u_1|\cdot|\vec u_2|}
Đường thẳng và mặt phẳng :: \sin\varphi=\frac{|\vec u\cdot\vec n|}{|\vec u|\cdot|\vec n|}
Hai mặt phẳng :: \cos\varphi=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\cdot|\vec n_2|}
# Ví dụ
? Tính góc giữa đường thẳng có VTCP $(1;0;1)$ và mặt phẳng $z=0$.
$\vec n=(0;0;1)$: $\sin\varphi=\dfrac1{\sqrt2}$ ⇒ $\varphi=45^\circ$.
# Lỗi sai
- Góc giữa đường thẳng và mặt phẳng dùng **sin**, không phải cos.
# Liên quan
KG13, KG14, VT18

@OX09 | Khoảng cách trong không gian Oxyz | 12 | VD | khoang cach diem mat phang oxyz, hai mat phang song song | Distances in Oxyz
# Công thức
Điểm đến mặt phẳng :: d(M,(P))=\frac{|Ax_0+By_0+Cz_0+D|}{\sqrt{A^2+B^2+C^2}}
Hai mặt phẳng song song :: d=\frac{|D-D'|}{\sqrt{A^2+B^2+C^2}}
Điểm đến đường thẳng (mở rộng) :: d(M,\Delta)=\frac{\left|[\overrightarrow{M_0M},\vec u]\right|}{|\vec u|}
# Ví dụ
? Tính khoảng cách từ $M(1;2;3)$ đến $(P):\ 2x-2y+z+6=0$.
$d=\dfrac{|2-4+3+6|}{3}=\dfrac73$.
# Liên quan
VT19, KG15

@OX10 | Hình chiếu, điểm đối xứng trong Oxyz | 12 | VD | hinh chieu diem len mat phang, diem doi xung qua mat phang, hinh chieu len duong thang | Projections in Oxyz
# Phương pháp
**Hình chiếu $H$ của $M$ lên $(P)$:** viết đường thẳng qua $M$ có VTCP $\vec n_P$, tìm giao với $(P)$. Điểm đối xứng $M'=2H-M$.
**Hình chiếu lên đường thẳng $\Delta$:** $H=M_0+t\vec u$, giải $\overrightarrow{MH}\cdot\vec u=0$.
# Ví dụ
? Tìm hình chiếu của $M(1;1;1)$ lên $(P):\ x+y+z-6=0$.
$H=(1+t;1+t;1+t)$: $3+3t=6\Rightarrow t=1$ ⇒ $H(2;2;2)$; điểm đối xứng $M'(3;3;3)$.
# Liên quan
OX07, VT25

@OX11 | Phương trình mặt cầu | 12 | CB | mat cau oxyz, tam ban kinh, x^2+y^2+z^2-2ax, tiep xuc mat phang | Equation of a sphere
# Công thức
Tâm I(a; b; c), bán kính R :: (x-a)^2+(y-b)^2+(z-c)^2=R^2
Dạng khai triển :: x^2+y^2+z^2-2ax-2by-2cz+d=0,\ R=\sqrt{a^2+b^2+c^2-d}
Tiếp xúc mặt phẳng :: d(I,(P))=R
# Hình
matcau
# Ví dụ
? Viết phương trình mặt cầu tâm $I(1;-2;3)$ tiếp xúc với $(P):\ 2x+y-2z+1=0$.
$R=\dfrac{|2-2-6+1|}{3}=\dfrac53$: $(x-1)^2+(y+2)^2+(z-3)^2=\dfrac{25}9$.
# Liên quan
KH09, VT20

@OX12 | Ứng dụng tọa độ Oxyz vào hình học và thực tế | 12 | NC | gan he truc toa do, toa do hoa hinh khong gian, drone, vi tri | Coordinate method in solid geometry
# Phương pháp
**Gắn hệ trục** vào hình có ba cạnh đôi một vuông góc (hình hộp, lập phương, chóp có cạnh bên vuông góc đáy và đáy vuông/chữ nhật): gốc tại đỉnh góc vuông, các trục theo ba cạnh. Sau đó tính góc, khoảng cách bằng công thức Oxyz.
# Ví dụ
? Hình lập phương cạnh 1, đặt $A(0;0;0)$, $B(1;0;0)$, $D(0;1;0)$, $A'(0;0;1)$. Tính khoảng cách từ $A$ đến $(A'BD)$.
$(A'BD):\ x+y+z-1=0$ ⇒ $d=\dfrac{1}{\sqrt3}=\dfrac{\sqrt3}3$.
? Một drone bay từ $A(0;0;50)$ đến $B(300;400;50)$ (mét). Tính quãng đường bay thẳng.
$AB=\sqrt{300^2+400^2}=500$ m.
# Liên quan
KG15, KG16
`);
