/* Chuyên đề SỐ HỌC — DS01–DS14, DS38–DS40 */
BK.nap('so', String.raw`
@@ Tập hợp và các tập hợp số
@DS01 | Tập hợp | 6,10 | CB | tap hop, phan tu, tap con, giao, hop, hieu, phan bu, venn | Set
# Khái niệm
**Tập hợp** là một nhóm các đối tượng xác định; mỗi đối tượng gọi là một **phần tử** của tập hợp. Viết $a\in A$ (a thuộc A), $b\notin A$ (b không thuộc A).
Hai cách cho tập hợp:
- **Liệt kê** phần tử: $A=\{0;1;2;3\}$.
- **Chỉ ra tính chất đặc trưng**: $A=\{x\in\N\mid x<4\}$.
Tập hợp không có phần tử nào là **tập rỗng**, kí hiệu $\varnothing$.
# Công thức
Tập con :: A\subset B \iff (\forall x\in A\Rightarrow x\in B)
Giao :: A\cap B=\{x\mid x\in A\ \text{và}\ x\in B\}
Hợp :: A\cup B=\{x\mid x\in A\ \text{hoặc}\ x\in B\}
Hiệu :: A\setminus B=\{x\mid x\in A\ \text{và}\ x\notin B\}
Phần bù (khi $A\subset E$) :: C_EA=E\setminus A
Số tập con của tập có n phần tử :: 2^n
> Ở lớp 6 dùng dấu chấm phẩy ngăn cách phần tử khi có số thập phân, ví dụ $\{1{,}5;\ 2\}$.
# Tính chất
- $\varnothing\subset A$ và $A\subset A$ với mọi tập $A$.
- $A=B\iff A\subset B$ và $B\subset A$.
- $A\cap B\subset A\subset A\cup B$.
- Mỗi phần tử chỉ liệt kê **một lần**, thứ tự liệt kê không quan trọng.
# Hình
venn: hop | Hợp $A\cup B$
venn: giao | Giao $A\cap B$
venn: hieu | Hiệu $A\setminus B$
# Ví dụ
? Cho $A=\{1;2;3;4\}$, $B=\{3;4;5\}$. Tìm $A\cap B$, $A\cup B$, $A\setminus B$, $B\setminus A$.
$A\cap B=\{3;4\}$ (phần tử chung).
$A\cup B=\{1;2;3;4;5\}$ (gộp lại, không viết trùng).
$A\setminus B=\{1;2\}$, $B\setminus A=\{5\}$.
? Cho $A=[-2;3)$, $B=(1;5]$. Tìm $A\cap B$, $A\cup B$ (lớp 10).
Vẽ hai khoảng trên trục số: $A\cap B=(1;3)$, $A\cup B=[-2;5]$.
? Tập $M=\{a;b;c\}$ có bao nhiêu tập con?
$2^3=8$ tập con: $\varnothing,\{a\},\{b\},\{c\},\{a;b\},\{a;c\},\{b;c\},\{a;b;c\}$.
# Dạng bài
- Viết tập hợp bằng hai cách; chuyển từ cách này sang cách kia.
- Tìm giao, hợp, hiệu, phần bù của các tập hợp số (lớp 10: dùng trục số cho khoảng, đoạn, nửa khoảng).
- Đếm số phần tử, số tập con; bài toán thực tế dùng biểu đồ Ven: $|A\cup B|=|A|+|B|-|A\cap B|$.
# Lỗi sai
- Viết $\{3\}\in A$ thay cho $3\in A$ hoặc $\{3\}\subset A$: dấu $\in$ dành cho phần tử, dấu $\subset$ dành cho tập hợp.
- Liệt kê một phần tử hai lần khi lấy hợp.
- Nhầm $\varnothing$ với $\{0\}$: $\{0\}$ có một phần tử là số 0.
- Khi lấy giao/hợp khoảng, quên xét đầu mút có lấy hay không (ngoặc tròn hay vuông).
# Liên quan
DS02, DS37, XS20

@DS02 | Các tập hợp số | 6-10 | CB | so tu nhien, so nguyen, huu ti, vo ti, so thuc, N Z Q R, khoang doan | Number sets
# Khái niệm
- $\N=\{0;1;2;3;\dots\}$: tập hợp **số tự nhiên** (lớp 6); $\N^*$ là số tự nhiên khác 0.
- $\Z=\{\dots;-2;-1;0;1;2;\dots\}$: **số nguyên** (lớp 6).
- $\Q=\left\{\dfrac ab\mid a,b\in\Z,\ b\ne0\right\}$: **số hữu tỉ** (lớp 7) — viết được dưới dạng số thập phân hữu hạn hoặc vô hạn tuần hoàn.
- $\I$: **số vô tỉ** — số thập phân vô hạn **không** tuần hoàn, ví dụ $\sqrt2=1{,}41421\dots$, $\pi=3{,}14159\dots$ (lớp 7).
- $\R=\Q\cup\I$: **số thực** (lớp 7). Mỗi số thực ứng với đúng một điểm trên trục số.
# Công thức
Quan hệ bao hàm :: \N\subset\Z\subset\Q\subset\R
Khoảng :: (a;b)=\{x\in\R\mid a<x<b\}
Đoạn :: [a;b]=\{x\in\R\mid a\le x\le b\}
Nửa khoảng :: [a;b)=\{x\mid a\le x<b\},\quad (a;b]=\{x\mid a<x\le b\}
Khoảng vô hạn :: (a;+\infty),\ [a;+\infty),\ (-\infty;b),\ (-\infty;b],\ (-\infty;+\infty)=\R
# Hình
trucso: -2,3,[) | Nửa khoảng $[-2;3)$: chấm đặc là lấy, chấm rỗng là không lấy
# Ví dụ
? Số nào là số hữu tỉ: $0{,}(3)$; $\sqrt{9}$; $\sqrt5$; $-\dfrac{7}{4}$; $\pi$?
$0{,}(3)=\dfrac13\in\Q$; $\sqrt9=3\in\Q$; $-\dfrac74\in\Q$. Còn $\sqrt5$ và $\pi$ là số vô tỉ.
? Viết $0{,}(36)$ dưới dạng phân số tối giản.
Đặt $x=0{,}3636\dots$ thì $100x=36{,}3636\dots$. Trừ vế: $99x=36\Rightarrow x=\dfrac{36}{99}=\dfrac4{11}$.
# Dạng bài
- Nhận biết số thuộc tập nào; điền kí hiệu $\in,\notin,\subset$.
- Đổi số thập phân vô hạn tuần hoàn ra phân số.
- Biểu diễn khoảng, đoạn trên trục số; tìm giao, hợp các khoảng (lớp 10).
# Lỗi sai
- Cho rằng mọi căn đều là số vô tỉ: $\sqrt{16}=4$ là số hữu tỉ.
- Viết $+\infty$ trong ngoặc vuông: $[1;+\infty]$ là sai, phải là $[1;+\infty)$.
- Coi $\dfrac{22}{7}$ bằng $\pi$: đó chỉ là giá trị gần đúng.
# Liên quan
DS01, DS38, DS39, DS13

@DS38 | Số nguyên và các phép tính | 6 | CB | so nguyen am, cong tru nhan chia so nguyen, quy tac dau, dau ngoac, so doi | Integers
# Khái niệm
Số nguyên gồm số nguyên dương, số 0 và số nguyên âm. Hai số **đối nhau** có tổng bằng 0: số đối của $a$ là $-a$.
# Quy tắc
- **Cộng hai số cùng dấu:** cộng hai phần số tự nhiên rồi đặt dấu chung trước kết quả.
- **Cộng hai số khác dấu:** lấy số lớn trừ số nhỏ (phần số tự nhiên), đặt dấu của số có phần số tự nhiên lớn hơn.
- **Trừ:** $a-b=a+(-b)$.
- **Nhân, chia:** cùng dấu được kết quả dương, khác dấu được kết quả âm.
- **Bỏ dấu ngoặc:** trước ngoặc có dấu "−" thì đổi dấu mọi số hạng trong ngoặc; có dấu "+" thì giữ nguyên.
# Công thức
Quy tắc dấu :: (+)(+)=(+),\quad(-)(-)=(+),\quad(+)(-)=(-)
Bỏ ngoặc :: a-(b-c+d)=a-b+c-d
Lũy thừa số âm :: (-a)^{2k}=a^{2k},\quad(-a)^{2k+1}=-a^{2k+1}
# Ví dụ
? Tính $(-25)+40-(-13)-28$.
$=-25+40+13-28=(40+13)-(25+28)=53-53=0$.
? Tính nhanh $(-4)\cdot 125\cdot(-25)\cdot(-8)$.
Có ba thừa số âm nên tích âm: $-(4\cdot25)\cdot(125\cdot8)=-100\cdot1000=-100\,000$.
# Lỗi sai
- Viết $-3^2=9$: đúng là $-3^2=-9$, còn $(-3)^2=9$.
- Bỏ ngoặc có dấu trừ phía trước nhưng chỉ đổi dấu số hạng đầu.
- Đếm sai số thừa số âm khi xác định dấu của tích.
# Liên quan
DS02, DS03, DS12

@DS39 | Số hữu tỉ | 7 | CB | so huu ti, phan so, so thap phan vo han tuan hoan, so sanh so huu ti | Rational numbers
# Khái niệm
Số hữu tỉ là số viết được dưới dạng $\dfrac ab$ với $a,b\in\Z$, $b\ne0$. Mỗi số hữu tỉ có nhiều cách viết bằng phân số; dạng tối giản là duy nhất (mẫu dương).
Phân số tối giản có mẫu dương **chỉ** có ước nguyên tố 2 và 5 thì viết được thành số thập phân hữu hạn; ngược lại là số thập phân vô hạn tuần hoàn.
# Công thức
Cộng, trừ :: \frac ab\pm\frac cb=\frac{a\pm c}{b}
Nhân :: \frac ab\cdot\frac cd=\frac{ac}{bd}
Chia :: \frac ab:\frac cd=\frac ab\cdot\frac dc\quad(c\ne0)
Quy tắc chuyển vế :: x+a=b\iff x=b-a
# Ví dụ
? So sánh $-\dfrac{5}{6}$ và $-\dfrac{7}{9}$.
Quy đồng mẫu 18: $-\dfrac{15}{18}$ và $-\dfrac{14}{18}$. Vì $-15<-14$ nên $-\dfrac56<-\dfrac79$.
? Tìm $x$: $\dfrac23x-\dfrac12=\dfrac56$.
$\dfrac23x=\dfrac56+\dfrac12=\dfrac43\Rightarrow x=\dfrac43:\dfrac23=2$.
# Lỗi sai
- So sánh hai số âm như so sánh hai số dương (số âm có giá trị tuyệt đối lớn hơn thì nhỏ hơn).
- Chuyển vế mà không đổi dấu.
# Liên quan
DS02, DS07, DS08

@DS03 | Tính chất của phép toán | 6-7 | CB | giao hoan, ket hop, phan phoi, thu tu thuc hien phep tinh, tinh nhanh | Properties of operations
# Tính chất
- **Giao hoán:** $a+b=b+a$; $ab=ba$.
- **Kết hợp:** $(a+b)+c=a+(b+c)$; $(ab)c=a(bc)$.
- **Phân phối của phép nhân đối với phép cộng (trừ):** $a(b\pm c)=ab\pm ac$.
- **Phần tử trung hòa:** $a+0=a$; $a\cdot1=a$. Mọi số nhân 0 bằng 0.
# Công thức
Phân phối :: a(b+c)=ab+ac
Đặt thừa số chung :: ab+ac-ad=a(b+c-d)
# Ghi nhớ
**Thứ tự thực hiện phép tính:** Lũy thừa → Nhân, chia (từ trái sang phải) → Cộng, trừ (từ trái sang phải). Có ngoặc thì làm theo thứ tự $(\ )\to[\ ]\to\{\ \}$.
# Ví dụ
? Tính nhanh $37\cdot 68+37\cdot 32$.
$=37\cdot(68+32)=37\cdot100=3700$.
? Tính nhanh $25\cdot 17\cdot 4$.
$=(25\cdot4)\cdot17=100\cdot17=1700$.
? Tính $2\cdot 3^2-[48:(10-2)+4]$.
$=2\cdot9-[48:8+4]=18-10=8$.
# Lỗi sai
- Thực hiện cộng trước nhân: $2+3\cdot4\ne20$, đúng là $14$.
- "Phân phối" phép nhân vào phép nhân: $2(3\cdot4)\ne6\cdot8$.
- Thực hiện chia từ phải sang trái: $24:4:2=3$, không phải $12$.
# Liên quan
DS38, DS12

@@ Chia hết và số nguyên tố
@DS04 | Dấu hiệu chia hết | 6 | CB | chia het cho 2 3 5 9, chia het cho 4 8 11 25, tinh chat chia het cua tong | Divisibility rules
# Khái niệm
Số tự nhiên $a$ **chia hết** cho số tự nhiên $b\ne0$ nếu có số tự nhiên $k$ sao cho $a=bk$; viết $a\ \vdots\ b$. Khi đó $a$ là **bội** của $b$, $b$ là **ước** của $a$.
# Bảng
gen: chiahet
# Tính chất
- Nếu $a\ \vdots\ m$ và $b\ \vdots\ m$ thì $(a\pm b)\ \vdots\ m$.
- Nếu $a\ \vdots\ m$ và $b\not\vdots\ m$ thì $(a\pm b)\not\vdots\ m$.
- Nếu $a\ \vdots\ m$ và $a\ \vdots\ n$ với $m,n$ **nguyên tố cùng nhau** thì $a\ \vdots\ mn$ (chia hết cho 6 ⇔ chia hết cho 2 và 3).
- Số chia hết cho 9 thì chia hết cho 3 (điều ngược lại không đúng).
# Ví dụ
? Điền chữ số vào dấu * để $\overline{4*5}$ chia hết cho 9.
Tổng chữ số $4+*+5=9+*$ chia hết cho 9 ⇒ $*\in\{0;9\}$. Được 405 và 495.
? Tìm $a,b$ để $\overline{a12b}$ chia hết cho cả 2, 3, 5 và 9.
Chia hết cho 2 và 5 ⇒ $b=0$. Chia hết cho 9 ⇒ $a+1+2+0=a+3\ \vdots\ 9$ ⇒ $a=6$. Số cần tìm: 6120.
# Lỗi sai
- Dùng tổng chữ số để xét chia hết cho 4 hoặc 8 (sai — phải xét chữ số tận cùng).
- Suy luận "chia hết cho 4 và 6 thì chia hết cho 24": sai vì 4 và 6 không nguyên tố cùng nhau (ví dụ 12).
# Liên quan
DS05, DS06, DS30

@DS05 | Số nguyên tố – Phân tích ra thừa số nguyên tố | 6 | CB | so nguyen to, hop so, thua so nguyen to, sang Eratosthenes, so uoc | Prime numbers
# Khái niệm
- **Số nguyên tố** là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó: 2, 3, 5, 7, 11, 13…
- **Hợp số** là số tự nhiên lớn hơn 1 có nhiều hơn hai ước.
- Số 0 và số 1 **không** là số nguyên tố, cũng không là hợp số. Số 2 là số nguyên tố chẵn duy nhất.
- Mỗi hợp số đều **phân tích được ra thừa số nguyên tố** theo một cách duy nhất (không kể thứ tự).
# Công thức
Dạng phân tích :: n=p_1^{a_1}\cdot p_2^{a_2}\cdots p_k^{a_k}
Số ước của n :: (a_1+1)(a_2+1)\cdots(a_k+1)
> Kiểm tra $n$ có nguyên tố không: chỉ cần thử chia cho các số nguyên tố $p\le\sqrt n$.
# Ví dụ
? Phân tích 360 ra thừa số nguyên tố và tính số ước của 360.
Chia liên tiếp: $360=2\cdot180=2^2\cdot90=2^3\cdot45=2^3\cdot3^2\cdot5$.
Số ước: $(3+1)(2+1)(1+1)=24$.
? 221 có phải số nguyên tố không?
$\sqrt{221}\approx14{,}9$. Thử các số nguyên tố 2, 3, 5, 7, 11, 13: $221=13\cdot17$ nên 221 là hợp số.
# Công cụ
ucln
# Lỗi sai
- Cho rằng số lẻ nào cũng là số nguyên tố (9, 15, 21… là hợp số).
- Viết $360=2^3\cdot9\cdot5$: 9 chưa phải thừa số nguyên tố.
# Liên quan
DS04, DS06, BT02

@DS06 | Ước chung lớn nhất – Bội chung nhỏ nhất | 6 | CB | UCLN, BCNN, uoc chung, boi chung, nguyen to cung nhau, rut gon phan so | Greatest common divisor, least common multiple
# Khái niệm
- **ƯCLN** của hai hay nhiều số là số lớn nhất trong tập các ước chung.
- **BCNN** của hai hay nhiều số là số nhỏ nhất **khác 0** trong tập các bội chung.
- Hai số có ƯCLN bằng 1 gọi là **nguyên tố cùng nhau**.
# Quy tắc
**Tìm ƯCLN:** phân tích ra thừa số nguyên tố → chọn thừa số **chung** → lấy số mũ **nhỏ nhất** → nhân lại.
**Tìm BCNN:** phân tích ra thừa số nguyên tố → chọn thừa số **chung và riêng** → lấy số mũ **lớn nhất** → nhân lại.
# Công thức
Liên hệ :: \text{ƯCLN}(a,b)\cdot\text{BCNN}(a,b)=a\cdot b
Ước chung :: \text{ƯC}(a,b)=\text{Ư}\big(\text{ƯCLN}(a,b)\big)
Bội chung :: \text{BC}(a,b)=\text{B}\big(\text{BCNN}(a,b)\big)
# Ví dụ
? Tìm ƯCLN và BCNN của 84 và 180.
$84=2^2\cdot3\cdot7$, $180=2^2\cdot3^2\cdot5$.
ƯCLN $=2^2\cdot3=12$; BCNN $=2^2\cdot3^2\cdot5\cdot7=1260$.
Kiểm tra: $12\cdot1260=15120=84\cdot180$. ✓
? Có 48 quyển vở và 64 cái bút chia đều thành các phần quà giống nhau. Chia được nhiều nhất bao nhiêu phần?
Số phần là ước chung lớn nhất của 48 và 64: $\text{ƯCLN}(48,64)=16$ phần, mỗi phần 3 vở và 4 bút.
? Hai xe buýt cùng rời bến lúc 6 giờ, xe A cứ 12 phút, xe B cứ 18 phút quay lại bến. Lần tiếp theo hai xe cùng ở bến lúc mấy giờ?
$\text{BCNN}(12,18)=36$ phút ⇒ lúc 6 giờ 36 phút.
# Dạng bài
- **"Nhiều nhất, lớn nhất, chia đều"** → ƯCLN.
- **"Ít nhất, nhỏ nhất, cùng lúc lặp lại"** → BCNN.
- Tìm số chia hết khi xếp hàng 2, 3, 4… đều thừa 1 → $x-1$ là bội chung.
# Công cụ
ucln
# Lỗi sai
- Lấy số mũ lớn nhất khi tìm ƯCLN (nhầm với BCNN).
- Quên thừa số riêng khi tìm BCNN.
- Dùng công thức ƯCLN·BCNN = tích cho **ba** số (chỉ đúng với hai số).
# Liên quan
DS05, DS07

@@ Phân số – Số thập phân – Tỉ lệ
@DS07 | Phân số | 6 | CB | phan so, rut gon, quy dong, so sanh phan so, hon so, phan so toi gian | Fractions
# Khái niệm
Phân số $\dfrac ab$ với $a,b\in\Z$, $b\ne0$; $a$ là tử số, $b$ là mẫu số. Phân số **tối giản** khi ƯCLN$(|a|,|b|)=1$.
# Công thức
Tính chất cơ bản :: \frac ab=\frac{a\cdot m}{b\cdot m}=\frac{a:n}{b:n}\quad(m\ne0,\ n\in\text{ƯC}(a,b))
Hai phân số bằng nhau :: \frac ab=\frac cd\iff ad=bc
Cộng khác mẫu :: \frac ab+\frac cd=\frac{ad+bc}{bd}
Nhân :: \frac ab\cdot\frac cd=\frac{ac}{bd}
Chia :: \frac ab:\frac cd=\frac ab\cdot\frac dc
Phân số của một số :: \frac mn\ \text{của}\ a\ \text{là}\ a\cdot\frac mn
Tìm một số biết giá trị phân số :: \frac mn\ \text{của nó bằng}\ b\Rightarrow \text{số đó}=b:\frac mn
# Quy tắc
**Quy đồng mẫu:** tìm mẫu chung (thường là BCNN các mẫu) → tìm thừa số phụ → nhân cả tử và mẫu với thừa số phụ.
**So sánh:** cùng mẫu (dương) thì so sánh tử; khác mẫu thì quy đồng, hoặc so sánh với 1, hoặc dùng phân số trung gian.
# Hình
phanso: 3,5 | Phân số $\dfrac35$: chia hình thành 5 phần bằng nhau, lấy 3 phần
# Ví dụ
? Rút gọn $\dfrac{84}{180}$.
ƯCLN$(84,180)=12$ ⇒ $\dfrac{84}{180}=\dfrac{7}{15}$.
? Tính $\dfrac{5}{12}-\dfrac{3}{8}+\dfrac{1}{6}$.
Mẫu chung 24: $\dfrac{10}{24}-\dfrac{9}{24}+\dfrac{4}{24}=\dfrac{5}{24}$.
? Lớp có 40 học sinh, $\dfrac38$ số học sinh đạt loại giỏi. Hỏi có bao nhiêu học sinh giỏi?
$40\cdot\dfrac38=15$ học sinh.
# Công cụ
phanso
# Lỗi sai
- Cộng tử với tử, mẫu với mẫu: $\dfrac12+\dfrac13\ne\dfrac25$.
- Rút gọn kiểu "gạch số": $\dfrac{16}{64}$ gạch 6 được $\dfrac14$ chỉ là trùng hợp; $\dfrac{x+2}{x+5}\ne\dfrac25$.
- Chia phân số mà quên nghịch đảo số chia.
# Liên quan
DS06, DS39, DS08, DS19

@DS08 | Số thập phân – Làm tròn | 6-7 | CB | so thap phan, lam tron, uoc luong, chu so co nghia | Decimals
# Khái niệm
Phân số thập phân là phân số có mẫu là lũy thừa của 10; viết được dưới dạng số thập phân: $\dfrac{37}{100}=0{,}37$.
**Làm tròn** đến một hàng: nhìn chữ số ngay bên phải hàng đó — nếu **nhỏ hơn 5** thì giữ nguyên và bỏ các chữ số sau; nếu **lớn hơn hoặc bằng 5** thì cộng thêm 1 vào hàng làm tròn.
# Công thức
Nhân với 10ⁿ :: \text{dịch dấu phẩy sang phải } n \text{ chữ số}
Chia cho 10ⁿ :: \text{dịch dấu phẩy sang trái } n \text{ chữ số}
Độ chính xác (lớp 7) :: \text{làm tròn đến hàng } d \Rightarrow \text{sai số} \le \tfrac d2
# Ví dụ
? Làm tròn $3{,}14159$ đến hàng phần trăm và hàng phần nghìn.
Hàng phần trăm: chữ số sau là 1 < 5 ⇒ $3{,}14$. Hàng phần nghìn: chữ số sau là 5 ⇒ $3{,}142$.
? Làm tròn $\sqrt2=1{,}41421\dots$ với độ chính xác $0{,}005$.
Độ chính xác $0{,}005$ ⇒ làm tròn đến hàng phần trăm: $\sqrt2\approx1{,}41$.
# Lỗi sai
- Làm tròn "dây chuyền": $2{,}449\to2{,}45\to2{,}5$ là sai; làm tròn $2{,}449$ đến hàng phần mười được $2{,}4$.
- Khi làm tròn số nguyên đến hàng trăm, quên thay các chữ số bỏ đi bằng chữ số 0: $1\,276\approx1\,300$.
# Liên quan
DS07, DS40

@DS40 | Số gần đúng – Sai số | 7,10 | CB | so gan dung, sai so tuyet doi, sai so tuong doi, do chinh xac | Approximation and error
# Khái niệm
Số $a$ biểu thị giá trị gần đúng của số đúng $\bar a$. **Sai số tuyệt đối** $\Delta_a=|\bar a-a|$. Nếu $\Delta_a\le d$ thì $d$ gọi là **độ chính xác**, viết $\bar a=a\pm d$.
**Sai số tương đối** $\delta_a=\dfrac{\Delta_a}{|a|}\le\dfrac d{|a|}$ — cho biết phép đo "tốt" đến đâu.
# Công thức
Sai số tuyệt đối :: \Delta_a=|\bar a-a|\le d
Sai số tương đối :: \delta_a=\frac{\Delta_a}{|a|}\le\frac{d}{|a|}
# Ví dụ
? Đo chiều dài một cây cầu được $152\ \text{m}\pm0{,}2\ \text{m}$, đo chiều cao một cái cây được $15\ \text{m}\pm0{,}1\ \text{m}$. Phép đo nào chính xác hơn?
$\delta_1\le\dfrac{0{,}2}{152}\approx0{,}13\%$, $\delta_2\le\dfrac{0{,}1}{15}\approx0{,}67\%$. Phép đo cây cầu chính xác hơn.
# Ghi nhớ
Quy tròn số gần đúng: nếu độ chính xác đến hàng nào (chẳng hạn $d=0{,}05$ thuộc hàng phần trăm) thì quy tròn đến **hàng liền trước** hàng đó (hàng phần mười).
# Liên quan
DS08

@DS09 | Tỉ số – Tỉ số phần trăm | 6 | CB | ti so, phan tram, ti le ban do, giam gia, tang gia | Ratio and percentage
# Khái niệm
**Tỉ số** của $a$ và $b$ ($b\ne0$) là thương $a:b$, viết $\dfrac ab$. Hai đại lượng cùng loại phải **cùng đơn vị** trước khi lập tỉ số.
**Tỉ số phần trăm** của $a$ và $b$ là $\dfrac ab\cdot100\%$.
# Công thức
Tỉ số phần trăm :: \frac ab\cdot100\%
Tìm m% của a :: a\cdot\frac{m}{100}
Tìm số biết m% của nó bằng b :: b:\frac{m}{100}
Tăng m% :: a\left(1+\frac m{100}\right)
Giảm m% :: a\left(1-\frac m{100}\right)
Tỉ lệ bản đồ :: \text{tỉ lệ}=\frac{\text{khoảng cách trên bản đồ}}{\text{khoảng cách thực tế}}
# Ví dụ
? Một chiếc áo giá 250 000 đồng, giảm giá 20%. Hỏi giá mới?
$250\,000\cdot(1-0{,}2)=200\,000$ đồng.
? Giá một mặt hàng tăng 10% rồi giảm 10%. Giá cuối so với ban đầu thế nào?
$a\cdot1{,}1\cdot0{,}9=0{,}99a$: **giảm 1%**, không phải giữ nguyên.
? Trên bản đồ tỉ lệ $1:500\,000$, hai thành phố cách nhau 8 cm. Khoảng cách thực tế?
$8\cdot500\,000=4\,000\,000$ cm $=40$ km.
# Lỗi sai
- Lập tỉ số khi hai đại lượng khác đơn vị (30 phút và 2 giờ phải đổi cùng đơn vị).
- Tăng rồi giảm cùng một số phần trăm cho rằng trở về giá cũ.
# Liên quan
DS07, TT05, DS10

@DS10 | Tỉ lệ thức – Dãy tỉ số bằng nhau | 7 | CB | ti le thuc, day ti so bang nhau, trung ti ngoai ti, chia ti le | Proportion
# Khái niệm
**Tỉ lệ thức** là đẳng thức của hai tỉ số $\dfrac ab=\dfrac cd$ (hay $a:b=c:d$). $a,d$ là các **ngoại tỉ**; $b,c$ là các **trung tỉ**.
# Công thức
Tính chất cơ bản :: \frac ab=\frac cd\iff ad=bc
Dãy tỉ số bằng nhau :: \frac ab=\frac cd=\frac ef=\frac{a+c+e}{b+d+f}=\frac{a-c+e}{b-d+f}
> Các mẫu tổng phải khác 0.
# Tính chất
Từ $ad=bc$ (các số khác 0) lập được 4 tỉ lệ thức: $\dfrac ab=\dfrac cd$; $\dfrac ac=\dfrac bd$; $\dfrac db=\dfrac ca$; $\dfrac dc=\dfrac ba$.
# Ví dụ
? Tìm $x$: $\dfrac{x}{15}=\dfrac{-4}{6}$.
$6x=15\cdot(-4)=-60\Rightarrow x=-10$.
? Tìm $x,y$ biết $\dfrac x3=\dfrac y5$ và $x+y=32$.
$\dfrac x3=\dfrac y5=\dfrac{x+y}{3+5}=\dfrac{32}8=4\Rightarrow x=12,\ y=20$.
? Ba lớp góp 240 quyển sách tỉ lệ với số học sinh 40, 45, 35. Mỗi lớp góp bao nhiêu?
$\dfrac a{40}=\dfrac b{45}=\dfrac c{35}=\dfrac{240}{120}=2$ ⇒ $a=80,\ b=90,\ c=70$ quyển.
# Dạng bài
- Tìm số hạng chưa biết của tỉ lệ thức.
- Tìm hai, ba số biết tổng (hiệu) và tỉ số → dùng dãy tỉ số bằng nhau.
- Biết tích $xy$ và tỉ số $\dfrac x a=\dfrac y b$ → đặt $x=ak,\ y=bk$.
- Chứng minh tỉ lệ thức mới từ tỉ lệ thức đã cho → đặt $\dfrac ab=\dfrac cd=k$.
# Lỗi sai
- Áp dụng dãy tỉ số với tích: $\dfrac x2=\dfrac y3\not\Rightarrow\dfrac{xy}{6}=\dfrac x2$. Phải đặt $x=2k,\ y=3k$.
- Không kiểm tra mẫu tổng khác 0.
# Liên quan
DS09, DS11, HH19

@DS11 | Đại lượng tỉ lệ thuận – tỉ lệ nghịch | 7 | CB | ti le thuan, ti le nghich, he so ti le, chia ti le | Direct and inverse proportion
# Khái niệm
- $y$ **tỉ lệ thuận** với $x$ theo hệ số $k\ne0$ nếu $y=kx$. Khi đó $x$ tỉ lệ thuận với $y$ theo hệ số $\dfrac1k$.
- $y$ **tỉ lệ nghịch** với $x$ theo hệ số $a\ne0$ nếu $y=\dfrac ax$ (hay $xy=a$). Khi đó $x$ cũng tỉ lệ nghịch với $y$ theo hệ số $a$.
# Công thức
Tỉ lệ thuận :: y=kx\Rightarrow\frac{y_1}{x_1}=\frac{y_2}{x_2}=k,\quad\frac{x_1}{x_2}=\frac{y_1}{y_2}
Tỉ lệ nghịch :: y=\frac ax\Rightarrow x_1y_1=x_2y_2=a,\quad\frac{x_1}{x_2}=\frac{y_2}{y_1}
# Hình
bac1 | Đồ thị $y=ax$ của đại lượng tỉ lệ thuận là đường thẳng qua gốc tọa độ
# Ví dụ
? 5 m dây đồng nặng 43 g. 12 m dây cùng loại nặng bao nhiêu?
Khối lượng tỉ lệ thuận với chiều dài: $\dfrac{m}{12}=\dfrac{43}5\Rightarrow m=103{,}2$ g.
? 8 công nhân làm xong một việc trong 15 ngày. 12 công nhân (năng suất như nhau) làm xong trong bao lâu?
Số người và số ngày tỉ lệ nghịch: $8\cdot15=12\cdot t\Rightarrow t=10$ ngày.
? Chia số 180 thành ba phần tỉ lệ nghịch với 3, 4, 6.
Tỉ lệ nghịch với 3, 4, 6 ⇔ tỉ lệ thuận với $\dfrac13,\dfrac14,\dfrac16$. Nhân với BCNN$(3,4,6)=12$: tỉ lệ thuận với 4, 3, 2.
$\dfrac a4=\dfrac b3=\dfrac c2=\dfrac{180}{9}=20\Rightarrow a=80,\ b=60,\ c=40$.
# Lỗi sai
- Nhận dạng sai: "càng nhiều người thì càng ít ngày" là **tỉ lệ nghịch**.
- Chia tỉ lệ nghịch mà chia trực tiếp theo 3, 4, 6.
# Liên quan
DS10, GT02, TT02

@@ Lũy thừa – Căn – Giá trị tuyệt đối
@DS12 | Lũy thừa | 6-7 | CB | luy thua, so mu, co so, nhan chia luy thua cung co so, luy thua cua luy thua, so mu am | Powers, exponents
# Khái niệm
Lũy thừa bậc $n$ của $a$ là tích của $n$ thừa số $a$: $a^n=\underbrace{a\cdot a\cdots a}_{n}$ ($a$ là **cơ số**, $n$ là **số mũ**). Quy ước $a^1=a$, $a^0=1$ ($a\ne0$).
# Công thức
Nhân cùng cơ số :: a^m\cdot a^n=a^{m+n}
Chia cùng cơ số :: a^m:a^n=a^{m-n}\quad(a\ne0,\ m\ge n)
Lũy thừa của lũy thừa :: \left(a^m\right)^n=a^{mn}
Lũy thừa của tích :: (ab)^n=a^nb^n
Lũy thừa của thương :: \left(\frac ab\right)^n=\frac{a^n}{b^n}
Số mũ âm (lớp 11) :: a^{-n}=\frac1{a^n}
Số mũ hữu tỉ (lớp 11) :: a^{\frac mn}=\sqrt[n]{a^m}\quad(a>0)
# Ví dụ
? Viết gọn $2^3\cdot2^5:2^4$.
$=2^{3+5-4}=2^4=16$.
? So sánh $2^{300}$ và $3^{200}$.
$2^{300}=(2^3)^{100}=8^{100}$, $3^{200}=(3^2)^{100}=9^{100}$. Vì $8<9$ nên $2^{300}<3^{200}$.
? Tìm chữ số tận cùng của $7^{2026}$.
Tận cùng của $7^n$ lặp theo chu kì 4: 7, 9, 3, 1. Vì $2026=4\cdot506+2$ nên tận cùng là 9.
# Lỗi sai
- $a^m\cdot a^n=a^{m\cdot n}$ (sai, phải cộng số mũ).
- $2^3\cdot3^2=6^5$ (không cùng cơ số, không cùng số mũ thì không gộp được).
- $(a+b)^2=a^2+b^2$ (sai, xem [[DS17]]).
- $(-2)^4$ và $-2^4$: lần lượt là $16$ và $-16$.
# Liên quan
DS38, DS13, DS34, BT05

@DS13 | Căn bậc hai – Căn bậc ba | 7,9 | CB | can bac hai, can bac ba, can thuc, truc can thuc, khu mau, dua thua so ra ngoai dau can, dieu kien xac dinh | Square root, cube root
# Khái niệm
- **Căn bậc hai số học** của $a\ge0$ là số $x\ge0$ sao cho $x^2=a$, kí hiệu $\sqrt a$ (lớp 7). Số dương $a$ có hai căn bậc hai là $\sqrt a$ và $-\sqrt a$.
- **Căn bậc ba** của $a$ là số $x$ sao cho $x^3=a$, kí hiệu $\sqrt[3]a$; mọi số thực đều có đúng một căn bậc ba (lớp 9).
- $\sqrt{A}$ xác định (có nghĩa) khi $A\ge0$.
# Công thức
Hằng đẳng thức căn :: \sqrt{A^2}=|A|
Khai phương tích :: \sqrt{AB}=\sqrt A\cdot\sqrt B\quad(A,B\ge0)
Khai phương thương :: \sqrt{\frac AB}=\frac{\sqrt A}{\sqrt B}\quad(A\ge0,\ B>0)
Đưa thừa số ra ngoài :: \sqrt{A^2B}=|A|\sqrt B\quad(B\ge0)
Trục căn ở mẫu :: \frac{1}{\sqrt a}=\frac{\sqrt a}{a},\qquad \frac{1}{\sqrt a+\sqrt b}=\frac{\sqrt a-\sqrt b}{a-b}
Căn bậc ba :: \sqrt[3]{a^3}=a,\quad \sqrt[3]{ab}=\sqrt[3]a\cdot\sqrt[3]b
# Ví dụ
? Rút gọn $\sqrt{72}+\sqrt{50}-3\sqrt{8}$.
$=6\sqrt2+5\sqrt2-6\sqrt2=5\sqrt2$.
? Trục căn thức ở mẫu: $\dfrac{4}{\sqrt5-1}$.
$=\dfrac{4(\sqrt5+1)}{(\sqrt5-1)(\sqrt5+1)}=\dfrac{4(\sqrt5+1)}{4}=\sqrt5+1$.
? Rút gọn $\sqrt{(2-\sqrt5)^2}$.
$=|2-\sqrt5|=\sqrt5-2$ (vì $\sqrt5>2$).
? Tìm điều kiện xác định của $\sqrt{3-2x}+\dfrac1{\sqrt{x+1}}$.
Cần $3-2x\ge0$ và $x+1>0$ ⇔ $-1<x\le\dfrac32$.
# Dạng bài
- Tìm điều kiện xác định; tính giá trị; rút gọn biểu thức chứa căn.
- Trục căn thức ở mẫu bằng biểu thức liên hợp.
- Rút gọn biểu thức rồi tìm $x$ để biểu thức thỏa điều kiện (bài cuối đề tuyển sinh lớp 10).
# Lỗi sai
- $\sqrt{a+b}=\sqrt a+\sqrt b$ (sai): $\sqrt{9+16}=5\ne7$.
- $\sqrt{x^2}=x$ (thiếu trị tuyệt đối).
- Viết $\sqrt{16}=\pm4$: căn bậc hai **số học** luôn không âm.
- Rút gọn xong quên đối chiếu điều kiện xác định.
# Công cụ
canbac
# Liên quan
DS02, DS12, DS23, BT06

@DS14 | Giá trị tuyệt đối | 7 | CB | gia tri tuyet doi, khoang cach tren truc so, phuong trinh chua dau gia tri tuyet doi | Absolute value
# Khái niệm
Giá trị tuyệt đối của $x$, kí hiệu $|x|$, là **khoảng cách** từ điểm $x$ đến điểm 0 trên trục số.
# Công thức
Định nghĩa :: |x|=\begin{cases}x&\text{khi } x\ge0\\-x&\text{khi } x<0\end{cases}
Khoảng cách hai điểm :: |a-b|=\text{khoảng cách giữa } a \text{ và } b
Bất đẳng thức (nâng cao) :: |a+b|\le|a|+|b|,\ \text{dấu "=" khi } ab\ge0
# Tính chất
- $|x|\ge0$; $|x|=0\iff x=0$; $|-x|=|x|$; $|x|\ge x$.
- $|x|=a\ (a\ge0)\iff x=\pm a$.
- $|x|<a\iff -a<x<a$; $|x|>a\iff x<-a$ hoặc $x>a$.
# Ví dụ
? Tìm $x$: $|2x-3|=5$.
$2x-3=5\Rightarrow x=4$ hoặc $2x-3=-5\Rightarrow x=-1$.
? Tìm giá trị nhỏ nhất của $A=|x-1|+|x-5|$.
$A=|x-1|+|5-x|\ge|x-1+5-x|=4$. Dấu "=" khi $(x-1)(5-x)\ge0\iff1\le x\le5$. Vậy $\min A=4$.
# Lỗi sai
- Cho rằng $|-x|=x$ với mọi $x$ (sai khi $x<0$).
- Phương trình $|f(x)|=g(x)$ quên điều kiện $g(x)\ge0$.
# Liên quan
DS24, DS13

@DS24 | Phương trình chứa dấu giá trị tuyệt đối | 7-10 | NC | phuong trinh tri tuyet doi, |A|=B, |A|=|B|, chia khoang | Absolute value equations
# Khái niệm
Phương trình có ẩn nằm trong dấu giá trị tuyệt đối. Không có trong SGK chính khóa như một bài riêng — thường gặp trong đề học sinh giỏi, tuyển sinh chuyên.
# Công thức
Dạng 1 :: |A|=B\iff\begin{cases}B\ge0\\A=\pm B\end{cases}
Dạng 2 :: |A|=|B|\iff A=B\ \text{hoặc}\ A=-B
Bình phương hai vế :: |A|=|B|\iff A^2=B^2
# Phương pháp
1. Dùng định nghĩa (xét dấu biểu thức trong trị tuyệt đối).
2. Có nhiều dấu trị tuyệt đối: lập **bảng xét dấu**, chia trục số thành các khoảng, giải trên từng khoảng rồi đối chiếu.
3. Đặt ẩn phụ $t=|x|\ge0$ khi phương trình chỉ chứa $|x|$ và $x^2$.
# Ví dụ
? Giải $|x-2|=3x-4$.
Điều kiện $3x-4\ge0\iff x\ge\dfrac43$.
$x-2=3x-4\Rightarrow x=1$ (loại vì $1<\dfrac43$); $x-2=-(3x-4)\Rightarrow x=\dfrac32$ (nhận). Nghiệm $x=\dfrac32$.
? Giải $|x+1|+|x-2|=5$.
Xét $x<-1$: $-2x+1=5\Rightarrow x=-2$ ✓. Xét $-1\le x<2$: $3=5$ vô lí. Xét $x\ge2$: $2x-1=5\Rightarrow x=3$ ✓. Nghiệm $x\in\{-2;3\}$.
? Giải $x^2-4|x|+3=0$.
Đặt $t=|x|\ge0$: $t^2-4t+3=0\Rightarrow t=1$ hoặc $t=3$ ⇒ $x\in\{\pm1;\pm3\}$.
# Lỗi sai
- Quên điều kiện $B\ge0$ ở dạng $|A|=B$.
- Chia khoảng xong không đối chiếu nghiệm với khoảng đang xét.
# Liên quan
DS14, DS20, DS21
`);
