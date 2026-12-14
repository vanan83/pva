/* Chuyên đề HÀM SỐ & GIẢI TÍCH — GT01–GT26 */
BK.nap('hs', String.raw`
@@ Hàm số và đồ thị
@GT01 | Hàm số – Tập xác định, tập giá trị | 8,10 | CB | ham so, tap xac dinh, tap gia tri, do thi ham so, dong bien, nghich bien | Function, domain, range
# Khái niệm
Nếu với mỗi giá trị $x$ thuộc tập $D$ có **một và chỉ một** giá trị tương ứng $y$ thì $y$ là **hàm số** của $x$; $D$ là **tập xác định**. Tập giá trị gồm mọi giá trị $y=f(x)$ khi $x$ chạy trên $D$.
**Đồ thị** hàm số là tập hợp các điểm $M(x;f(x))$ với $x\in D$.
Trên khoảng $K$: hàm **đồng biến** nếu $x_1<x_2\Rightarrow f(x_1)<f(x_2)$; **nghịch biến** nếu $x_1<x_2\Rightarrow f(x_1)>f(x_2)$.
# Công thức
Phân thức :: y=\frac{A(x)}{B(x)}:\ \text{xác định khi } B(x)\ne0
Căn bậc hai :: y=\sqrt{A(x)}:\ \text{xác định khi } A(x)\ge0
Căn ở mẫu :: y=\frac{1}{\sqrt{A(x)}}:\ \text{xác định khi } A(x)>0
Lôgarit :: y=\log_aA(x):\ \text{xác định khi } A(x)>0
Tan, cot :: \tan x:\ x\ne\frac\pi2+k\pi;\qquad\cot x:\ x\ne k\pi
# Ví dụ
? Tìm tập xác định của $y=\dfrac{\sqrt{x+2}}{x-3}$.
Cần $x+2\ge0$ và $x-3\ne0$ ⇒ $D=[-2;+\infty)\setminus\{3\}$.
? Cho $f(x)=2x^2-1$. Tính $f(-1)$, $f(\sqrt2)$.
$f(-1)=1$, $f(\sqrt2)=3$.
? Xét tính đồng biến của $y=3x-5$ trên $\R$.
Với $x_1<x_2$: $f(x_2)-f(x_1)=3(x_2-x_1)>0$ ⇒ đồng biến.
# Lỗi sai
- Quên điều kiện mẫu khác 0 khi có cả căn và mẫu.
- Một giá trị $x$ ứng với hai giá trị $y$ thì không phải hàm số (ví dụ $y^2=x$).
# Liên quan
GT02, GT03, GT13

@GT02 | Hàm số bậc nhất y = ax + b | 8 | CB | ham so bac nhat, he so goc, do thi duong thang, hai duong thang song song, cat nhau | Linear function
# Khái niệm
Hàm số bậc nhất $y=ax+b$ ($a\ne0$), xác định trên $\R$. Đồ thị là **đường thẳng** cắt trục tung tại $(0;b)$, cắt trục hoành tại $\left(-\dfrac ba;0\right)$. $a$ gọi là **hệ số góc**.
# Tính chất
- $a>0$: hàm số **đồng biến**, góc tạo bởi đường thẳng và tia Ox là góc nhọn.
- $a<0$: hàm số **nghịch biến**, góc tạo với tia Ox là góc tù.
- $b=0$: đồ thị đi qua gốc tọa độ ($y=ax$ — tỉ lệ thuận).
# Công thức
Song song :: d\parallel d'\iff a=a',\ b\ne b'
Trùng nhau :: d\equiv d'\iff a=a',\ b=b'
Cắt nhau :: a\ne a'
Vuông góc (lớp 10) :: d\perp d'\iff a\cdot a'=-1
Góc với Ox :: \tan\alpha=a
# Hình
bac1
# Ví dụ
? Vẽ đồ thị $y=2x-4$.
Cho $x=0\Rightarrow y=-4$; cho $y=0\Rightarrow x=2$. Đường thẳng qua $(0;-4)$ và $(2;0)$.
? Tìm $m$ để $y=(m-1)x+3$ song song với $y=2x-1$.
$m-1=2$ và $3\ne-1$ ⇒ $m=3$.
? Viết phương trình đường thẳng qua $A(1;3)$ và $B(-1;-1)$.
$a=\dfrac{-1-3}{-1-1}=2$; $3=2\cdot1+b\Rightarrow b=1$. Vậy $y=2x+1$.
# Lỗi sai
- Quên điều kiện $a\ne0$ khi đề hỏi "hàm số bậc nhất".
- Kết luận song song chỉ dựa vào $a=a'$ mà không kiểm tra $b\ne b'$.
# Liên quan
GT01, DS11, VT15

@GT03 | Hàm số bậc hai – Parabol | 9,10 | CB | ham so bac hai, parabol, dinh, truc doi xung, y=ax^2, bang bien thien | Quadratic function, parabola
# Khái niệm
Lớp 9: hàm số $y=ax^2$ ($a\ne0$), đồ thị là parabol đỉnh $O$, nhận Oy làm trục đối xứng.
Lớp 10: hàm số $y=ax^2+bx+c$ ($a\ne0$), đồ thị là parabol có **đỉnh** $I$ và **trục đối xứng** $x=-\dfrac b{2a}$.
# Công thức
Đỉnh :: I\left(-\frac b{2a};\ -\frac\Delta{4a}\right),\quad\Delta=b^2-4ac
Trục đối xứng :: x=-\frac b{2a}
Giao với Oy :: (0;c)
Giá trị nhỏ nhất (a > 0) :: \min y=-\frac\Delta{4a}\ \text{tại } x=-\frac b{2a}
# Tính chất
- $a>0$: bề lõm quay **lên**, hàm nghịch biến trên $\left(-\infty;-\dfrac b{2a}\right)$, đồng biến trên $\left(-\dfrac b{2a};+\infty\right)$.
- $a<0$: bề lõm quay **xuống**, đồng biến rồi nghịch biến; đỉnh là điểm cao nhất.
# Hình
parabol
# Ví dụ
? Vẽ parabol $y=x^2-2x-3$.
Đỉnh $I(1;-4)$, trục $x=1$. Cắt Oy tại $(0;-3)$; cắt Ox tại $x=-1$, $x=3$. Điểm đối xứng của $(0;-3)$ qua trục là $(2;-3)$.
? Xác định parabol $y=ax^2+bx+2$ có đỉnh $I(1;0)$.
$-\dfrac b{2a}=1\Rightarrow b=-2a$; $a+b+2=0\Rightarrow a=2,\ b=-4$. Vậy $y=2x^2-4x+2$.
# Công cụ
dothi
# Lỗi sai
- Tính tung độ đỉnh bằng $\dfrac{\Delta}{4a}$ (thiếu dấu "−").
- Vẽ parabol "nhọn" ở đỉnh hoặc không đối xứng.
# Liên quan
DS21, DS41, DS29

@GT04 | Hàm số bậc ba | 12 | CB | ham so bac ba, do thi bac ba, diem uon, tam doi xung, cuc tri bac ba | Cubic function
# Khái niệm
$y=ax^3+bx^2+cx+d$ ($a\ne0$), tập xác định $\R$. $y'=3ax^2+2bx+c$.
# Tính chất
- $\Delta'_{y'}=b^2-3ac>0$: có **hai cực trị**; $\le0$: không có cực trị (luôn đồng biến nếu $a>0$, luôn nghịch biến nếu $a<0$).
- Đồ thị có **tâm đối xứng** là điểm $I$ có hoành độ là nghiệm của $y''=0$: $x_I=-\dfrac b{3a}$.
- $\lim_{x\to+\infty}y=+\infty$ khi $a>0$ (nhánh phải đi lên).
# Hình
bac3 | Hai dạng đồ thị có hai cực trị ($a>0$ và $a<0$)
cuctri | $y=x^3-3x$: cực đại $(-1;2)$, cực tiểu $(1;-2)$, tâm đối xứng $O$
# Ví dụ
? Tìm $m$ để $y=x^3-3mx^2+3x+1$ đồng biến trên $\R$.
$y'=3x^2-6mx+3\ge0\ \forall x\iff\Delta'=9m^2-9\le0\iff-1\le m\le1$.
# Công cụ
dothi
# Liên quan
GT13, GT14, GT17

@GT05 | Hàm số phân thức | 12 | CB | ham phan thuc, y=(ax+b)/(cx+d), ham nhat bien, tiem can, hypebol | Rational function
# Khái niệm
**Hàm phân thức bậc nhất trên bậc nhất** $y=\dfrac{ax+b}{cx+d}$ ($c\ne0,\ ad-bc\ne0$): tập xác định $\R\setminus\left\{-\dfrac dc\right\}$.
**Bậc hai trên bậc nhất** $y=\dfrac{ax^2+bx+c}{mx+n}$ — có tiệm cận đứng và tiệm cận xiên.
# Công thức
Đạo hàm :: y'=\frac{ad-bc}{(cx+d)^2}
Tiệm cận đứng :: x=-\frac dc
Tiệm cận ngang :: y=\frac ac
Tâm đối xứng :: I\left(-\frac dc;\ \frac ac\right)
# Tính chất
- $ad-bc>0$: hàm số đồng biến trên **từng khoảng** xác định; $ad-bc<0$: nghịch biến trên từng khoảng.
- Đồ thị gồm hai nhánh, nhận giao điểm hai tiệm cận làm tâm đối xứng.
# Hình
tiemcan
tiemcanxien
# Ví dụ
? Tìm tiệm cận của $y=\dfrac{2x+1}{x-1}$.
Tiệm cận đứng $x=1$, tiệm cận ngang $y=2$. $ad-bc=-2-1=-3<0$: nghịch biến trên $(-\infty;1)$ và $(1;+\infty)$.
# Lỗi sai
- Viết "hàm số nghịch biến trên $\R\setminus\{1\}$" — sai, phải nói **trên từng khoảng**.
# Liên quan
GT16, GT17

@GT06 | Hàm số chẵn – hàm số lẻ – tuần hoàn | 11 | CB | ham so chan, ham so le, doi xung, tuan hoan, chu ki | Even and odd functions
# Khái niệm
Hàm số $y=f(x)$ có tập xác định $D$ **đối xứng** ($x\in D\Rightarrow-x\in D$):
- **Chẵn** nếu $f(-x)=f(x)$ với mọi $x\in D$ — đồ thị đối xứng qua **trục Oy**.
- **Lẻ** nếu $f(-x)=-f(x)$ với mọi $x\in D$ — đồ thị đối xứng qua **gốc O**.
Hàm **tuần hoàn** chu kì $T$: $f(x+T)=f(x)$ với mọi $x$ ($T>0$ nhỏ nhất).
# Công thức
Chu kì lượng giác :: \sin,\cos:\ T=2\pi;\qquad\tan,\cot:\ T=\pi
Chu kì sau khi co giãn :: y=\sin(ax+b):\ T=\frac{2\pi}{|a|}
# Hình
chanle
# Ví dụ
? Xét tính chẵn lẻ của $f(x)=x^3-2x$ và $g(x)=\cos x+x^2$.
$f(-x)=-x^3+2x=-f(x)$: lẻ. $g(-x)=\cos x+x^2=g(x)$: chẵn.
? Xét $h(x)=\sqrt{x}$.
Tập xác định $[0;+\infty)$ không đối xứng ⇒ không chẵn, không lẻ.
# Lỗi sai
- Không kiểm tra tập xác định đối xứng trước.
- Kết luận "không chẵn thì lẻ" — có hàm không chẵn cũng không lẻ, ví dụ $x^2+x$.
# Liên quan
LG12, GT01

@@ Giới hạn – Liên tục
@GT07 | Giới hạn của dãy số | 11 | CB | gioi han day so, lim, 1/n, q^n, vo dinh, chia cho n mu cao nhat, nhan lien hop | Limit of a sequence
# Khái niệm
Dãy $(u_n)$ có giới hạn $0$ nếu $|u_n|$ nhỏ hơn số dương bé tùy ý kể từ một số hạng nào đó trở đi. $\lim u_n=a\iff\lim(u_n-a)=0$.
# Công thức
Cơ bản :: \lim\frac1{n^k}=0\ (k>0),\qquad\lim q^n=0\ (|q|<1),\qquad\lim c=c
Phép toán :: \lim(u_n\pm v_n)=a\pm b,\ \lim(u_nv_n)=ab,\ \lim\frac{u_n}{v_n}=\frac ab\ (b\ne0)
Vô cực :: \lim n^k=+\infty\ (k>0),\qquad\lim q^n=+\infty\ (q>1)
Quy tắc :: \lim u_n=a\ne0,\ \lim v_n=0\Rightarrow\lim\frac{u_n}{v_n}=\infty\ (\text{xét dấu})
Tổng cấp số nhân lùi vô hạn :: S=\frac{u_1}{1-q}\quad(|q|<1)
# Phương pháp
- Phân thức của $n$: **chia tử và mẫu cho lũy thừa cao nhất** của $n$ ở mẫu.
- Dạng $\infty-\infty$ chứa căn: **nhân liên hợp**.
- Có $a^n$: chia cho lũy thừa có cơ số lớn nhất.
# Ví dụ
? Tính $\lim\dfrac{3n^2-n+1}{2n^2+5}$.
Chia cho $n^2$: $\lim\dfrac{3-\frac1n+\frac1{n^2}}{2+\frac5{n^2}}=\dfrac32$.
? Tính $\lim\left(\sqrt{n^2+n}-n\right)$.
$=\lim\dfrac{n}{\sqrt{n^2+n}+n}=\lim\dfrac{1}{\sqrt{1+\frac1n}+1}=\dfrac12$.
? Tính $\lim\dfrac{3^n-2\cdot5^n}{5^n+1}$.
Chia cho $5^n$: $\lim\dfrac{\left(\frac35\right)^n-2}{1+\frac1{5^n}}=-2$.
# Lỗi sai
- Viết $\infty-\infty=0$ hoặc $\dfrac\infty\infty=1$.
- Quên nhân liên hợp, kết luận ngay dạng vô định.
# Liên quan
GT08, DS33, BT13

@GT08 | Giới hạn của hàm số | 11 | CB | gioi han ham so, gioi han mot ben, dang vo dinh 0/0, vo cuc tren vo cuc, gioi han tai vo cuc | Limit of a function
# Khái niệm
$\lim_{x\to x_0}f(x)=L$ nếu với mọi dãy $x_n\to x_0$ ($x_n\ne x_0$) thì $f(x_n)\to L$.
Giới hạn **một bên** $\lim_{x\to x_0^+}$, $\lim_{x\to x_0^-}$. Tồn tại $\lim_{x\to x_0}f(x)=L$ ⇔ hai giới hạn một bên cùng bằng $L$.
# Công thức
Hàm đa thức, phân thức xác định tại x₀ :: \lim_{x\to x_0}f(x)=f(x_0)
Tại vô cực :: \lim_{x\to\pm\infty}\frac{c}{x^k}=0
Một bên :: \lim_{x\to0^+}\frac1x=+\infty,\qquad\lim_{x\to0^-}\frac1x=-\infty
# Phương pháp
- Dạng $\dfrac00$ (phân thức): **phân tích thành nhân tử**, rút gọn $(x-x_0)$.
- Dạng $\dfrac00$ có căn: **nhân liên hợp**.
- Dạng $\dfrac\infty\infty$: chia tử, mẫu cho lũy thừa cao nhất của $x$.
- Dạng $\dfrac{L}{0}$: xét dấu mẫu để kết luận $\pm\infty$.
# Ví dụ
? Tính $\lim_{x\to2}\dfrac{x^2-4}{x-2}$.
$=\lim_{x\to2}(x+2)=4$.
? Tính $\lim_{x\to0}\dfrac{\sqrt{x+4}-2}{x}$.
$=\lim_{x\to0}\dfrac{x}{x\left(\sqrt{x+4}+2\right)}=\dfrac14$.
? Tính $\lim_{x\to1^-}\dfrac{2x+1}{x-1}$.
Tử $\to3>0$, mẫu $\to0^-$ ⇒ giới hạn $-\infty$.
# Lỗi sai
- Thay trực tiếp được $\dfrac00$ rồi kết luận "không tồn tại".
- Chia cho $x$ khi $x\to-\infty$ với căn: $\sqrt{x^2}=|x|=-x$.
# Liên quan
GT07, GT09, GT16, BT13

@GT09 | Hàm số liên tục | 11 | CB | ham so lien tuc, lien tuc tai mot diem, lien tuc tren khoang, ton tai nghiem, dinh ly gia tri trung gian | Continuous function
# Khái niệm
$f$ **liên tục tại** $x_0$ nếu $\lim_{x\to x_0}f(x)=f(x_0)$. Liên tục trên khoảng nếu liên tục tại mọi điểm của khoảng đó. Đồ thị của hàm liên tục trên một khoảng là một "đường liền", không bị đứt.
# Tính chất
- Hàm đa thức, phân thức, căn thức, lượng giác liên tục trên từng khoảng của tập xác định.
- **Định lý:** nếu $f$ liên tục trên $[a;b]$ và $f(a)\cdot f(b)<0$ thì phương trình $f(x)=0$ có **ít nhất một nghiệm** trong $(a;b)$.
# Ví dụ
? Tìm $m$ để $f(x)=\begin{cases}\dfrac{x^2-1}{x-1}&x\ne1\\m&x=1\end{cases}$ liên tục tại $x=1$.
$\lim_{x\to1}f(x)=\lim_{x\to1}(x+1)=2$. Cần $m=2$.
? Chứng minh $x^3+x-1=0$ có nghiệm trong $(0;1)$.
$f(0)=-1,\ f(1)=1$, $f(0)f(1)<0$ và $f$ liên tục ⇒ có nghiệm trong $(0;1)$.
# Liên quan
GT08, GT10

@@ Đạo hàm và ứng dụng
@GT10 | Đạo hàm | 11 | CB | dao ham, bang dao ham, quy tac tinh dao ham, dao ham ham hop, dao ham luong giac, dao ham mu log, y nghia vat ly | Derivative
# Khái niệm
Đạo hàm của $f$ tại $x_0$: $f'(x_0)=\lim_{x\to x_0}\dfrac{f(x)-f(x_0)}{x-x_0}$ (nếu giới hạn hữu hạn).
**Ý nghĩa:** $f'(x_0)$ là **hệ số góc tiếp tuyến** tại $x_0$; trong vật lí, $s'(t)=v(t)$ là vận tốc tức thời, $v'(t)=a(t)$ là gia tốc.
# Công thức
Lũy thừa :: (x^n)'=nx^{n-1},\quad(c)'=0,\quad(x)'=1
Căn, nghịch đảo :: (\sqrt x)'=\frac1{2\sqrt x},\qquad\left(\frac1x\right)'=-\frac1{x^2}
Lượng giác :: (\sin x)'=\cos x,\ (\cos x)'=-\sin x,\ (\tan x)'=\frac1{\cos^2x},\ (\cot x)'=-\frac1{\sin^2x}
Mũ :: (e^x)'=e^x,\qquad(a^x)'=a^x\ln a
Lôgarit :: (\ln x)'=\frac1x,\qquad(\log_ax)'=\frac1{x\ln a}
Tổng, tích :: (u\pm v)'=u'\pm v',\qquad(uv)'=u'v+uv'
Thương :: \left(\frac uv\right)'=\frac{u'v-uv'}{v^2}
Hàm hợp :: \left[f(u(x))\right]'=f'(u)\cdot u'(x),\ \text{ví dụ } (u^n)'=nu^{n-1}u'
# Ví dụ
? Tính đạo hàm $y=x^3-2x^2+5x-1$.
$y'=3x^2-4x+5$.
? Tính đạo hàm $y=(2x+1)^5$.
$y'=5(2x+1)^4\cdot2=10(2x+1)^4$.
? Tính đạo hàm $y=\dfrac{2x-1}{x+3}$.
$y'=\dfrac{2(x+3)-(2x-1)}{(x+3)^2}=\dfrac7{(x+3)^2}$.
? Tính đạo hàm $y=\sin(3x)\cdot e^{2x}$.
$y'=3\cos3x\cdot e^{2x}+2\sin3x\cdot e^{2x}$.
# Lỗi sai
- $(uv)'=u'v'$ (sai).
- Quên nhân $u'$ khi đạo hàm hàm hợp: $(\sin2x)'=2\cos2x$, không phải $\cos2x$.
- $\left(\dfrac uv\right)'$ đảo thứ tự hai số hạng ở tử.
# Liên quan
GT11, GT12, GT13, BT11

@GT11 | Đạo hàm cấp hai | 11 | CB | dao ham cap hai, gia toc, y'' | Second derivative
# Khái niệm
Đạo hàm cấp hai $f''(x)=\left(f'(x)\right)'$. Tương tự đạo hàm cấp $n$: $f^{(n)}=\left(f^{(n-1)}\right)'$.
**Ý nghĩa cơ học:** nếu $s(t)$ là quãng đường thì $a(t)=s''(t)$ là gia tốc tức thời.
# Ứng dụng
- Tìm cực trị (lớp 12): $f'(x_0)=0,\ f''(x_0)>0$ ⇒ cực tiểu; $f''(x_0)<0$ ⇒ cực đại.
- Tâm đối xứng đồ thị bậc ba: nghiệm của $y''=0$.
# Ví dụ
? Một vật chuyển động $s(t)=t^3-3t^2+5t$ (m, giây). Tính gia tốc tại $t=2$.
$v=s'=3t^2-6t+5$, $a=s''=6t-6$ ⇒ $a(2)=6$ m/s².
? Tính $y''$ với $y=\sin2x$.
$y'=2\cos2x$, $y''=-4\sin2x$.
# Liên quan
GT10, GT14

@GT12 | Phương trình tiếp tuyến của đồ thị | 11 | CB | tiep tuyen, he so goc tiep tuyen, tiep tuyen tai diem, tiep tuyen song song, tiep tuyen di qua diem | Tangent line
# Công thức
Tiếp tuyến tại M(x₀; y₀) :: y=f'(x_0)(x-x_0)+y_0
Hệ số góc :: k=f'(x_0)
Song song với y = ax + b :: f'(x_0)=a
Vuông góc với y = ax + b :: f'(x_0)\cdot a=-1
# Hình
tieptuyendt | Tiếp tuyến của $y=\dfrac{x^2}2$ tại $M(2;2)$ là $y=2x-2$
# Ví dụ
? Viết tiếp tuyến của $y=x^3-3x+1$ tại điểm có hoành độ $x_0=2$.
$y_0=3$, $y'=3x^2-3$, $f'(2)=9$. Tiếp tuyến $y=9(x-2)+3=9x-15$.
? Viết tiếp tuyến của $y=x^2$ song song với $y=4x-1$.
$2x_0=4\Rightarrow x_0=2,\ y_0=4$. Tiếp tuyến $y=4x-4$.
# Lỗi sai
- Dùng $f'(x)$ (biểu thức) thay cho $f'(x_0)$ (số) trong phương trình.
- Tiếp tuyến song song: quên loại trường hợp trùng với đường thẳng đã cho.
# Liên quan
GT10, VT15

@GT13 | Tính đơn điệu của hàm số | 12 | CB | dong bien, nghich bien, don dieu, xet dau dao ham, bang bien thien | Monotonicity
# Định lý
Cho $f$ có đạo hàm trên khoảng $K$:
- $f'(x)>0$ (hoặc $\ge0$, bằng 0 tại hữu hạn điểm) trên $K$ ⇒ $f$ **đồng biến** trên $K$.
- $f'(x)<0$ (hoặc $\le0$, bằng 0 tại hữu hạn điểm) trên $K$ ⇒ $f$ **nghịch biến** trên $K$.
# Phương pháp
**Quy tắc xét tính đơn điệu:**
1. Tìm tập xác định.
2. Tính $f'(x)$, tìm các điểm $f'(x)=0$ hoặc $f'(x)$ không xác định.
3. Sắp xếp các điểm đó, lập **bảng biến thiên** (xét dấu $f'$).
4. Kết luận các khoảng đồng biến, nghịch biến.
# Ví dụ
? Xét tính đơn điệu của $y=x^3-3x^2+2$.
$y'=3x^2-6x=0\iff x=0$ hoặc $x=2$.
$y'>0$ trên $(-\infty;0)$ và $(2;+\infty)$: đồng biến; $y'<0$ trên $(0;2)$: nghịch biến.
? Tìm $m$ để $y=\dfrac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.
$y'=\dfrac{1-m}{(x+1)^2}>0\iff m<1$.
# Lỗi sai
- Viết "đồng biến trên $(-\infty;0)\cup(2;+\infty)$" — phải nói đồng biến trên **từng khoảng**.
- Kết luận khoảng đơn điệu chứa điểm hàm không xác định.
# Liên quan
GT10, GT14, GT17

@GT14 | Cực trị của hàm số | 12 | CB | cuc tri, cuc dai, cuc tieu, diem cuc tri, gia tri cuc tri, dao ham doi dau | Local extrema
# Khái niệm
$x_0$ là **điểm cực đại** nếu $f(x)<f(x_0)$ với mọi $x\ne x_0$ trong một khoảng chứa $x_0$; $f(x_0)$ là **giá trị cực đại** ($y_{CĐ}$). Tương tự cho cực tiểu. Điểm $M(x_0;f(x_0))$ là **điểm cực trị của đồ thị**.
# Định lý
- **Quy tắc 1:** nếu $f'$ **đổi dấu** từ $+$ sang $-$ khi qua $x_0$ thì $x_0$ là điểm cực đại; từ $-$ sang $+$ thì là cực tiểu.
- **Quy tắc 2:** $f'(x_0)=0$ và $f''(x_0)<0$ ⇒ cực đại; $f''(x_0)>0$ ⇒ cực tiểu.
# Hình
cuctri
# Ví dụ
? Tìm cực trị của $y=x^3-3x$.
$y'=3x^2-3=0\iff x=\pm1$. $y'$ đổi dấu $+\to-$ tại $x=-1$: cực đại $y_{CĐ}=2$; $-\to+$ tại $x=1$: cực tiểu $y_{CT}=-2$.
? Tìm $m$ để $y=x^3-3mx^2+3(m^2-1)x$ đạt cực đại tại $x=1$.
$y'(1)=3-6m+3m^2-3=0\iff m=0$ hoặc $m=2$. $y''=6x-6m$, $y''(1)=6-6m<0\iff m>1$ ⇒ $m=2$.
# Lỗi sai
- Cho rằng $f'(x_0)=0$ thì $x_0$ là cực trị (phản ví dụ $y=x^3$ tại 0).
- Nhầm điểm cực trị ($x_0$) với giá trị cực trị ($f(x_0)$) và điểm cực trị của đồ thị.
- Nhầm "cực đại" với "giá trị lớn nhất".
# Liên quan
GT13, GT15, GT11

@GT15 | Giá trị lớn nhất – nhỏ nhất của hàm số | 12 | CB | GTLN, GTNN, max min tren doan, bang bien thien, toi uu | Absolute maximum and minimum
# Khái niệm
$M=\max_Df$ nếu $f(x)\le M$ với mọi $x\in D$ và tồn tại $x_0\in D$ để $f(x_0)=M$. Tương tự cho $\min$.
# Phương pháp
**Trên đoạn $[a;b]$** (hàm liên tục):
1. Tìm các điểm $x_i\in(a;b)$ mà $f'(x_i)=0$ hoặc $f'$ không xác định.
2. Tính $f(a),\ f(b),\ f(x_i)$.
3. Số lớn nhất là $\max$, số nhỏ nhất là $\min$.
**Trên khoảng:** lập bảng biến thiên.
# Ví dụ
? Tìm GTLN, GTNN của $f(x)=x^3-3x+1$ trên $[0;2]$.
$f'(x)=3x^2-3=0\Rightarrow x=1\in[0;2]$. $f(0)=1,\ f(1)=-1,\ f(2)=3$.
$\max=3$ tại $x=2$; $\min=-1$ tại $x=1$.
? Tìm GTNN của $f(x)=x+\dfrac4x$ trên $(0;+\infty)$.
$f'(x)=1-\dfrac4{x^2}=0\Rightarrow x=2$; bảng biến thiên cho $\min f=f(2)=4$.
# Lỗi sai
- Lấy cả nghiệm $f'(x)=0$ nằm ngoài đoạn.
- Quên tính giá trị tại hai đầu mút.
# Liên quan
GT14, GT22, DS29

@GT16 | Đường tiệm cận của đồ thị | 12 | CB | tiem can dung, tiem can ngang, tiem can xien, asymptote | Asymptotes
# Khái niệm
- $x=x_0$ là **tiệm cận đứng** nếu ít nhất một trong các giới hạn $\lim_{x\to x_0^\pm}f(x)$ bằng $\pm\infty$.
- $y=y_0$ là **tiệm cận ngang** nếu $\lim_{x\to+\infty}f(x)=y_0$ hoặc $\lim_{x\to-\infty}f(x)=y_0$.
- $y=ax+b$ ($a\ne0$) là **tiệm cận xiên** nếu $\lim_{x\to\pm\infty}\left[f(x)-(ax+b)\right]=0$.
# Công thức
Hệ số tiệm cận xiên :: a=\lim_{x\to\pm\infty}\frac{f(x)}x,\qquad b=\lim_{x\to\pm\infty}\left[f(x)-ax\right]
# Hình
tiemcan
tiemcanxien
# Ví dụ
? Tìm tiệm cận của $y=\dfrac{x^2-x+1}{x-1}$.
$y=x+\dfrac1{x-1}$. Tiệm cận đứng $x=1$; tiệm cận xiên $y=x$ (vì $\dfrac1{x-1}\to0$).
? Đồ thị $y=\dfrac{x^2-1}{x-1}$ có tiệm cận đứng không?
$y=x+1$ với $x\ne1$; $\lim_{x\to1}y=2$ hữu hạn ⇒ **không** có tiệm cận đứng.
# Lỗi sai
- Lấy nghiệm của mẫu làm tiệm cận đứng mà không kiểm tra rút gọn được với tử.
# Liên quan
GT05, GT08, GT17

@GT17 | Khảo sát và vẽ đồ thị hàm số | 12 | CB | khao sat ham so, so do khao sat, bang bien thien, ve do thi | Curve sketching
# Phương pháp
**Sơ đồ khảo sát:**
1. **Tập xác định.**
2. **Sự biến thiên:** tính $y'$, tìm nghiệm; giới hạn tại vô cực, tiệm cận (nếu có); **bảng biến thiên**; kết luận đơn điệu, cực trị.
3. **Vẽ đồ thị:** giao với các trục, điểm đặc biệt, tâm đối xứng, tính đối xứng; vẽ đường cong trơn qua các điểm.
# Ghi nhớ
- Bậc ba: tâm đối xứng là điểm có $y''=0$.
- Phân thức $\dfrac{ax+b}{cx+d}$: tâm đối xứng là giao hai tiệm cận.
- Dấu hệ số $a$ quyết định "nhánh phải" đi lên hay đi xuống.
# Hình
cuctri
tiemcan
# Ví dụ
? Khảo sát $y=-x^3+3x^2-1$ (tóm tắt).
TXĐ $\R$. $y'=-3x^2+6x=0\iff x=0$ hoặc $x=2$.
Nghịch biến trên $(-\infty;0)$, $(2;+\infty)$; đồng biến trên $(0;2)$. Cực tiểu $(0;-1)$, cực đại $(2;3)$.
$y''=-6x+6=0\Rightarrow x=1$: tâm đối xứng $I(1;1)$. Giao Oy: $(0;-1)$.
# Công cụ
dothi
# Liên quan
GT13, GT14, GT16, GT18, BT16

@GT18 | Sự tương giao của các đồ thị | 12 | VD | tuong giao, so nghiem phuong trinh, giao diem do thi, bien luan bang do thi | Intersection of graphs
# Khái niệm
Số giao điểm của đồ thị $y=f(x)$ và $y=g(x)$ bằng **số nghiệm** của phương trình hoành độ giao điểm $f(x)=g(x)$.
# Phương pháp
- **Biện luận số nghiệm** $f(x)=m$: số giao điểm của đồ thị $y=f(x)$ với đường thẳng **nằm ngang** $y=m$ — đọc từ bảng biến thiên.
- Đường thẳng cắt đồ thị bậc ba tại 3 điểm: phương trình hoành độ có 3 nghiệm phân biệt (thường nhẩm một nghiệm, còn lại tam thức có 2 nghiệm phân biệt khác nghiệm đó).
# Ví dụ
? Tìm $m$ để $x^3-3x=m$ có ba nghiệm phân biệt.
$y=x^3-3x$ có $y_{CĐ}=2,\ y_{CT}=-2$. Đường $y=m$ cắt đồ thị tại 3 điểm ⇔ $-2<m<2$.
? Tìm giao điểm của $y=x^2-2x$ và $y=x-2$.
$x^2-2x=x-2\iff x^2-3x+2=0\iff x=1$ hoặc $x=2$. Giao điểm $(1;-1)$, $(2;0)$.
# Hình
cuctri
# Liên quan
GT17, GT14

@GT23 | Đọc bảng biến thiên và đồ thị của đạo hàm | 12 | VD | do thi f', bang xet dau dao ham, doc bang bien thien, nghiem boi, so diem cuc tri | Reading the derivative's graph and variation table
# Khái niệm
Đề thi thường **không cho công thức** của $f$ mà cho bảng xét dấu $f'(x)$, bảng biến thiên của $f$ hoặc đồ thị $y=f'(x)$, rồi hỏi về tính đơn điệu, cực trị, giá trị lớn nhất – nhỏ nhất hay số nghiệm.
# Phương pháp
- Đồ thị $y=f'(x)$ nằm **phía trên** trục $Ox$ trên khoảng nào thì $f$ **đồng biến** trên khoảng đó; nằm phía dưới thì $f$ nghịch biến.
- Điểm cực trị của $f$ là điểm mà $f'$ **đổi dấu** (đồ thị $f'$ cắt xuyên qua $Ox$). Điểm đồ thị $f'$ chỉ **tiếp xúc** $Ox$ không phải cực trị.
- $f'$ đổi dấu từ $+$ sang $-$: **cực đại**; từ $-$ sang $+$: **cực tiểu**.
- Cho $f'(x)$ dạng tích: nghiệm **bội lẻ** làm $f'$ đổi dấu, nghiệm **bội chẵn** thì không.
- So sánh $f(a)$, $f(b)$ khi chỉ có đồ thị $f'$: dùng $f(b)-f(a)=\displaystyle\int_a^bf'(x)\,dx$ (so diện tích phần trên và dưới trục).
- Số nghiệm của $f(x)=m$: kẻ đường ngang $y=m$ trên bảng biến thiên, đếm số giao điểm.
# Công thức
Dấu đạo hàm và đơn điệu :: f'(x)>0\ \forall x\in(a;b)\Rightarrow f\ \text{đồng biến trên }(a;b)
Chênh lệch giá trị :: f(b)-f(a)=\int_a^bf'(x)\,dx
# Ví dụ
? Cho $f'(x)=x(x-1)^2(x+2)$. Hàm số $f$ có bao nhiêu điểm cực trị?
$x=0$, $x=-2$ là nghiệm đơn (đổi dấu); $x=1$ là nghiệm kép (không đổi dấu). Vậy $f$ có **2** điểm cực trị.
? Cho $f'(x)=(x^2-1)(x-2)^3$. Hàm số $f$ nghịch biến trên những khoảng nào?
Xét dấu: $f'<0$ trên $(-\infty;-1)$ và $(1;2)$; $f'>0$ trên $(-1;1)$ và $(2;+\infty)$. Vậy $f$ nghịch biến trên $(-\infty;-1)$ và $(1;2)$.
? Bảng xét dấu: $f'(x)<0$ trên $(-\infty;-1)$, $f'(x)>0$ trên $(-1;3)$, $f'(x)<0$ trên $(3;+\infty)$. Tìm điểm cực đại, cực tiểu của $f$.
$f'$ đổi dấu từ $-$ sang $+$ tại $x=-1$: cực tiểu. Đổi từ $+$ sang $-$ tại $x=3$: cực đại.
? Hàm bậc ba $f$ có cực đại $f(-1)=4$, cực tiểu $f(1)=0$ và $\lim_{x\to+\infty}f(x)=+\infty$. Tìm $m$ để $f(x)=m$ có ba nghiệm phân biệt.
Đường $y=m$ cắt đồ thị tại 3 điểm khi nằm giữa hai giá trị cực trị: $0<m<4$.
# Lỗi sai
- Đọc đồ thị của $f'$ như đồ thị của $f$ (ví dụ thấy đồ thị đi lên lại kết luận $f$ đồng biến).
- Thấy $f'(x_0)=0$ là kết luận ngay $x_0$ là điểm cực trị.
- Đếm cả nghiệm bội chẵn của $f'$ khi đếm số cực trị.
# Liên quan
GT13, GT14, GT17, GT18, GT24

@GT24 | Bài toán chứa tham số m: đơn điệu, cực trị | 12 | VD | tham so m, dong bien tren R, co hai cuc tri, ba cuc tri, ham bac ba, ham trung phuong | Parameter problems: monotonicity and extrema
# Khái niệm
Các câu hỏi "tìm $m$ để hàm số đồng biến / nghịch biến / có cực trị" đều đưa về điều kiện về **dấu của đạo hàm** $y'$.
# Công thức
Bậc ba đồng biến trên R :: y=ax^3+bx^2+cx+d\ \text{đồng biến trên }\R\iff a>0,\ b^2-3ac\le0
Bậc ba có hai cực trị :: b^2-3ac>0\quad(a\ne0)
Phân thức bậc nhất / bậc nhất :: y=\frac{ax+b}{cx+d}\ \text{đồng biến trên từng khoảng xác định}\iff ad-bc>0
Trùng phương :: y=ax^4+bx^2+c\ \text{có ba cực trị}\iff ab<0;\quad\text{một cực trị}\iff ab\ge0
# Phương pháp
- Đơn điệu trên cả $\R$: dùng điều kiện của tam thức $y'$ (hệ số $a$ và biệt thức).
- Đơn điệu trên một khoảng $K$: **cô lập** $m$, đưa về $m\ge g(x)$ hoặc $m\le g(x)$ với mọi $x\in K$, rồi so sánh với giá trị lớn nhất / nhỏ nhất của $g$ trên $K$.
- Hệ số của $x^3$ (hoặc $x^4$) chứa $m$: phải xét riêng trường hợp hệ số bằng $0$.
# Ví dụ
? Tìm $m$ để $y=x^3-3x^2+mx+1$ đồng biến trên $\R$.
$y'=3x^2-6x+m\ge0$ với mọi $x$ $\iff\Delta'=9-3m\le0\iff m\ge3$.
? Tìm $m$ để $y=\dfrac{x+m}{x+1}$ đồng biến trên từng khoảng xác định.
$ad-bc=1\cdot1-m\cdot1=1-m>0\iff m<1$.
? Tìm $m$ để $y=x^4-2mx^2+3$ có ba điểm cực trị.
$ab=1\cdot(-2m)<0\iff m>0$.
? Tìm $m$ để $y=x^3-3x^2-mx+2$ đồng biến trên $(0;+\infty)$.
$y'=3x^2-6x-m\ge0$ với mọi $x>0$ $\iff m\le3x^2-6x$ với mọi $x>0$. Hàm $g(x)=3x^2-6x$ nhỏ nhất bằng $-3$ tại $x=1$, nên $m\le-3$.
# Lỗi sai
- Đồng biến trên $\R$ lại đòi $y'>0$ (phải là $y'\ge0$, dấu bằng chỉ xảy ra tại hữu hạn điểm).
- Với hàm phân thức lại cho $ad-bc\ge0$: khi $ad-bc=0$ hàm số là hằng.
- Quên trường hợp hệ số cao nhất chứa $m$ bằng $0$.
# Liên quan
GT13, GT14, GT04, GT05, GT23

@@ Nguyên hàm – Tích phân
@GT19 | Nguyên hàm | 12 | CB | nguyen ham, bang nguyen ham, ho nguyen ham, tich phan bat dinh, F'(x)=f(x) | Antiderivative
# Khái niệm
$F$ là **nguyên hàm** của $f$ trên $K$ nếu $F'(x)=f(x)$ với mọi $x\in K$. Mọi nguyên hàm có dạng $F(x)+C$; kí hiệu $\displaystyle\int f(x)\,dx=F(x)+C$.
# Công thức
Lũy thừa :: \int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\quad(\alpha\ne-1)
Nghịch đảo :: \int\frac1x\,dx=\ln|x|+C
Mũ :: \int e^xdx=e^x+C,\qquad\int a^xdx=\frac{a^x}{\ln a}+C
Lượng giác :: \int\cos x\,dx=\sin x+C,\qquad\int\sin x\,dx=-\cos x+C
Lượng giác (tiếp) :: \int\frac{dx}{\cos^2x}=\tan x+C,\qquad\int\frac{dx}{\sin^2x}=-\cot x+C
Tính chất :: \int kf(x)dx=k\int f(x)dx,\quad\int[f\pm g]dx=\int f\,dx\pm\int g\,dx
Mở rộng (ax + b) :: \int(ax+b)^\alpha dx=\frac{(ax+b)^{\alpha+1}}{a(\alpha+1)}+C,\qquad\int e^{ax+b}dx=\frac1ae^{ax+b}+C
> Chương trình 2018 chỉ yêu cầu nguyên hàm từ bảng và tính chất; phương pháp **đổi biến**, **từng phần** là mở rộng.
# Ví dụ
? Tìm $\displaystyle\int(3x^2-4x+1)\,dx$.
$=x^3-2x^2+x+C$.
? Tìm $\displaystyle\int\left(\sqrt x+\dfrac2x\right)dx$ với $x>0$.
$=\dfrac23x\sqrt x+2\ln x+C$.
? Tìm nguyên hàm $F$ của $f(x)=e^x+\cos x$ thỏa $F(0)=3$.
$F(x)=e^x+\sin x+C$; $F(0)=1+C=3\Rightarrow C=2$.
# Lỗi sai
- Quên hằng số $C$.
- $\displaystyle\int\sin x\,dx=\cos x$ (thiếu dấu "−").
- $\displaystyle\int\frac1x\,dx=\ln x$ khi chưa biết $x>0$ (đúng là $\ln|x|$).
# Liên quan
GT10, GT20, BT12

@GT25 | Phương pháp đổi biến số và tích phân từng phần | 12 | NC | doi bien so, tich phan tung phan, nguyen ham tung phan, dat u dv, nhat lo nhi da | Substitution and integration by parts
# Khái niệm
Sách Kết nối tri thức lớp 12 chỉ yêu cầu tìm nguyên hàm, tích phân bằng **bảng nguyên hàm cơ bản**. Hai phương pháp dưới đây là **mở rộng**, hay gặp ở đề đánh giá năng lực và bài nâng cao.
# Công thức
Đổi biến số :: \int_a^bf\big(u(x)\big)u'(x)\,dx=\int_{u(a)}^{u(b)}f(t)\,dt
Từng phần (tích phân) :: \int_a^bu\,dv=uv\Big|_a^b-\int_a^bv\,du
Từng phần (nguyên hàm) :: \int u\,dv=uv-\int v\,du
# Phương pháp
- **Đổi biến**: khi thấy cả biểu thức $u(x)$ lẫn đạo hàm $u'(x)$ trong biểu thức dưới dấu tích phân, đặt $t=u(x)$, $dt=u'(x)\,dx$ và **đổi cận**.
- **Từng phần**: dùng cho tích "đa thức × mũ", "đa thức × lượng giác", "đa thức × lôgarit".
- Thứ tự ưu tiên chọn $u$: **"Nhất lô, nhì đa, tam lượng, tứ mũ"** (lôgarit → đa thức → lượng giác → mũ); phần còn lại là $dv$.
# Ví dụ
? Tính $\displaystyle\int_0^12x(x^2+1)^3\,dx$.
Đặt $t=x^2+1$, $dt=2x\,dx$; cận $0\to1$ thành $1\to2$. $\displaystyle\int_1^2t^3\,dt=\dfrac{t^4}4\Big|_1^2=\dfrac{15}4$.
? Tính $\displaystyle\int_0^1xe^x\,dx$.
Đặt $u=x$, $dv=e^xdx$: $=xe^x\Big|_0^1-\displaystyle\int_0^1e^xdx=e-(e-1)=1$.
? Tính $\displaystyle\int_1^e\ln x\,dx$.
Đặt $u=\ln x$, $dv=dx$: $=x\ln x\Big|_1^e-\displaystyle\int_1^edx=e-(e-1)=1$.
? Tìm $\displaystyle\int x\cos x\,dx$.
Đặt $u=x$, $dv=\cos x\,dx$: $=x\sin x-\displaystyle\int\sin x\,dx=x\sin x+\cos x+C$.
# Lỗi sai
- Đổi biến nhưng **quên đổi cận** (hoặc đổi cận rồi lại thay $x$ trở lại).
- Chọn $u$ ngược (ví dụ $u=e^x$, $dv=x\,dx$) làm tích phân mới khó hơn.
# Liên quan
GT19, GT20, BT12

@GT20 | Tích phân | 12 | CB | tich phan, cong thuc Newton-Leibniz, tinh chat tich phan, doi bien, tung phan | Definite integral
# Khái niệm
Nếu $F$ là một nguyên hàm của $f$ liên tục trên $[a;b]$ thì $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$ (công thức **Newton – Leibniz**).
**Ý nghĩa hình học:** với $f\ge0$, tích phân là diện tích hình thang cong giới hạn bởi đồ thị, trục Ox và hai đường $x=a$, $x=b$.
# Công thức
Newton – Leibniz :: \int_a^bf(x)\,dx=F(x)\Big|_a^b=F(b)-F(a)
Đảo cận :: \int_a^bf(x)dx=-\int_b^af(x)dx,\qquad\int_a^af(x)dx=0
Chèn cận :: \int_a^bf\,dx=\int_a^cf\,dx+\int_c^bf\,dx
Tuyến tính :: \int_a^b[kf\pm g]dx=k\int_a^bf\,dx\pm\int_a^bg\,dx
Từng phần (mở rộng) :: \int_a^bu\,dv=uv\Big|_a^b-\int_a^bv\,du
# Hình
dientichtp
# Ví dụ
? Tính $\displaystyle\int_1^2(2x+1)\,dx$.
$=\left(x^2+x\right)\Big|_1^2=6-2=4$.
? Tính $\displaystyle\int_0^{\pi/2}\cos x\,dx$.
$=\sin x\Big|_0^{\pi/2}=1$.
? Biết $\displaystyle\int_0^3f(x)dx=5$, $\displaystyle\int_0^3g(x)dx=2$. Tính $\displaystyle\int_0^3[2f(x)-3g(x)]dx$.
$=2\cdot5-3\cdot2=4$.
# Lỗi sai
- Tính $F(a)-F(b)$ (ngược thứ tự).
- Tích phân của tích bằng tích các tích phân (sai).
# Liên quan
GT19, GT21, BT12

@GT26 | Tích phân hàm chứa dấu giá trị tuyệt đối, hàm từng khúc | 12 | VD | tich phan tri tuyet doi, ham tung khuc, ham cho boi nhieu cong thuc, tach can | Integrals of absolute values and piecewise functions
# Khái niệm
Không có công thức nguyên hàm trực tiếp cho $|f(x)|$ hay cho hàm số được cho bởi nhiều công thức: phải **tách đoạn** tại những điểm đổi công thức rồi dùng tính chất chèn cận.
# Công thức
Chèn cận :: \int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx
Trị tuyệt đối (f ≥ 0 trên [a;c], f ≤ 0 trên [c;b]) :: \int_a^b|f(x)|\,dx=\int_a^cf(x)\,dx-\int_c^bf(x)\,dx
# Phương pháp
- Giải $f(x)=0$ trên $[a;b]$, lập bảng xét dấu, bỏ dấu giá trị tuyệt đối trên từng đoạn.
- Hàm từng khúc: tách cận tại điểm nối, mỗi đoạn dùng đúng công thức của đoạn đó.
- Nếu $f$ không đổi dấu trên $[a;b]$ thì $\displaystyle\int_a^b|f(x)|\,dx=\left|\int_a^bf(x)\,dx\right|$.
# Ví dụ
? Tính $\displaystyle\int_0^3|x-1|\,dx$.
$=\displaystyle\int_0^1(1-x)\,dx+\int_1^3(x-1)\,dx=\dfrac12+2=\dfrac52$.
? Tính $\displaystyle\int_{-1}^2|x^2-1|\,dx$.
$x^2-1\le0$ trên $[-1;1]$, $\ge0$ trên $[1;2]$: $=\displaystyle\int_{-1}^1(1-x^2)\,dx+\int_1^2(x^2-1)\,dx=\dfrac43+\dfrac43=\dfrac83$.
? Cho $f(x)=x^2$ khi $x\le1$ và $f(x)=2x-1$ khi $x>1$. Tính $\displaystyle\int_0^2f(x)\,dx$.
$=\displaystyle\int_0^1x^2\,dx+\int_1^2(2x-1)\,dx=\dfrac13+2=\dfrac73$.
# Lỗi sai
- Viết $\displaystyle\int_a^b|f(x)|\,dx=\left|\int_a^bf(x)\,dx\right|$ khi $f$ đổi dấu trên $[a;b]$.
- Tách cận nhưng dùng nhầm công thức của đoạn bên cạnh.
# Liên quan
GT20, GT21, DS24

@GT21 | Ứng dụng tích phân: diện tích, thể tích | 12 | CB | dien tich hinh phang, the tich khoi tron xoay, quang duong, tich phan ung dung | Area and volume by integration
# Công thức
Diện tích giữa đồ thị và Ox :: S=\int_a^b|f(x)|\,dx
Diện tích giữa hai đồ thị :: S=\int_a^b|f(x)-g(x)|\,dx
Thể tích khối tròn xoay quanh Ox :: V=\pi\int_a^bf^2(x)\,dx
Thể tích theo thiết diện S(x) :: V=\int_a^bS(x)\,dx
Quãng đường từ vận tốc :: s=\int_{t_1}^{t_2}v(t)\,dt
# Hình
dientichtp: x^2-4x+5 | 1,4 | Diện tích hình phẳng giới hạn bởi $y=f(x)$, Ox, $x=a$, $x=b$
# Ví dụ
? Tính diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=x$.
Giao điểm $x=0,\ x=1$. $S=\displaystyle\int_0^1(x-x^2)dx=\dfrac12-\dfrac13=\dfrac16$.
? Tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y=\sqrt x$, Ox, $x=0$, $x=4$ quanh Ox.
$V=\pi\displaystyle\int_0^4x\,dx=\pi\cdot\dfrac{x^2}2\Big|_0^4=8\pi$.
? Một xe có vận tốc $v(t)=3t^2+2$ (m/s). Tính quãng đường đi được từ giây thứ 1 đến giây thứ 3.
$s=\displaystyle\int_1^3(3t^2+2)dt=(t^3+2t)\Big|_1^3=33-3=30$ m.
# Lỗi sai
- Bỏ dấu trị tuyệt đối khi hàm đổi dấu trên đoạn, làm diện tích bị "triệt tiêu".
- Thể tích khối tròn xoay quên $\pi$ hoặc quên bình phương $f$.
# Liên quan
GT20, KH09

@GT22 | Bài toán tối ưu bằng đạo hàm | 12 | VD | toi uu, ung dung dao ham, chi phi nho nhat, loi nhuan lon nhat, dien tich lon nhat, the tich lon nhat | Optimization problems
# Phương pháp
1. Chọn ẩn $x$ (đại lượng thay đổi), đặt điều kiện cho $x$.
2. Biểu diễn đại lượng cần tối ưu thành hàm số $f(x)$.
3. Tìm GTLN/GTNN của $f$ trên miền điều kiện bằng đạo hàm và bảng biến thiên.
4. Trả lời theo yêu cầu thực tế.
# Ví dụ
? Từ tấm tôn hình vuông cạnh 12 cm, cắt ở 4 góc 4 hình vuông cạnh $x$ rồi gấp thành hộp không nắp. Tìm $x$ để hộp có thể tích lớn nhất.
$V(x)=x(12-2x)^2$, $0<x<6$. $V'=(12-2x)(12-6x)=0\Rightarrow x=2$.
$V(2)=2\cdot64=128$ cm³ là lớn nhất.
? Rào một mảnh vườn hình chữ nhật dựa vào bức tường (không rào cạnh tường) bằng 40 m lưới. Tìm diện tích lớn nhất.
Gọi cạnh vuông góc tường là $x$: $S=x(40-2x)$, $0<x<20$. $S'=40-4x=0\Rightarrow x=10$, $S_{\max}=200$ m².
# Liên quan
GT15, TT13, TT14
`);
