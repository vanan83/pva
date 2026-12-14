/* Chuyên đề ĐẠI SỐ — DS15–DS23, DS25–DS37, DS41–DS44 */
BK.nap('ds', String.raw`
@@ Đa thức và biểu thức
@DS15 | Đơn thức | 7,8 | CB | don thuc, bac cua don thuc, he so, phan bien, don thuc dong dang, thu gon | Monomial
# Khái niệm
**Đơn thức** là biểu thức đại số chỉ gồm một số, một biến, hoặc một tích giữa các số và các biến. Ví dụ: $5$; $x$; $-3x^2y$; $\dfrac12xy^3z$.
Đơn thức **thu gọn** gồm hệ số (phần số) viết trước và phần biến (mỗi biến chỉ xuất hiện một lần với số mũ nguyên dương).
**Bậc** của đơn thức (hệ số khác 0) là tổng số mũ của các biến. Số khác 0 là đơn thức bậc 0; số 0 là đơn thức không có bậc.
Hai đơn thức **đồng dạng** có hệ số khác 0 và cùng phần biến.
# Công thức
Nhân hai đơn thức :: (ax^my^n)(bx^py^q)=ab\,x^{m+p}y^{n+q}
Cộng đơn thức đồng dạng :: ax^my^n+bx^my^n=(a+b)x^my^n
Chia đơn thức (khi chia hết) :: ax^m:bx^n=\frac ab x^{m-n}\quad(m\ge n,\ b\ne0)
# Ví dụ
? Thu gọn và tìm bậc của $A=-2x^2y\cdot\dfrac34xy^3$.
$A=\left(-2\cdot\dfrac34\right)x^{2+1}y^{1+3}=-\dfrac32x^3y^4$. Hệ số $-\dfrac32$, bậc $3+4=7$.
? Tính $5x^2y-3x^2y+\dfrac12x^2y$.
$=\left(5-3+\dfrac12\right)x^2y=\dfrac52x^2y$.
# Lỗi sai
- Cộng hai đơn thức không đồng dạng: $2x^2+3x\ne5x^3$.
- Tính bậc bằng cách lấy số mũ lớn nhất thay vì tổng các số mũ.
- Coi hệ số là một phần của bậc.
# Liên quan
DS16, DS12

@DS16 | Đa thức | 7,8 | CB | da thuc, bac cua da thuc, cong tru nhan chia da thuc, chia da thuc mot bien, nghiem cua da thuc | Polynomial
# Khái niệm
**Đa thức** là tổng của những đơn thức; mỗi đơn thức là một **hạng tử**. Bậc của đa thức (đã thu gọn) là bậc cao nhất của các hạng tử.
Đa thức một biến (lớp 7) thường sắp xếp theo lũy thừa giảm dần: $P(x)=a_nx^n+\dots+a_1x+a_0$; $a_n$ là hệ số cao nhất, $a_0$ là hệ số tự do.
$x=a$ là **nghiệm** của $P(x)$ nếu $P(a)=0$.
# Công thức
Nhân đơn thức với đa thức :: A(B+C)=AB+AC
Nhân hai đa thức :: (A+B)(C+D)=AC+AD+BC+BD
Phép chia có dư :: A=B\cdot Q+R,\quad \deg R<\deg B
# Quy tắc
**Chia đa thức một biến (đặt tính):** chia hạng tử bậc cao nhất của bị chia cho hạng tử bậc cao nhất của chia → nhân ngược lại → trừ → lặp lại tới khi dư có bậc nhỏ hơn bậc của đa thức chia.
# Ví dụ
? Cho $P(x)=2x^3-x^2+3x-5$, $Q(x)=-x^3+4x^2-3x+1$. Tính $P+Q$ và $P-Q$.
$P+Q=x^3+3x^2-4$. $P-Q=3x^3-5x^2+6x-6$.
? Tính $(2x-3)(x^2+x-1)$.
$=2x^3+2x^2-2x-3x^2-3x+3=2x^3-x^2-5x+3$.
? Chia $2x^3-3x^2+4x-5$ cho $x-1$.
$2x^3:x=2x^2$; trừ $2x^3-2x^2$ được $-x^2+4x$; $-x^2:x=-x$; trừ được $3x-5$; $3x:x=3$; trừ được $-2$.
Thương $2x^2-x+3$, dư $-2$. Kiểm tra: $P(1)=2-3+4-5=-2$ ✓ (định lý Bézout).
# Lỗi sai
- Trừ đa thức mà không đổi dấu toàn bộ đa thức bị trừ.
- Nhân hai đa thức bỏ sót tích.
- Quên viết hạng tử khuyết (hệ số 0) khi đặt tính chia.
# Liên quan
DS15, DS17, DS18

@DS17 | Hằng đẳng thức đáng nhớ | 8 | CB | hang dang thuc, binh phuong mot tong, hieu hai binh phuong, lap phuong, tong hai lap phuong | Algebraic identities
# Khái niệm
Hằng đẳng thức là đẳng thức đúng với **mọi** giá trị của biến. Bảy hằng đẳng thức đáng nhớ giúp khai triển nhanh, tính nhẩm và phân tích đa thức thành nhân tử.
# Công thức
1. Bình phương một tổng :: (A+B)^2=A^2+2AB+B^2
2. Bình phương một hiệu :: (A-B)^2=A^2-2AB+B^2
3. Hiệu hai bình phương :: A^2-B^2=(A-B)(A+B)
4. Lập phương một tổng :: (A+B)^3=A^3+3A^2B+3AB^2+B^3
5. Lập phương một hiệu :: (A-B)^3=A^3-3A^2B+3AB^2-B^3
6. Tổng hai lập phương :: A^3+B^3=(A+B)(A^2-AB+B^2)
7. Hiệu hai lập phương :: A^3-B^3=(A-B)(A^2+AB+B^2)
Mở rộng :: (A+B+C)^2=A^2+B^2+C^2+2AB+2BC+2CA
Hệ quả :: (A+B)^2-(A-B)^2=4AB,\quad A^3+B^3=(A+B)^3-3AB(A+B)
# Hình
pytago | Ý nghĩa hình học của $(a+b)^2$: hình vuông cạnh $a+b$ gồm hai hình vuông $a^2,b^2$ và hai hình chữ nhật $ab$ — xem thêm định lý Pythagore
# Ví dụ
? Tính nhanh $102^2$ và $99\cdot101$.
$102^2=(100+2)^2=10000+400+4=10404$.
$99\cdot101=(100-1)(100+1)=10000-1=9999$.
? Khai triển $(2x-3y)^2$.
$=(2x)^2-2\cdot2x\cdot3y+(3y)^2=4x^2-12xy+9y^2$.
? Viết $x^3+8$ thành tích.
$x^3+2^3=(x+2)(x^2-2x+4)$.
? Chứng minh $x^2-6x+10>0$ với mọi $x$.
$x^2-6x+10=(x-3)^2+1\ge1>0$.
# Dạng bài
- Khai triển; viết biểu thức dạng bình phương, lập phương.
- Tính nhanh, tính giá trị biểu thức.
- Chứng minh biểu thức luôn dương/âm, tìm GTNN, GTLN bằng cách thêm bớt để có bình phương.
- Phân tích đa thức thành nhân tử (dùng chiều ngược).
# Lỗi sai
- $(a+b)^2=a^2+b^2$ (thiếu $2ab$) — lỗi phổ biến nhất.
- $(2x)^2=2x^2$ (phải là $4x^2$).
- Nhầm $A^3+B^3$ với $(A+B)^3$; nhầm dấu trong ngoặc thứ hai của tổng/hiệu hai lập phương.
# Ghi nhớ
Tổng/hiệu hai lập phương: ngoặc nhỏ **cùng dấu**, ngoặc lớn có hạng tử giữa **trái dấu** — "cùng – trái – dương".
# Liên quan
DS18, DS16, BT08

@DS18 | Phân tích đa thức thành nhân tử | 8 | CB | phan tich nhan tu, dat nhan tu chung, nhom hang tu, dung hang dang thuc, tach hang tu | Factoring
# Khái niệm
Phân tích đa thức thành nhân tử là biến đổi đa thức thành **tích** của những đa thức.
# Phương pháp
1. **Đặt nhân tử chung:** $AB+AC=A(B+C)$.
2. **Dùng hằng đẳng thức** (chiều ngược).
3. **Nhóm hạng tử:** nhóm hợp lí để xuất hiện nhân tử chung hoặc hằng đẳng thức.
4. **Tách hạng tử** (tam thức $ax^2+bx+c$): tách $bx=b_1x+b_2x$ với $b_1b_2=ac$, $b_1+b_2=b$.
5. **Thêm bớt** cùng một hạng tử (nâng cao), ví dụ $x^4+4=(x^2+2)^2-(2x)^2$.
6. **Nhẩm nghiệm:** nếu $P(a)=0$ thì $P(x)$ có nhân tử $(x-a)$.
# Công thức
Tam thức có hai nghiệm :: ax^2+bx+c=a(x-x_1)(x-x_2)
# Ví dụ
? Phân tích $x^3-4x$.
$=x(x^2-4)=x(x-2)(x+2)$.
? Phân tích $x^2-2xy+y^2-9$.
$=(x-y)^2-3^2=(x-y-3)(x-y+3)$.
? Phân tích $x^2-5x+6$.
Tách $-5x=-2x-3x$: $x^2-2x-3x+6=x(x-2)-3(x-2)=(x-2)(x-3)$.
? Phân tích $x^3-3x+2$.
Nhẩm thấy $x=1$ là nghiệm: $x^3-3x+2=(x-1)(x^2+x-2)=(x-1)^2(x+2)$.
# Dạng bài
- Phân tích rồi tính nhanh giá trị biểu thức.
- Giải phương trình $A(x)\cdot B(x)=0$ sau khi phân tích.
- Rút gọn phân thức, chứng minh chia hết.
# Lỗi sai
- Đặt nhân tử chung chưa triệt để: $4x^2-8x=2(2x^2-4x)$ chưa xong, phải là $4x(x-2)$.
- Đổi dấu khi nhóm: $-x-y=-(x+y)$, không phải $-(x-y)$.
- Dừng lại khi còn nhân tử phân tích tiếp được.
# Liên quan
DS17, DS19, DS20

@DS19 | Phân thức đại số | 8 | CB | phan thuc, dieu kien xac dinh, rut gon phan thuc, quy dong, cong tru nhan chia phan thuc | Rational expressions
# Khái niệm
**Phân thức đại số** có dạng $\dfrac AB$, trong đó $A,B$ là đa thức, $B\ne0$. **Điều kiện xác định**: mẫu khác 0.
Hai phân thức bằng nhau: $\dfrac AB=\dfrac CD\iff AD=BC$.
# Công thức
Tính chất cơ bản :: \frac AB=\frac{A\cdot M}{B\cdot M}=\frac{A:N}{B:N}
Quy tắc đổi dấu :: \frac AB=\frac{-A}{-B},\quad -\frac AB=\frac{-A}{B}=\frac{A}{-B}
Cộng :: \frac AB+\frac CD=\frac{AD+BC}{BD}
Nhân :: \frac AB\cdot\frac CD=\frac{AC}{BD}
Chia :: \frac AB:\frac CD=\frac AB\cdot\frac DC\quad\left(\frac CD\ne0\right)
# Quy tắc
**Rút gọn:** phân tích tử và mẫu thành nhân tử → chia cả tử và mẫu cho nhân tử chung.
**Quy đồng mẫu:** phân tích các mẫu thành nhân tử → mẫu chung gồm mọi nhân tử với số mũ cao nhất → tìm nhân tử phụ.
# Ví dụ
? Rút gọn $\dfrac{x^2-9}{x^2+3x}$.
ĐKXĐ: $x\ne0,\ x\ne-3$. $\dfrac{(x-3)(x+3)}{x(x+3)}=\dfrac{x-3}{x}$.
? Tính $\dfrac{1}{x-2}-\dfrac{4}{x^2-4}$.
Mẫu chung $(x-2)(x+2)$: $\dfrac{x+2-4}{(x-2)(x+2)}=\dfrac{x-2}{(x-2)(x+2)}=\dfrac1{x+2}$ ($x\ne\pm2$).
# Lỗi sai
- Rút gọn từng hạng tử: $\dfrac{x+3}{x+5}\ne\dfrac35$. Chỉ rút gọn được **nhân tử**, không rút gọn được **hạng tử**.
- Quên ghi điều kiện xác định, hoặc tìm $x$ xong không đối chiếu.
# Liên quan
DS07, DS18, DS20

@@ Phương trình và hệ phương trình
@DS20 | Phương trình bậc nhất một ẩn và phương trình quy về bậc nhất | 8,9 | CB | phuong trinh bac nhat, ax+b=0, chuyen ve, phuong trinh tich, phuong trinh chua an o mau | Linear equation
# Khái niệm
Phương trình bậc nhất một ẩn có dạng $ax+b=0$ với $a\ne0$ (lớp 8).
Phương trình quy về bậc nhất (lớp 9): **phương trình tích** $A\cdot B=0$ và **phương trình chứa ẩn ở mẫu**.
# Công thức
Nghiệm :: ax+b=0\ (a\ne0)\iff x=-\frac ba
Phương trình tích :: A(x)\cdot B(x)=0\iff A(x)=0\ \text{hoặc}\ B(x)=0
# Quy tắc
- **Chuyển vế:** chuyển một hạng tử sang vế kia thì đổi dấu.
- **Nhân (chia):** nhân hoặc chia hai vế với cùng một số khác 0.
**Giải phương trình chứa ẩn ở mẫu (4 bước):** 1) Tìm ĐKXĐ; 2) Quy đồng rồi khử mẫu; 3) Giải phương trình nhận được; 4) Đối chiếu ĐKXĐ, kết luận.
# Ví dụ
? Giải $3(x-2)-5=2x+1$.
$3x-6-5=2x+1\Rightarrow x=12$.
? Giải $(2x-1)(x+3)=0$.
$2x-1=0\Rightarrow x=\dfrac12$ hoặc $x+3=0\Rightarrow x=-3$.
? Giải $\dfrac{x+1}{x-2}-\dfrac{3}{x}=\dfrac{6}{x(x-2)}$.
ĐKXĐ $x\ne0,\ x\ne2$. Nhân $x(x-2)$: $x(x+1)-3(x-2)=6\iff x^2-2x=0\iff x=0$ hoặc $x=2$.
Cả hai đều vi phạm ĐKXĐ ⇒ phương trình **vô nghiệm**.
# Dạng bài
- Giải phương trình; giải bài toán bằng cách lập phương trình (chuyển động, năng suất, tuổi… — xem chuyên đề Toán thực tế).
- Biện luận $ax=b$: $a\ne0$ nghiệm duy nhất; $a=0,b=0$ vô số nghiệm; $a=0,b\ne0$ vô nghiệm.
# Lỗi sai
- Chia hai vế cho biểu thức chứa ẩn làm mất nghiệm: $x^2=x\Rightarrow x=1$ (thiếu $x=0$).
- Quên đối chiếu điều kiện ở phương trình chứa ẩn ở mẫu.
# Liên quan
DS21, DS25, TT01

@DS21 | Phương trình bậc hai một ẩn | 9 | CB | phuong trinh bac hai, delta, biet thuc, delta phay, cong thuc nghiem, nghiem kep, nham nghiem | Quadratic equation
# Khái niệm
Phương trình bậc hai một ẩn có dạng $ax^2+bx+c=0$ với $a\ne0$. Biệt thức $\Delta=b^2-4ac$ quyết định số nghiệm.
# Công thức
Biệt thức :: \Delta=b^2-4ac
Δ > 0: hai nghiệm phân biệt :: x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a}
Δ = 0: nghiệm kép :: x_1=x_2=-\frac b{2a}
Δ < 0 :: \text{phương trình vô nghiệm}
Công thức thu gọn (b = 2b′) :: \Delta'=b'^2-ac,\quad x_{1,2}=\frac{-b'\pm\sqrt{\Delta'}}{a}
# Tính chất
- **Nhẩm nghiệm:** nếu $a+b+c=0$ thì $x_1=1,\ x_2=\dfrac ca$; nếu $a-b+c=0$ thì $x_1=-1,\ x_2=-\dfrac ca$.
- Nếu $ac<0$ thì phương trình luôn có hai nghiệm trái dấu.
- Phương trình khuyết: $ax^2+bx=0\iff x(ax+b)=0$; $ax^2+c=0\iff x^2=-\dfrac ca$.
# Hình
parabol | Nghiệm của $ax^2+bx+c=0$ là hoành độ giao điểm của parabol $y=ax^2+bx+c$ với trục Ox
# Ví dụ
? Giải $2x^2-7x+3=0$.
$\Delta=49-24=25>0$, $\sqrt\Delta=5$. $x_1=\dfrac{7+5}{4}=3$, $x_2=\dfrac{7-5}4=\dfrac12$.
? Giải $x^2-6x+9=0$.
$\Delta'=9-9=0$: nghiệm kép $x=3$.
? Giải $3x^2+5x-8=0$.
$a+b+c=3+5-8=0$ ⇒ $x_1=1$, $x_2=\dfrac ca=-\dfrac83$.
? Tìm $m$ để $x^2-2x+m=0$ có hai nghiệm phân biệt.
$\Delta'=1-m>0\iff m<1$.
? Giải phương trình trùng phương $x^4-5x^2+4=0$.
Đặt $t=x^2\ge0$: $t^2-5t+4=0\Rightarrow t=1$ hoặc $t=4$ ⇒ $x\in\{\pm1;\pm2\}$.
# Dạng bài
- Giải phương trình (công thức nghiệm, nhẩm nghiệm, đưa về phương trình tích).
- Phương trình quy về bậc hai: trùng phương, đặt ẩn phụ, chứa ẩn ở mẫu.
- Tìm điều kiện tham số để có nghiệm, vô nghiệm, có nghiệm kép.
- Bài toán thực tế lập phương trình bậc hai (diện tích, chuyển động, năng suất).
# Công cụ
ptb2
# Lỗi sai
- Quên điều kiện $a\ne0$ khi phương trình chứa tham số ở hệ số $x^2$.
- Tính $\Delta$ sai dấu khi $b$ âm: $b^2$ luôn không âm.
- Dùng $\Delta'$ nhưng lại chia cho $2a$.
- Đặt $t=x^2$ mà không loại nghiệm $t<0$.
# Liên quan
DS22, GT03, DS41, DS23

@DS22 | Định lý Viète | 9 | CB | dinh ly viet, tong va tich hai nghiem, he thuc doi xung, tim hai so biet tong va tich | Vieta's formulas
# Phát biểu
Nếu $x_1,x_2$ là hai nghiệm của phương trình $ax^2+bx+c=0$ ($a\ne0$) thì tổng và tích hai nghiệm được tính theo hệ số.
**Đảo lại:** nếu hai số có tổng $S$ và tích $P$ ($S^2\ge4P$) thì hai số đó là nghiệm của $X^2-SX+P=0$.
# Công thức
Tổng hai nghiệm :: S=x_1+x_2=-\frac ba
Tích hai nghiệm :: P=x_1x_2=\frac ca
Tổng bình phương :: x_1^2+x_2^2=S^2-2P
Tổng lập phương :: x_1^3+x_2^3=S^3-3PS
Hiệu hai nghiệm :: (x_1-x_2)^2=S^2-4P
Tổng nghịch đảo :: \frac1{x_1}+\frac1{x_2}=\frac SP
# Tính chất
**Dấu của nghiệm** (khi có nghiệm):
- Hai nghiệm trái dấu ⇔ $P<0$ (khi đó luôn có nghiệm).
- Hai nghiệm cùng dương ⇔ $\Delta\ge0,\ P>0,\ S>0$.
- Hai nghiệm cùng âm ⇔ $\Delta\ge0,\ P>0,\ S<0$.
# Ví dụ
? Không giải phương trình $x^2-5x+3=0$, tính $x_1^2+x_2^2$.
$\Delta=25-12>0$. $S=5,\ P=3$ ⇒ $x_1^2+x_2^2=25-6=19$.
? Tìm hai số có tổng 7 và tích 12.
Hai số là nghiệm của $X^2-7X+12=0$ ⇒ $X=3$ hoặc $X=4$.
? Tìm $m$ để $x^2-2(m+1)x+m^2=0$ có hai nghiệm thỏa $x_1^2+x_2^2=8$.
Điều kiện có nghiệm: $\Delta'=(m+1)^2-m^2=2m+1\ge0\iff m\ge-\dfrac12$.
$S=2(m+1),\ P=m^2$: $4(m+1)^2-2m^2=8\iff m^2+4m-2=0\iff m=-2\pm\sqrt6$.
Đối chiếu $m\ge-\dfrac12$: chỉ nhận $m=-2+\sqrt6$.
# Dạng bài
- Tính giá trị biểu thức đối xứng của hai nghiệm.
- Tìm hai số biết tổng và tích; lập phương trình có nghiệm cho trước.
- Tìm tham số để nghiệm thỏa hệ thức (luôn kiểm tra điều kiện có nghiệm trước).
- Xét dấu các nghiệm.
# Lỗi sai
- Dùng Viète khi phương trình **vô nghiệm** — phải kiểm tra $\Delta\ge0$ trước.
- Nhớ nhầm $S=\dfrac ba$ (đúng là $-\dfrac ba$).
# Liên quan
DS21, DS41

@DS23 | Phương trình chứa căn thức | 9,10 | VD | phuong trinh chua can, phuong trinh vo ti, binh phuong hai ve, dat an phu, can bac hai | Radical equations
# Khái niệm
Phương trình có ẩn nằm dưới dấu căn. Lớp 10 (Kết nối tri thức, bài Phương trình quy về phương trình bậc hai) học hai dạng cơ bản bên dưới.
# Công thức
Dạng 1 :: \sqrt{f(x)}=\sqrt{g(x)}\iff\begin{cases}f(x)\ge0\ (\text{hoặc } g(x)\ge0)\\f(x)=g(x)\end{cases}
Dạng 2 :: \sqrt{f(x)}=g(x)\iff\begin{cases}g(x)\ge0\\f(x)=g^2(x)\end{cases}
# Phương pháp
1. Đặt điều kiện, **bình phương hai vế** (chỉ khi hai vế cùng không âm).
2. **Đặt ẩn phụ** $t=\sqrt{f(x)}\ge0$ khi phương trình chứa $f(x)$ và $\sqrt{f(x)}$.
3. Giải xong **thử lại** vào phương trình ban đầu (cách làm của SGK lớp 10).
# Ví dụ
? Giải $\sqrt{2x^2-4x-2}=\sqrt{x^2-x-2}$.
Bình phương: $2x^2-4x-2=x^2-x-2\iff x^2-3x=0\iff x=0$ hoặc $x=3$.
Thử lại: $x=0$ cho $\sqrt{-2}$ không xác định (loại); $x=3$: hai vế bằng $2$ ✓. Nghiệm $x=3$.
? Giải $\sqrt{x+3}=x-3$.
Điều kiện $x\ge3$. Bình phương: $x+3=x^2-6x+9\iff x^2-7x+6=0\iff x=1$ hoặc $x=6$.
Đối chiếu $x\ge3$: nghiệm $x=6$.
? Giải $x^2+x+\sqrt{x^2+x+2}=4$.
Đặt $t=\sqrt{x^2+x+2}\ge0$: $t^2-2+t=4\iff t^2+t-6=0\Rightarrow t=2$ (loại $t=-3$).
$x^2+x+2=4\iff x^2+x-2=0\iff x=1$ hoặc $x=-2$.
# Lỗi sai
- Bình phương $\sqrt{f}=g$ mà không đặt điều kiện $g\ge0$ ⇒ lẫn nghiệm ngoại lai.
- Viết $\left(\sqrt a+\sqrt b\right)^2=a+b$.
# Liên quan
DS13, DS21, DS24

@DS25 | Hệ phương trình bậc nhất hai ẩn | 9,10 | CB | he phuong trinh, phuong phap the, cong dai so, dat an phu, he ba an | System of linear equations
# Khái niệm
Hệ hai phương trình bậc nhất hai ẩn: $\begin{cases}ax+by=c\\a'x+b'y=c'\end{cases}$. Nghiệm là cặp $(x_0;y_0)$ thỏa cả hai phương trình.
Về hình học, mỗi phương trình là một đường thẳng; nghiệm là giao điểm.
# Tính chất
Với $a',b',c'\ne0$:
- $\dfrac a{a'}\ne\dfrac b{b'}$: nghiệm **duy nhất** (hai đường thẳng cắt nhau).
- $\dfrac a{a'}=\dfrac b{b'}\ne\dfrac c{c'}$: **vô nghiệm** (song song).
- $\dfrac a{a'}=\dfrac b{b'}=\dfrac c{c'}$: **vô số nghiệm** (trùng nhau).
# Phương pháp
1. **Thế:** rút một ẩn từ một phương trình, thế vào phương trình kia.
2. **Cộng đại số:** nhân hệ số thích hợp để hệ số của một ẩn đối nhau (hoặc bằng nhau), cộng (trừ) hai phương trình.
3. **Đặt ẩn phụ** cho hệ chứa $\dfrac1x,\ \dfrac1y$ hoặc $\sqrt x$.
4. Lớp 10 (chuyên đề): hệ ba phương trình bậc nhất ba ẩn — phương pháp **Gauss** đưa về dạng tam giác.
# Ví dụ
? Giải $\begin{cases}2x+3y=8\\x-y=-1\end{cases}$.
Từ (2): $x=y-1$. Thế vào (1): $2(y-1)+3y=8\Rightarrow y=2,\ x=1$. Nghiệm $(1;2)$.
? Giải $\begin{cases}3x+2y=7\\5x-2y=1\end{cases}$.
Cộng vế: $8x=8\Rightarrow x=1$, $y=2$.
? Giải $\begin{cases}\dfrac1x+\dfrac1y=\dfrac56\\\dfrac2x-\dfrac1y=\dfrac16\end{cases}$.
Đặt $u=\dfrac1x,\ v=\dfrac1y$: cộng vế $3u=1\Rightarrow u=\dfrac13,\ v=\dfrac12$ ⇒ $x=3,\ y=2$.
# Công cụ
hpt
# Dạng bài
- Giải hệ; tìm tham số để hệ có nghiệm duy nhất, vô nghiệm.
- Giải bài toán bằng cách lập hệ phương trình (hai số, hai vòi nước, hai xe, giá vé…).
# Lỗi sai
- Cộng đại số nhưng quên nhân hệ số cho cả vế phải.
- Kết luận nghiệm chỉ ghi $x$ mà quên $y$; viết nghiệm sai thứ tự.
# Liên quan
DS20, VT17, TT04

@@ Bất phương trình – Bất đẳng thức
@DS26 | Bất phương trình | 9,10 | CB | bat phuong trinh bac nhat, bat phuong trinh bac hai, tich, thuong, bang xet dau, doi chieu | Inequalities
# Khái niệm
**Bất phương trình bậc nhất một ẩn** (lớp 9): $ax+b>0$ (hoặc $<,\ \ge,\ \le$), $a\ne0$.
**Bất phương trình bậc hai một ẩn** (lớp 10): $ax^2+bx+c>0$ (…), $a\ne0$ — giải bằng **dấu tam thức bậc hai**.
Bất phương trình **tích, thương**: lập bảng xét dấu từng nhân tử.
# Quy tắc
- **Chuyển vế:** đổi dấu hạng tử.
- **Nhân/chia hai vế với số dương:** giữ nguyên chiều; **với số âm: đổi chiều** bất phương trình.
# Công thức
Bậc nhất, a > 0 :: ax+b>0\iff x>-\frac ba
Bậc nhất, a < 0 :: ax+b>0\iff x<-\frac ba
# Ví dụ
? Giải $3-2x\ge x+9$.
$-3x\ge6\iff x\le-2$ (chia cho $-3$, đổi chiều).
? Giải $x^2-x-6<0$.
Tam thức có nghiệm $-2$ và $3$, $a=1>0$ ⇒ âm "trong khoảng hai nghiệm": $-2<x<3$.
? Giải $\dfrac{x-1}{x+2}\ge0$.
Xét dấu: tử bằng 0 tại $x=1$, mẫu bằng 0 tại $x=-2$. Biểu thức không âm khi $x<-2$ hoặc $x\ge1$.
# Lỗi sai
- Nhân, chia với số âm mà không đổi chiều.
- Nhân hai vế với biểu thức chứa ẩn chưa biết dấu (ví dụ khử mẫu $x+2$).
- Giải bất phương trình thương nhưng lấy cả điểm làm mẫu bằng 0.
# Liên quan
DS41, DS27, DS28

@DS41 | Dấu của tam thức bậc hai | 10 | CB | dau tam thuc bac hai, trong trai ngoai cung, bang xet dau, f(x)>0 moi x | Sign of a quadratic
# Khái niệm
Tam thức bậc hai $f(x)=ax^2+bx+c$ ($a\ne0$), biệt thức $\Delta=b^2-4ac$.
# Định lý
- $\Delta<0$: $f(x)$ **cùng dấu với $a$** với mọi $x\in\R$.
- $\Delta=0$: $f(x)$ cùng dấu với $a$ với mọi $x\ne-\dfrac b{2a}$.
- $\Delta>0$ (hai nghiệm $x_1<x_2$): $f(x)$ **cùng dấu với $a$** khi $x<x_1$ hoặc $x>x_2$; **trái dấu với $a$** khi $x_1<x<x_2$.
# Ghi nhớ
**"Trong trái – ngoài cùng"**: trong khoảng hai nghiệm thì trái dấu với $a$, ngoài khoảng hai nghiệm thì cùng dấu với $a$.
# Công thức
Luôn dương :: f(x)>0\ \forall x\in\R\iff\begin{cases}a>0\\\Delta<0\end{cases}
Luôn âm :: f(x)<0\ \forall x\in\R\iff\begin{cases}a<0\\\Delta<0\end{cases}
Không âm :: f(x)\ge0\ \forall x\iff\begin{cases}a>0\\\Delta\le0\end{cases}
# Hình
dothi: x^2-2x-3 ; -x^2+2x+3 | -3,5,-5,5 | Phần đồ thị phía trên Ox ứng với $f(x)>0$
# Ví dụ
? Xét dấu $f(x)=-2x^2+3x+5$.
$f(x)=0\iff x=-1$ hoặc $x=\dfrac52$; $a=-2<0$.
$f(x)>0$ khi $-1<x<\dfrac52$; $f(x)<0$ khi $x<-1$ hoặc $x>\dfrac52$.
? Tìm $m$ để $x^2-2mx+m+6>0$ với mọi $x$.
$a=1>0$, cần $\Delta'=m^2-m-6<0\iff-2<m<3$.
# Lỗi sai
- Bài tham số có hệ số $a$ chứa $m$: quên xét riêng trường hợp $a=0$.
- Nhớ ngược quy tắc: trong khoảng nghiệm là **trái** dấu với $a$.
# Liên quan
DS21, DS26, BT15

@DS27 | Hệ bất phương trình bậc nhất hai ẩn | 10 | CB | bat phuong trinh bac nhat hai an, mien nghiem, he bat phuong trinh, nua mat phang, quy hoach tuyen tinh | System of linear inequalities in two variables
# Khái niệm
Bất phương trình bậc nhất hai ẩn: $ax+by<c$ (hoặc $>,\le,\ge$), $a^2+b^2\ne0$. Tập nghiệm là một **nửa mặt phẳng** bờ là đường thẳng $ax+by=c$.
Miền nghiệm của hệ là **giao** các miền nghiệm (thường là một đa giác).
# Phương pháp
**Biểu diễn miền nghiệm:**
1. Vẽ đường thẳng $d:\ ax+by=c$.
2. Lấy một điểm $M(x_0;y_0)\notin d$ (thường là gốc $O$), thay vào bất phương trình.
3. Nếu đúng: miền nghiệm là nửa mặt phẳng **chứa** $M$; nếu sai: nửa mặt phẳng **không chứa** $M$. Gạch bỏ phần không thuộc miền nghiệm.
4. Với dấu $<,>$ thì bờ không thuộc miền nghiệm (vẽ nét đứt).
# Ghi nhớ
Giá trị lớn nhất, nhỏ nhất của $F=ax+by$ trên miền đa giác **đạt tại một đỉnh** của đa giác — xem [[TT17]].
# Ví dụ
? Biểu diễn miền nghiệm của $2x+y\le4$.
Vẽ đường thẳng qua $(2;0)$ và $(0;4)$. Thay $O(0;0)$: $0\le4$ đúng ⇒ miền nghiệm là nửa mặt phẳng chứa $O$, kể cả bờ.
? Tìm GTLN của $F=x+2y$ trên miền $\begin{cases}x\ge0,\ y\ge0\\x+y\le4\\x+3y\le6\end{cases}$.
Các đỉnh: $O(0;0)$, $A(4;0)$, $B(3;1)$, $C(0;2)$. $F$ lần lượt bằng $0;\ 4;\ 5;\ 4$. GTLN $F=5$ tại $(3;1)$.
# Liên quan
DS26, TT17, VT15

@DS28 | Bất đẳng thức | 9 | VD | bat dang thuc, tinh chat bat dang thuc, Cauchy, AM-GM, Bunhiacopxki, Cauchy-Schwarz | Inequalities (AM–GM, Cauchy–Schwarz)
# Khái niệm
Hệ thức dạng $a>b$, $a<b$, $a\ge b$, $a\le b$ gọi là bất đẳng thức. Lớp 9 (Kết nối tri thức) học **tính chất cơ bản**; các bất đẳng thức Cauchy (AM–GM), Bunhiacopxki là **nâng cao**.
# Tính chất
- **Bắc cầu:** $a>b,\ b>c\Rightarrow a>c$.
- **Cộng:** $a>b\iff a+c>b+c$.
- **Nhân:** $a>b,\ c>0\Rightarrow ac>bc$; $c<0\Rightarrow ac<bc$ (đổi chiều).
- **Cộng hai bất đẳng thức cùng chiều:** $a>b,\ c>d\Rightarrow a+c>b+d$.
- $A^2\ge0$, $|A|\ge0$ với mọi $A$.
# Công thức
Cauchy (AM–GM) hai số không âm :: \frac{a+b}{2}\ge\sqrt{ab},\ \text{dấu "=" khi } a=b
Cauchy ba số không âm :: \frac{a+b+c}3\ge\sqrt[3]{abc}
Hệ quả :: a^2+b^2\ge2ab,\quad (a+b)^2\ge4ab,\quad \frac ab+\frac ba\ge2\ (ab>0)
Bunhiacopxki (Cauchy–Schwarz) :: (ab+cd)^2\le(a^2+c^2)(b^2+d^2),\ \text{dấu "=" khi } \frac ab=\frac cd
Dạng phân thức (Engel, Svac-xơ) :: \frac{a^2}{x}+\frac{b^2}{y}\ge\frac{(a+b)^2}{x+y}\quad(x,y>0)
# Ví dụ
? Chứng minh $a^2+b^2\ge2ab$.
$a^2+b^2-2ab=(a-b)^2\ge0$. Dấu "=" khi $a=b$.
? Với $x>0$, tìm GTNN của $P=x+\dfrac4x$.
Cauchy: $x+\dfrac4x\ge2\sqrt{x\cdot\dfrac4x}=4$. Dấu "=" khi $x=\dfrac4x\iff x=2$. $\min P=4$.
? Cho $a+b=2$. Chứng minh $a^2+b^2\ge2$.
Bunhiacopxki: $(a+b)^2\le2(a^2+b^2)\Rightarrow a^2+b^2\ge\dfrac42=2$.
# Lỗi sai
- Dùng Cauchy cho số âm.
- Tìm được "≥ hằng số" nhưng không chỉ ra dấu "=" xảy ra được — chưa kết luận được GTNN.
- Nhân hai bất đẳng thức cùng chiều khi các vế có thể âm.
# Liên quan
DS29, DS17, CM27

@DS29 | Giá trị lớn nhất – nhỏ nhất của biểu thức đại số | 8-10 | VD | gia tri lon nhat, gia tri nho nhat, GTLN, GTNN, binh phuong, mien gia tri | Maximum and minimum
# Khái niệm
$M$ là GTLN của $A$ nếu $A\le M$ với mọi giá trị của biến **và** tồn tại giá trị làm $A=M$. Tương tự cho GTNN.
# Phương pháp
1. **Đưa về bình phương** (lớp 8): $A=(\dots)^2+k\ge k$.
2. **Bất đẳng thức Cauchy, Bunhiacopxki** (nâng cao).
3. **Miền giá trị:** đặt $y=f(x)$, coi là phương trình ẩn $x$, điều kiện có nghiệm ⇒ khoảng của $y$.
4. **Hàm số bậc hai** (lớp 10): đỉnh parabol; **đạo hàm** (lớp 12) — xem [[GT15]].
# Công thức
Tam thức, a > 0 :: ax^2+bx+c\ge-\frac{\Delta}{4a},\ \text{dấu "=" khi } x=-\frac b{2a}
# Ví dụ
? Tìm GTNN của $A=x^2-4x+7$.
$A=(x-2)^2+3\ge3$, dấu "=" khi $x=2$. $\min A=3$.
? Tìm GTLN của $B=-2x^2+8x-1$.
$B=-2(x-2)^2+7\le7$, dấu "=" khi $x=2$. $\max B=7$.
? Tìm GTNN của $C=x^2+y^2-2x+4y+10$.
$C=(x-1)^2+(y+2)^2+5\ge5$, dấu "=" khi $x=1,\ y=-2$.
# Lỗi sai
- Kết luận GTNN mà không chỉ ra giá trị của biến để dấu "=" xảy ra.
- Nhầm GTLN với GTNN khi hệ số $a<0$.
# Liên quan
DS28, GT03, GT15

@DS30 | Phương trình nghiệm nguyên | 6-9 | NC | phuong trinh nghiem nguyen, phuong trinh diophantine, chia het, chan, phan tich nhan tu, uoc | Diophantine equations
# Khái niệm
Giải phương trình với yêu cầu nghiệm là **số nguyên** (hoặc nguyên dương). Kiến thức nâng cao, thường gặp trong đề học sinh giỏi và tuyển sinh chuyên.
# Phương pháp
1. **Đưa về phương trình ước số:** biến đổi về dạng $A\cdot B=k$ ($k$ nguyên), xét các cặp ước của $k$.
2. **Sử dụng tính chia hết, đồng dư:** xét số dư của hai vế khi chia cho một số thích hợp.
3. **Chặn (bất đẳng thức):** giới hạn miền giá trị của biến rồi thử.
4. **Xét tính chẵn lẻ, chữ số tận cùng.**
5. **Phương trình bậc nhất $ax+by=c$:** có nghiệm nguyên ⇔ $\text{ƯCLN}(a,b)\mid c$.
6. **Phương pháp số chính phương:** $n^2<A<(n+1)^2$ ⇒ $A$ không chính phương.
# Ví dụ
? Tìm $x,y$ nguyên thỏa $xy-x-y=2$.
$xy-x-y+1=3\iff(x-1)(y-1)=3$. Các cặp ước của 3: $(1;3),(3;1),(-1;-3),(-3;-1)$.
Nghiệm $(x;y)$: $(2;4),(4;2),(0;-2),(-2;0)$.
? Tìm $x,y$ nguyên dương: $2x+5y=21$.
$5y<21\Rightarrow y\le4$; $21-5y$ phải chẵn ⇒ $y$ lẻ: $y=1\Rightarrow x=8$; $y=3\Rightarrow x=3$.
? Chứng minh $x^2-3y^2=2$ không có nghiệm nguyên.
Xét theo mod 3: $x^2\equiv0$ hoặc $1$, còn $2+3y^2\equiv2\pmod3$. Vô lí.
# Liên quan
DS04, DS05, DS18

@@ Dãy số – Cấp số
@DS31 | Dãy số | 11 | CB | day so, so hang tong quat, cong thuc truy hoi, day so tang giam, day so bi chan | Sequences
# Khái niệm
**Dãy số** là hàm số $u:\N^*\to\R$, $n\mapsto u_n$. Kí hiệu $(u_n)$; $u_n$ là **số hạng tổng quát**.
Cách cho dãy số: liệt kê; công thức số hạng tổng quát; **công thức truy hồi** (cho số hạng đầu và hệ thức liên hệ); mô tả.
# Công thức
Dãy tăng :: u_{n+1}>u_n\ \forall n\iff u_{n+1}-u_n>0
Dãy giảm :: u_{n+1}<u_n\ \forall n
Dãy dương, xét tỉ số :: \frac{u_{n+1}}{u_n}>1\Rightarrow \text{tăng}
Bị chặn :: m\le u_n\le M\quad\forall n
# Ví dụ
? Xét tính tăng giảm của $u_n=\dfrac{n}{n+1}$.
$u_{n+1}-u_n=\dfrac{n+1}{n+2}-\dfrac n{n+1}=\dfrac{1}{(n+1)(n+2)}>0$ ⇒ dãy tăng.
Mặt khác $0<u_n<1$ nên dãy bị chặn.
? Cho $u_1=2,\ u_{n+1}=2u_n-1$. Tìm $u_5$.
$u_2=3,\ u_3=5,\ u_4=9,\ u_5=17$.
# Lỗi sai
- Chỉ kiểm tra vài số hạng đầu rồi kết luận dãy tăng.
- Xét tỉ số $\dfrac{u_{n+1}}{u_n}$ khi dãy có số hạng âm.
# Liên quan
DS32, DS33, GT07

@DS32 | Cấp số cộng | 11 | CB | cap so cong, cong sai, so hang tong quat, tong n so hang dau | Arithmetic progression
# Khái niệm
Cấp số cộng là dãy số mà kể từ số hạng thứ hai, mỗi số hạng bằng số hạng đứng trước cộng với một số không đổi $d$ gọi là **công sai**: $u_{n+1}=u_n+d$.
# Công thức
Số hạng tổng quát :: u_n=u_1+(n-1)d
Tính chất ba số hạng liên tiếp :: u_k=\frac{u_{k-1}+u_{k+1}}{2}\quad(k\ge2)
Tổng n số hạng đầu :: S_n=\frac{n(u_1+u_n)}{2}=\frac{n\left[2u_1+(n-1)d\right]}{2}
# Ví dụ
? Cấp số cộng có $u_1=3,\ d=4$. Tìm $u_{20}$ và $S_{20}$.
$u_{20}=3+19\cdot4=79$. $S_{20}=\dfrac{20(3+79)}2=820$.
? Tính $1+2+3+\dots+100$.
Cấp số cộng $u_1=1,\ u_{100}=100$: $S=\dfrac{100\cdot101}2=5050$ (cách Gauss).
? Cấp số cộng có $u_3=7,\ u_8=22$. Tìm $u_1,\ d$.
$u_1+2d=7,\ u_1+7d=22\Rightarrow d=3,\ u_1=1$.
# Lỗi sai
- Viết $u_n=u_1+nd$ (thiếu "$-1$").
- Đếm sai số số hạng: dãy $5,8,\dots,95$ có $\dfrac{95-5}3+1=31$ số hạng.
# Liên quan
DS31, DS33

@DS33 | Cấp số nhân | 11 | CB | cap so nhan, cong boi, tong n so hang, cap so nhan lui vo han, lai kep | Geometric progression
# Khái niệm
Cấp số nhân là dãy số mà kể từ số hạng thứ hai, mỗi số hạng bằng số hạng đứng trước nhân với một số không đổi $q$ gọi là **công bội**: $u_{n+1}=u_n\cdot q$.
# Công thức
Số hạng tổng quát :: u_n=u_1\cdot q^{n-1}
Ba số hạng liên tiếp :: u_k^2=u_{k-1}\cdot u_{k+1}
Tổng n số hạng đầu (q ≠ 1) :: S_n=u_1\cdot\frac{1-q^n}{1-q}
Cấp số nhân lùi vô hạn (|q| < 1) :: S=u_1+u_1q+u_1q^2+\dots=\frac{u_1}{1-q}
# Ví dụ
? Cấp số nhân có $u_1=3,\ q=2$. Tìm $u_6$ và $S_6$.
$u_6=3\cdot2^5=96$. $S_6=3\cdot\dfrac{1-2^6}{1-2}=189$.
? Tính $S=1+\dfrac12+\dfrac14+\dfrac18+\dots$
Cấp số nhân lùi vô hạn $u_1=1,\ q=\dfrac12$: $S=\dfrac1{1-\frac12}=2$.
? Đổi $0{,}(27)$ ra phân số.
$0{,}2727\dots=\dfrac{27}{100}+\dfrac{27}{100^2}+\dots=\dfrac{\frac{27}{100}}{1-\frac1{100}}=\dfrac{27}{99}=\dfrac3{11}$.
# Lỗi sai
- Dùng công thức tổng khi $q=1$ (lúc đó $S_n=nu_1$).
- Tổng lùi vô hạn khi $|q|\ge1$ (không tồn tại).
# Liên quan
DS31, DS32, TT06, TT08

@@ Mũ – Lôgarit – Nhị thức Newton
@DS42 | Lũy thừa với số mũ thực | 11 | CB | luy thua, so mu nguyen, so mu huu ti, so mu thuc, can bac n, tinh chat luy thua | Powers with real exponents
# Khái niệm
- Số mũ nguyên: $a^n=a\cdot a\cdots a$ ($n$ thừa số); $a^0=1$, $a^{-n}=\dfrac1{a^n}$ (với $a\ne0$).
- **Căn bậc $n$** của $b$ là số $a$ thỏa $a^n=b$. Với $n$ lẻ, mọi số thực có đúng một căn bậc $n$; với $n$ chẵn, chỉ số $b\ge0$ mới có căn bậc $n$.
- Số mũ hữu tỉ: $a^{\frac mn}=\sqrt[n]{a^m}$ với $a>0$.
- Số mũ thực: $a^\alpha=\lim a^{r_n}$, trong đó $(r_n)$ là dãy số hữu tỉ dần tới $\alpha$ ($a>0$).
# Công thức
Nhân, chia cùng cơ số :: a^\alpha\cdot a^\beta=a^{\alpha+\beta},\qquad\frac{a^\alpha}{a^\beta}=a^{\alpha-\beta}
Lũy thừa của lũy thừa :: \left(a^\alpha\right)^\beta=a^{\alpha\beta}
Lũy thừa của tích, thương :: (ab)^\alpha=a^\alpha b^\alpha,\qquad\left(\frac ab\right)^\alpha=\frac{a^\alpha}{b^\alpha}
Căn thức :: \sqrt[n]{ab}=\sqrt[n]a\cdot\sqrt[n]b,\qquad\sqrt[n]{a^m}=a^{\frac mn},\qquad\sqrt[m]{\sqrt[n]a}=\sqrt[mn]a
# Tính chất
- Với $a>1$: $a^\alpha>a^\beta\iff\alpha>\beta$.
- Với $0<a<1$: $a^\alpha>a^\beta\iff\alpha<\beta$ (đổi chiều).
- Với $0<a<b$ và $\alpha>0$: $a^\alpha<b^\alpha$.
# Ví dụ
? Tính $8^{\frac23}+16^{-\frac34}$.
$8^{\frac23}=\left(2^3\right)^{\frac23}=4$; $16^{-\frac34}=\left(2^4\right)^{-\frac34}=2^{-3}=\dfrac18$. Tổng bằng $\dfrac{33}8$.
? Rút gọn $P=\dfrac{a^{\sqrt3+1}\cdot a^{2-\sqrt3}}{\left(a^{\sqrt2-2}\right)^{\sqrt2+2}}$ với $a>0$.
Tử bằng $a^3$; mẫu bằng $a^{(\sqrt2-2)(\sqrt2+2)}=a^{-2}$. Vậy $P=a^5$.
? So sánh $\left(\dfrac23\right)^{\sqrt2}$ và $\left(\dfrac23\right)^{1{,}4}$.
Cơ số $\dfrac23<1$ và $\sqrt2>1{,}4$ nên $\left(\dfrac23\right)^{\sqrt2}<\left(\dfrac23\right)^{1{,}4}$.
# Lỗi sai
- $a^\alpha+a^\beta=a^{\alpha+\beta}$ (sai — chỉ đúng cho **tích**).
- $\left(a^\alpha\right)^\beta=a^{\alpha^\beta}$ (sai — đúng là $a^{\alpha\beta}$).
- Viết $(-8)^{\frac13}$: lũy thừa với số mũ không nguyên chỉ xét khi cơ số **dương** (dù $\sqrt[3]{-8}=-2$ vẫn có nghĩa).
# Liên quan
DS34, DS35, BT14

@DS34 | Lôgarit | 11 | CB | logarit, log, ln, lg, quy tac logarit, doi co so, logarit thap phan, logarit tu nhien | Logarithm
# Khái niệm
Với $a>0,\ a\ne1,\ b>0$: số $\alpha$ thỏa $a^\alpha=b$ gọi là **lôgarit cơ số $a$ của $b$**, kí hiệu $\log_ab$.
$\log_{10}b=\lg b$ (lôgarit thập phân, có khi viết $\log b$); $\log_eb=\ln b$ (lôgarit tự nhiên, $e\approx2{,}718$).
# Công thức
Định nghĩa :: \log_ab=\alpha\iff a^\alpha=b
Giá trị đặc biệt :: \log_a1=0,\quad\log_aa=1,\quad a^{\log_ab}=b,\quad\log_aa^\alpha=\alpha
Lôgarit của tích :: \log_a(bc)=\log_ab+\log_ac
Lôgarit của thương :: \log_a\frac bc=\log_ab-\log_ac
Lôgarit của lũy thừa :: \log_ab^\alpha=\alpha\log_ab
Đổi cơ số :: \log_ab=\frac{\log_cb}{\log_ca},\qquad\log_ab=\frac1{\log_ba}
Cơ số lũy thừa :: \log_{a^\beta}b=\frac1\beta\log_ab
# Ví dụ
? Tính $\log_28+\log_3\dfrac19-\log_51$.
$=3+(-2)-0=1$.
? Tính $\log_612+\log_63$.
$=\log_6(12\cdot3)=\log_636=2$.
? Biết $\log_23=a$. Tính $\log_{12}18$ theo $a$.
$\log_{12}18=\dfrac{\log_218}{\log_212}=\dfrac{1+2a}{2+a}$.
# Lỗi sai
- $\log_a(b+c)=\log_ab+\log_ac$ (sai — đúng cho **tích**).
- $\log_ab^2=2\log_ab$ khi chưa biết $b>0$: đúng là $\log_ab^2=2\log_a|b|$.
- Quên điều kiện cơ số $0<a\ne1$ và biểu thức dưới log dương.
# Liên quan
DS12, DS35, BT14

@DS35 | Hàm số mũ, lôgarit – Phương trình, bất phương trình mũ và lôgarit | 11 | CB | ham so mu, ham so logarit, phuong trinh mu, phuong trinh logarit, bat phuong trinh mu, dua ve cung co so | Exponential and logarithmic functions
# Khái niệm
Hàm số mũ $y=a^x$ và hàm số lôgarit $y=\log_ax$ ($a>0,\ a\ne1$).
- $y=a^x$: tập xác định $\R$, tập giá trị $(0;+\infty)$.
- $y=\log_ax$: tập xác định $(0;+\infty)$, tập giá trị $\R$.
- $a>1$: cả hai **đồng biến**; $0<a<1$: cả hai **nghịch biến**. Đồ thị hai hàm đối xứng qua đường thẳng $y=x$.
# Công thức
PT mũ cơ bản :: a^x=b\iff x=\log_ab\quad(b>0)
PT lôgarit cơ bản :: \log_ax=b\iff x=a^b
Cùng cơ số :: a^{f(x)}=a^{g(x)}\iff f(x)=g(x)
BPT mũ, a > 1 :: a^{f(x)}>a^{g(x)}\iff f(x)>g(x)
BPT mũ, 0 < a < 1 :: a^{f(x)}>a^{g(x)}\iff f(x)<g(x)
BPT log, a > 1 :: \log_af(x)>\log_ag(x)\iff f(x)>g(x)>0
# Hình
muvalog | Đồ thị $y=2^x$ và $y=\log_2x$ đối xứng nhau qua đường thẳng $y=x$
# Ví dụ
? Giải $2^{x^2-3x}=\dfrac14$.
$2^{x^2-3x}=2^{-2}\iff x^2-3x+2=0\iff x=1$ hoặc $x=2$.
? Giải $\log_3(2x-1)=2$.
Điều kiện $x>\dfrac12$. $2x-1=9\iff x=5$ (nhận).
? Giải $\left(\dfrac12\right)^{x}>8$.
$2^{-x}>2^3\iff -x>3\iff x<-3$.
? Giải $\log_2(x-1)+\log_2(x+1)=3$.
Điều kiện $x>1$. $\log_2(x^2-1)=3\iff x^2=9\iff x=3$ (loại $x=-3$).
# Dạng bài
- Đưa về cùng cơ số; đặt ẩn phụ $t=a^x>0$; lôgarit hóa hai vế.
- Bài toán thực tế: lãi kép, tăng trưởng dân số, phân rã phóng xạ, độ pH ($\text{pH}=-\log[\text{H}^+]$).
# Lỗi sai
- BPT với cơ số $0<a<1$ quên **đổi chiều**.
- Quên điều kiện biểu thức trong log dương, hoặc quên đối chiếu.
- Đặt $t=a^x$ mà không loại $t\le0$.
# Liên quan
DS34, DS12, TT06, TT08

@DS43 | Phương pháp giải phương trình mũ và lôgarit | 11 | VD | phuong trinh mu, phuong trinh logarit, dat an phu, logarit hoa, mu hoa, dua ve cung co so | Solving exponential and logarithmic equations
# Khái niệm
Phương trình mũ chứa ẩn ở số mũ, phương trình lôgarit chứa ẩn trong biểu thức dưới dấu lôgarit. Mục này gom các **phương pháp giải** thường gặp, nối tiếp phần lý thuyết ở [[DS35]].
# Công thức
Cùng cơ số (mũ) :: a^{f(x)}=a^{g(x)}\iff f(x)=g(x)
Cùng cơ số (lôgarit) :: \log_af(x)=\log_ag(x)\iff f(x)=g(x)>0
Lôgarit hóa :: a^{f(x)}=b^{g(x)}\iff f(x)=g(x)\log_ab
Mũ hóa :: \log_af(x)=g(x)\iff f(x)=a^{g(x)}
# Phương pháp
- **Đưa về cùng cơ số**: viết $4=2^2$, $\dfrac19=3^{-2}$, $\sqrt5=5^{\frac12}$…
- **Đặt ẩn phụ**: $t=a^x$ (điều kiện $t>0$) hoặc $t=\log_ax$; giải phương trình theo $t$ rồi trả về $x$.
- **Gộp cơ số**: $2^x\cdot3^x=6^x$, $\dfrac{4^x}{2^x}=2^x$.
- **Lôgarit hóa** hai vế khi hai cơ số khác nhau; **mũ hóa** khi có $\log_af(x)=g(x)$.
- **Dùng tính đơn điệu**: nếu một vế đồng biến, vế kia nghịch biến (hoặc hằng số) thì phương trình có không quá một nghiệm — đoán nghiệm rồi kết luận.
- Với phương trình lôgarit: luôn đặt **điều kiện** trước, giải xong **đối chiếu**.
# Ví dụ
? Giải $4^x-3\cdot2^x+2=0$.
Đặt $t=2^x>0$: $t^2-3t+2=0\iff t=1$ hoặc $t=2$. Vậy $x=0$ hoặc $x=1$.
? Giải $3^{2x+1}-10\cdot3^x+3=0$.
Đặt $t=3^x>0$: $3t^2-10t+3=0\iff t=3$ hoặc $t=\dfrac13$. Vậy $x=1$ hoặc $x=-1$.
? Giải $2^x\cdot3^{x-1}=12$.
$\dfrac{6^x}3=12\iff6^x=36\iff x=2$.
? Giải $\log_2^2x-3\log_2x+2=0$.
Điều kiện $x>0$. Đặt $t=\log_2x$: $t^2-3t+2=0\iff t=1$ hoặc $t=2$, nên $x=2$ hoặc $x=4$.
? Giải $\log_3(x+1)+\log_3(x+3)=1$.
Điều kiện $x>-1$. $(x+1)(x+3)=3\iff x^2+4x=0\iff x=0$ hoặc $x=-4$. Đối chiếu: nhận $x=0$.
? Giải $3^x+4^x=5^x$.
Chia hai vế cho $5^x$: $\left(\dfrac35\right)^x+\left(\dfrac45\right)^x=1$. Vế trái nghịch biến, $x=2$ thỏa ($\tfrac9{25}+\tfrac{16}{25}=1$) nên $x=2$ là nghiệm duy nhất.
# Lỗi sai
- Đặt $t=a^x$ nhưng quên điều kiện $t>0$, nhận cả nghiệm $t\le0$.
- Nhầm $\log_2^2x=\left(\log_2x\right)^2$ với $\log_2x^2=2\log_2|x|$.
- Không đặt điều kiện, nhận nghiệm làm biểu thức dưới lôgarit âm.
# Liên quan
DS35, DS34, DS44, DS42

@DS44 | Bất phương trình mũ và lôgarit | 11 | VD | bat phuong trinh mu, bat phuong trinh logarit, doi chieu, co so nho hon 1 | Exponential and logarithmic inequalities
# Khái niệm
Giải giống phương trình mũ, lôgarit, nhưng khi bỏ cơ số phải xét **cơ số lớn hơn hay nhỏ hơn 1** để giữ hay đổi chiều bất đẳng thức.
# Công thức
Mũ, a > 1 :: a^{f(x)}>a^{g(x)}\iff f(x)>g(x)
Mũ, 0 < a < 1 :: a^{f(x)}>a^{g(x)}\iff f(x)<g(x)
Lôgarit, a > 1 :: \log_af(x)>\log_ag(x)\iff f(x)>g(x)>0
Lôgarit, 0 < a < 1 :: \log_af(x)>\log_ag(x)\iff0<f(x)<g(x)
Dạng cơ bản (a > 1, b > 0) :: a^x>b\iff x>\log_ab,\qquad\log_ax>b\iff x>a^b
# Ví dụ
? Giải $2^{x^2-x}\le4$.
$x^2-x\le2\iff x^2-x-2\le0\iff-1\le x\le2$.
? Giải $\left(\dfrac13\right)^{2x-1}>\left(\dfrac13\right)^{x+2}$.
Cơ số nhỏ hơn 1 nên đổi chiều: $2x-1<x+2\iff x<3$.
? Giải $\log_2(x-1)\le3$.
$0<x-1\le8\iff1<x\le9$.
? Giải $\log_{0{,}5}(2x+1)>\log_{0{,}5}(x+3)$.
Cơ số nhỏ hơn 1: $0<2x+1<x+3\iff-\dfrac12<x<2$.
? Giải $4^x-5\cdot2^x+4<0$.
Đặt $t=2^x>0$: $t^2-5t+4<0\iff1<t<4\iff0<x<2$.
# Lỗi sai
- Cơ số $0<a<1$ mà **không đổi chiều**.
- Với lôgarit cơ số lớn hơn 1, chỉ viết $f(x)>g(x)$ mà quên $g(x)>0$.
- Giải bất phương trình theo $t$ xong quên điều kiện $t>0$.
# Liên quan
DS35, DS43, DS26, BT14

@DS36 | Nhị thức Newton | 10 | CB | nhi thuc newton, khai trien, tam giac pascal, so hang tong quat, he so | Binomial theorem
# Khái niệm
Công thức khai triển $(a+b)^n$. Lớp 10 (Kết nối tri thức) học khai triển với $n\le5$; công thức tổng quát là mở rộng.
# Công thức
Tổng quát :: (a+b)^n=\sum_{k=0}^nC_n^ka^{n-k}b^k=C_n^0a^n+C_n^1a^{n-1}b+\dots+C_n^nb^n
Số hạng thứ k+1 :: T_{k+1}=C_n^ka^{n-k}b^k
n = 4 :: (a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4
n = 5 :: (a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5
Tổng các hệ số :: C_n^0+C_n^1+\dots+C_n^n=2^n
# Tính chất
- Khai triển có $n+1$ số hạng; số mũ của $a$ giảm dần, của $b$ tăng dần, tổng số mũ luôn bằng $n$.
- Hệ số cách đều hai đầu bằng nhau: $C_n^k=C_n^{n-k}$.
- Hệ số lấy từ **tam giác Pascal**: $C_{n}^{k}+C_n^{k+1}=C_{n+1}^{k+1}$.
# Ví dụ
? Khai triển $(2x-1)^4$.
$=16x^4-32x^3+24x^2-8x+1$.
? Tìm hệ số của $x^3$ trong khai triển $(x+2)^5$.
$T_{k+1}=C_5^kx^{5-k}2^k$; $5-k=3\Rightarrow k=2$: hệ số $C_5^2\cdot2^2=40$.
# Công cụ
tohop
# Lỗi sai
- Quên lũy thừa hệ số của $b$: trong $(x+2)^5$, số hạng chứa $x^3$ là $C_5^2x^3\cdot2^2$, không phải $C_5^2x^3\cdot2$.
- Quên dấu "−" khi khai triển $(a-b)^n$: dấu xen kẽ.
# Liên quan
XS19, DS17

@@ Mệnh đề
@DS37 | Mệnh đề toán học | 10 | CB | menh de, menh de phu dinh, menh de keo theo, menh de dao, tuong duong, dieu kien can, dieu kien du, moi, ton tai | Propositions
# Khái niệm
**Mệnh đề** là một khẳng định **đúng hoặc sai** (không thể vừa đúng vừa sai). Câu hỏi, câu cảm thán không là mệnh đề.
**Mệnh đề chứa biến** $P(x)$: chưa xác định đúng sai, nhưng thay $x$ bằng giá trị cụ thể thì thành mệnh đề.
# Công thức
Phủ định :: \overline P\ \text{đúng khi } P \text{ sai và ngược lại}
Kéo theo :: P\Rightarrow Q\ \text{chỉ sai khi } P \text{ đúng, } Q \text{ sai}
Mệnh đề đảo :: Q\Rightarrow P\ \text{là mệnh đề đảo của } P\Rightarrow Q
Tương đương :: P\Leftrightarrow Q\ \text{đúng khi } P\Rightarrow Q \text{ và } Q\Rightarrow P \text{ cùng đúng}
Phủ định "mọi" :: \overline{\forall x,\ P(x)}\ \text{là}\ \exists x,\ \overline{P(x)}
Phủ định "tồn tại" :: \overline{\exists x,\ P(x)}\ \text{là}\ \forall x,\ \overline{P(x)}
# Ghi nhớ
Khi $P\Rightarrow Q$ đúng: $P$ là **điều kiện đủ** để có $Q$; $Q$ là **điều kiện cần** để có $P$.
Khi $P\Leftrightarrow Q$ đúng: $P$ là **điều kiện cần và đủ** để có $Q$.
# Ví dụ
? Phủ định mệnh đề "$\forall x\in\R,\ x^2+1>0$".
"$\exists x\in\R,\ x^2+1\le0$" (mệnh đề phủ định này sai).
? Phát biểu mệnh đề đảo của "Nếu tứ giác là hình vuông thì nó có hai đường chéo bằng nhau". Mệnh đề đảo đúng hay sai?
Đảo: "Nếu tứ giác có hai đường chéo bằng nhau thì nó là hình vuông" — **sai** (hình chữ nhật, hình thang cân).
# Lỗi sai
- Phủ định "$>$" thành "$<$" (đúng phải là "$\le$").
- Nhầm điều kiện cần với điều kiện đủ.
# Liên quan
DS01, CM01
`);
