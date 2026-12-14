/* Chuyên đề TỔ HỢP – XÁC SUẤT — XS16–XS27 */
BK.nap('xs', String.raw`
@@ Đếm và tổ hợp
@XS16 | Quy tắc cộng, quy tắc nhân, sơ đồ hình cây | 10 | CB | quy tac cong, quy tac nhan, so do cay, dem | Counting principles
# Phát biểu
- **Quy tắc cộng:** một công việc được thực hiện theo **một trong** hai phương án (không trùng nhau), phương án 1 có $m$ cách, phương án 2 có $n$ cách ⇒ có $m+n$ cách.
- **Quy tắc nhân:** công việc gồm **hai công đoạn liên tiếp**, công đoạn 1 có $m$ cách, công đoạn 2 có $n$ cách ⇒ có $m\cdot n$ cách.
# Ví dụ
? Có bao nhiêu số tự nhiên có 3 chữ số khác nhau lập từ các chữ số 1, 2, 3, 4, 5?
Chữ số hàng trăm 5 cách, hàng chục 4 cách, hàng đơn vị 3 cách: $5\cdot4\cdot3=60$ số.
? Có bao nhiêu số chẵn có 3 chữ số khác nhau lập từ 0, 1, 2, 3, 4?
Tận cùng 0: $4\cdot3=12$. Tận cùng 2 hoặc 4: hàng trăm 3 cách (khác 0 và khác chữ số cuối), hàng chục 3 cách ⇒ $2\cdot9=18$. Tổng $30$ số.
# Lỗi sai
- Quên trường hợp chữ số 0 không đứng đầu.
- Dùng quy tắc nhân khi các phương án là **lựa chọn thay thế** (phải dùng quy tắc cộng).
# Liên quan
XS17, XS19

@XS17 | Hoán vị | 10 | CB | hoan vi, giai thua, n!, xep hang, xep cho | Permutations
# Công thức
Số hoán vị n phần tử :: P_n=n!=n(n-1)\cdots2\cdot1,\quad0!=1
Hoán vị vòng quanh (mở rộng) :: (n-1)!
# Ví dụ
? Xếp 5 bạn ngồi vào một hàng 5 ghế. Có bao nhiêu cách? Nếu hai bạn A, B luôn ngồi cạnh nhau?
$5!=120$ cách. Coi A, B là một khối: $4!\cdot2!=48$ cách.
# Công cụ
tohop
# Liên quan
XS18, XS19

@XS18 | Chỉnh hợp | 10 | CB | chinh hop, A n k, chon co thu tu | Arrangements
# Công thức
Chỉnh hợp chập k của n :: A_n^k=\frac{n!}{(n-k)!}=n(n-1)\cdots(n-k+1)
# Ví dụ
? Lớp có 30 học sinh. Có bao nhiêu cách chọn lớp trưởng, lớp phó, bí thư (không kiêm nhiệm)?
$A_{30}^3=30\cdot29\cdot28=24\,360$.
# Ghi nhớ
**Có thứ tự** (vai trò khác nhau) → chỉnh hợp; **không thứ tự** → tổ hợp.
# Công cụ
tohop
# Liên quan
XS17, XS19

@XS19 | Tổ hợp | 10 | CB | to hop, C n k, chon khong thu tu, tinh chat to hop, Pascal | Combinations
# Công thức
Tổ hợp chập k của n :: C_n^k=\frac{n!}{k!\,(n-k)!}
Tính chất đối xứng :: C_n^k=C_n^{n-k}
Hằng đẳng thức Pascal :: C_{n-1}^{k-1}+C_{n-1}^{k}=C_n^k
Liên hệ :: A_n^k=k!\cdot C_n^k
# Ví dụ
? Có bao nhiêu cách chọn 3 học sinh từ 10 học sinh để đi dự hội nghị?
$C_{10}^3=120$.
? Đội có 6 nam, 4 nữ. Chọn 3 người có ít nhất 1 nữ.
Phần bù: $C_{10}^3-C_6^3=120-20=100$.
# Lỗi sai
- Bài "ít nhất" tính trực tiếp dễ đếm trùng — nên dùng **phần bù**.
# Công cụ
tohop
# Liên quan
XS18, DS36, XS22

@@ Xác suất
@XS20 | Phép thử, không gian mẫu, biến cố | 10 | CB | phep thu, khong gian mau, bien co, ket qua thuan loi, bien co doi | Sample space and events
# Khái niệm
- **Phép thử ngẫu nhiên**: không biết trước kết quả. **Không gian mẫu** $\Omega$: tập hợp mọi kết quả có thể.
- **Biến cố** $A$ là tập con của $\Omega$; các phần tử của $A$ là kết quả **thuận lợi** cho $A$.
- **Biến cố đối** $\bar A=\Omega\setminus A$. Biến cố chắc chắn $\Omega$; biến cố không thể $\varnothing$.
# Hình
venn: bu
# Ví dụ
? Gieo hai đồng xu. Viết không gian mẫu và biến cố "có ít nhất một mặt sấp".
$\Omega=\{SS;SN;NS;NN\}$; $A=\{SS;SN;NS\}$.
# Liên quan
XS21, XS24

@XS21 | Định nghĩa cổ điển của xác suất | 10 | CB | xac suat co dien, n(A)/n(Omega), dong kha nang | Classical probability
# Công thức
Xác suất :: P(A)=\frac{n(A)}{n(\Omega)}
Tính chất :: 0\le P(A)\le1,\quad P(\Omega)=1,\quad P(\varnothing)=0
Biến cố đối :: P(\bar A)=1-P(A)
# Ví dụ
? Gieo hai con xúc xắc. Tính xác suất tổng số chấm bằng 7.
$n(\Omega)=36$; $A=\{(1;6),(2;5),(3;4),(4;3),(5;2),(6;1)\}$ ⇒ $P=\dfrac6{36}=\dfrac16$.
? Hộp có 5 bi đỏ, 3 bi xanh. Lấy ngẫu nhiên 2 bi. Tính xác suất được 2 bi cùng màu.
$n(\Omega)=C_8^2=28$; $n(A)=C_5^2+C_3^2=13$ ⇒ $P=\dfrac{13}{28}$.
# Lỗi sai
- Đếm không gian mẫu theo thứ tự nhưng biến cố không theo thứ tự (hoặc ngược lại).
- Kết quả trong $\Omega$ không **đồng khả năng** (ví dụ coi tổng điểm 2..12 là đồng khả năng).
# Công cụ
tohop
# Liên quan
XS20, XS22, BT22

@XS22 | Xác suất thực nghiệm | 6,7 | CB | xac suat thuc nghiem, so lan xay ra, tan suat | Experimental probability
# Công thức
Xác suất thực nghiệm :: P\approx\frac{\text{số lần biến cố xảy ra}}{\text{tổng số lần thực hiện}}
# Bản chất
Khi số lần thử càng lớn, xác suất thực nghiệm càng gần **xác suất lí thuyết** (luật số lớn).
# Ví dụ
? Tung đồng xu 50 lần, có 22 lần mặt ngửa. Tính xác suất thực nghiệm xuất hiện mặt ngửa.
$\dfrac{22}{50}=0{,}44$.
# Liên quan
XS21

@XS23 | Quy tắc cộng, quy tắc nhân xác suất | 11 | CB | bien co hop, bien co giao, xung khac, doc lap, cong thuc cong xac suat | Addition and multiplication rules
# Công thức
Công thức cộng :: P(A\cup B)=P(A)+P(B)-P(A\cap B)
A, B xung khắc :: P(A\cup B)=P(A)+P(B)
A, B độc lập :: P(A\cap B)=P(A)\cdot P(B)
# Khái niệm
- $A, B$ **xung khắc**: không thể cùng xảy ra ($A\cap B=\varnothing$).
- $A, B$ **độc lập**: việc xảy ra của biến cố này không ảnh hưởng xác suất của biến cố kia.
# Hình
venn: giao
# Ví dụ
? Hai xạ thủ bắn độc lập, xác suất trúng lần lượt 0,8 và 0,7. Tính xác suất có ít nhất một người trúng.
$P(\text{cả hai trượt})=0{,}2\cdot0{,}3=0{,}06$ ⇒ $P=1-0{,}06=0{,}94$.
# Lỗi sai
- Nhầm **xung khắc** với **độc lập**.
- Cộng xác suất khi hai biến cố có thể cùng xảy ra mà quên trừ $P(A\cap B)$.
# Liên quan
XS21, XS24

@XS24 | Xác suất có điều kiện | 12 | CB | xac suat co dieu kien, P(A|B), cong thuc nhan xac suat, so do cay | Conditional probability
# Công thức
Định nghĩa :: P(A\mid B)=\frac{P(A\cap B)}{P(B)}\quad(P(B)>0)
Công thức nhân :: P(A\cap B)=P(B)\cdot P(A\mid B)
# Hình
caxs
# Ví dụ
? Hộp có 5 bi đỏ, 3 bi xanh. Lấy lần lượt 2 bi không hoàn lại. Tính xác suất lần hai được bi đỏ biết lần một được bi đỏ.
Sau lần một còn 4 đỏ, 3 xanh: $P=\dfrac47$.
# Liên quan
XS23, XS25

@XS25 | Công thức xác suất toàn phần | 12 | VD | xac suat toan phan, he day du, so do cay xac suat | Law of total probability
# Công thức
Toàn phần :: P(A)=P(B)\cdot P(A\mid B)+P(\bar B)\cdot P(A\mid\bar B)
# Hình
caxs
# Ví dụ
? Nhà máy có hai dây chuyền: dây chuyền I làm 60% sản phẩm với tỉ lệ lỗi 2%, dây chuyền II làm 40% với tỉ lệ lỗi 5%. Lấy ngẫu nhiên một sản phẩm, tính xác suất bị lỗi.
$P=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}012+0{,}02=0{,}032$.
# Liên quan
XS24, XS26

@XS26 | Công thức Bayes | 12 | VD | cong thuc Bayes, xac suat hau nghiem, xet nghiem duong tinh | Bayes' theorem
# Công thức
Bayes :: P(B\mid A)=\frac{P(B)\cdot P(A\mid B)}{P(B)\cdot P(A\mid B)+P(\bar B)\cdot P(A\mid\bar B)}
# Ví dụ
? (Tiếp ví dụ toàn phần) Sản phẩm lấy ra bị lỗi. Tính xác suất nó do dây chuyền I sản xuất.
$P=\dfrac{0{,}012}{0{,}032}=0{,}375$.
? Một bệnh có tỉ lệ mắc 1%. Xét nghiệm cho dương tính đúng 99% ở người bệnh và dương tính sai 5% ở người khỏe. Người có kết quả dương tính thực sự mắc bệnh với xác suất bao nhiêu?
$P=\dfrac{0{,}01\cdot0{,}99}{0{,}01\cdot0{,}99+0{,}99\cdot0{,}05}=\dfrac{0{,}0099}{0{,}0594}\approx16{,}7\%$ — thấp hơn nhiều so với trực giác.
# Liên quan
XS25

@XS27 | Biến ngẫu nhiên rời rạc, kì vọng (mở rộng) | 12 | NC | bien ngau nhien roi rac, ki vong, phan bo xac suat, phuong sai bien ngau nhien | Discrete random variable
# Khái niệm
**Biến ngẫu nhiên rời rạc** $X$ nhận các giá trị $x_1,\ldots,x_n$ với xác suất $p_1,\ldots,p_n$ ($\sum p_i=1$). Đây là nội dung mở rộng (chương trình cũ / chuyên đề).
# Công thức
Kì vọng :: E(X)=\sum x_ip_i
Phương sai :: V(X)=\sum x_i^2p_i-[E(X)]^2
# Ví dụ
? Một trò chơi: thắng 10 nghìn đồng với xác suất 0,3; thua 5 nghìn đồng với xác suất 0,7. Kì vọng tiền thắng?
$E=10\cdot0{,}3-5\cdot0{,}7=-0{,}5$ nghìn đồng — về lâu dài người chơi bị lỗ.
# Liên quan
XS21, XS11

@XS28 | Nguyên lí Dirichlet (chuồng bồ câu) | 6,10 | NC | nguyen li Dirichlet, chuong bo cau, ton tai, it nhat | Pigeonhole principle
# Phát biểu
Nhốt $n+1$ con thỏ vào $n$ chuồng thì có ít nhất một chuồng chứa **từ 2 con trở lên**. Tổng quát: nhốt $m$ vật vào $n$ hộp thì có hộp chứa ít nhất $\left\lceil\dfrac mn\right\rceil$ vật.
# Ví dụ
? Lớp có 40 học sinh. Chứng minh có ít nhất 4 bạn sinh cùng tháng.
40 bạn, 12 tháng: $\left\lceil\dfrac{40}{12}\right\rceil=4$.
? Chứng minh trong 6 số tự nhiên bất kì luôn có hai số có hiệu chia hết cho 5.
Có 5 số dư khi chia cho 5 mà có 6 số ⇒ hai số cùng số dư, hiệu của chúng chia hết cho 5.
# Liên quan
XS16, DS06
`);
