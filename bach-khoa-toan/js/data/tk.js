/* Chuyên đề THỐNG KÊ — XS01–XS15 */
BK.nap('tk', String.raw`
@@ Thu thập và biểu diễn dữ liệu
@XS01 | Thu thập, phân loại dữ liệu | 6,7 | CB | du lieu, thu thap du lieu, dinh tinh, dinh luong, phieu hoi, tinh hop li | Data collection
# Khái niệm
- **Dữ liệu định lượng**: là số (chiều cao, điểm số…), chia thành rời rạc và liên tục.
- **Dữ liệu định tính**: không phải số (màu sắc, môn học yêu thích…).
- Cách thu thập: quan sát, làm thí nghiệm, lập **phiếu hỏi**, phỏng vấn, tra cứu.
# Tính chất
Dữ liệu cần được kiểm tra **tính hợp lí**: đúng định dạng, nằm trong phạm vi có thể, đại diện cho toàn bộ đối tượng cần quan tâm.
# Ví dụ
? Trong bảng chiều cao học sinh lớp 6 có giá trị "250 cm". Dữ liệu này có hợp lí không?
Không — chiều cao học sinh lớp 6 khoảng 130–170 cm; 250 cm là dữ liệu sai (nhập nhầm).
# Liên quan
XS02, XS03

@XS02 | Bảng thống kê, bảng tần số | 6,9 | CB | bang thong ke, bang tan so, tan so, tan so tuong doi, bang tan so ghep nhom | Frequency table
# Khái niệm
**Tần số** $n_i$ của một giá trị là số lần giá trị đó xuất hiện. **Tần số tương đối** $f_i=\dfrac{n_i}{N}\cdot100\%$.
# Công thức
Tần số tương đối :: f_i=\frac{n_i}N\cdot100\%,\qquad\sum f_i=100\%
# Ví dụ
? Điểm kiểm tra của 20 học sinh: 5 điểm 6, 8 điểm 7, 4 điểm 8, 3 điểm 9. Lập bảng tần số tương đối.
| Điểm | 6 | 7 | 8 | 9 |
| Tần số | 5 | 8 | 4 | 3 |
| Tần số tương đối | 25% | 40% | 20% | 15% |
# Công cụ
thongke
# Liên quan
XS03, XS07

@XS03 | Biểu đồ tranh, biểu đồ cột, cột kép | 6 | CB | bieu do tranh, bieu do cot, bieu do cot kep, doc bieu do | Bar chart, pictograph
# Khái niệm
- **Biểu đồ tranh** dùng biểu tượng, mỗi biểu tượng ứng với một số lượng.
- **Biểu đồ cột**: mỗi cột ứng với một đối tượng, chiều cao cột biểu diễn số liệu.
- **Biểu đồ cột kép** so sánh hai bộ dữ liệu cùng loại.
# Hình
bdcot: T2:5,T3:8,T4:6,T5:10,T6:7
# Lỗi sai
- Trục số liệu không bắt đầu từ 0 làm sai lệch cảm giác so sánh.
# Liên quan
XS04, XS05

@XS04 | Biểu đồ đoạn thẳng | 7 | CB | bieu do doan thang, xu the theo thoi gian, tang giam | Line graph
# Khái niệm
Biểu đồ đoạn thẳng biểu diễn **sự thay đổi theo thời gian** của một đại lượng; các điểm nối bằng đoạn thẳng.
# Hình
bddoan
# Ví dụ
? Theo biểu đồ, năm nào giảm so với năm trước?
2021 (18 → 15) và 2024 (27 → 25).
# Liên quan
XS03, XS05

@XS05 | Biểu đồ hình quạt tròn | 7 | CB | bieu do quat tron, phan tram, ti le, goc o tam | Pie chart
# Khái niệm
Biểu đồ quạt tròn biểu diễn **tỉ lệ phần trăm** của từng phần so với toàn thể (cả hình tròn là 100%).
# Công thức
Góc ở tâm của mỗi hình quạt :: \alpha=f\cdot360^\circ
# Hình
bdquat
# Ví dụ
? Có 40% học sinh thích môn Toán. Hình quạt biểu diễn có góc ở tâm bao nhiêu?
$0{,}4\cdot360^\circ=144^\circ$.
# Liên quan
XS02, XS03

@XS06 | Biểu đồ tần số, tần số tương đối ghép nhóm (histogram) | 9 | CB | bieu do tan so ghep nhom, histogram, nhom so lieu, do rong nhom | Histogram
# Khái niệm
Dữ liệu nhiều giá trị được chia thành các **nhóm** $[a;b)$. **Giá trị đại diện** của nhóm là $\dfrac{a+b}2$. Biểu đồ dạng cột liền nhau gọi là **histogram**.
# Hình
histogram
# Ví dụ
? Nhóm $[60;70)$ có giá trị đại diện là bao nhiêu?
$\dfrac{60+70}2=65$.
# Liên quan
XS02, XS07, XS09

@@ Các số đặc trưng
@XS07 | Số trung bình cộng | 7,10 | CB | so trung binh, trung binh cong, gia tri trung binh, mau so lieu ghep nhom | Mean
# Công thức
Mẫu số liệu :: \bar x=\frac{x_1+x_2+\cdots+x_n}{n}
Bảng tần số :: \bar x=\frac{n_1x_1+n_2x_2+\cdots+n_kx_k}{N}
Ghép nhóm (c_i: giá trị đại diện) :: \bar x=\frac{n_1c_1+\cdots+n_kc_k}{N}
# Ví dụ
? Điểm: 5 điểm 6, 8 điểm 7, 4 điểm 8, 3 điểm 9. Tính điểm trung bình.
$\bar x=\dfrac{30+56+32+27}{20}=\dfrac{145}{20}=7{,}25$.
# Lỗi sai
- Số trung bình bị ảnh hưởng mạnh bởi **giá trị bất thường** — khi đó trung vị đại diện tốt hơn.
# Công cụ
thongke
# Liên quan
XS08, XS09

@XS08 | Trung vị, mốt | 10 | CB | trung vi, mot, median, mode, sap xep tang dan | Median and mode
# Khái niệm
**Trung vị** $M_e$: sắp xếp mẫu tăng dần; nếu $n$ lẻ là số ở giữa, nếu $n$ chẵn là trung bình hai số ở giữa. **Mốt** $M_o$: giá trị có tần số lớn nhất (có thể có nhiều mốt).
# Ví dụ
? Tìm trung vị và mốt của: 3, 7, 5, 9, 7, 2.
Sắp xếp: 2, 3, 5, 7, 7, 9. $n=6$: $M_e=\dfrac{5+7}2=6$; $M_o=7$.
# Lỗi sai
- Quên **sắp xếp** trước khi lấy số ở giữa.
# Công cụ
thongke
# Liên quan
XS07, XS09

@XS09 | Tứ phân vị, biểu đồ hộp | 10,11 | CB | tu phan vi, Q1 Q2 Q3, bieu do hop, khoang tu phan vi | Quartiles, box plot
# Khái niệm
Sắp xếp mẫu tăng dần. $Q_2$ là trung vị; $Q_1$ là trung vị của **nửa dưới**, $Q_3$ là trung vị của **nửa trên** (khi $n$ lẻ, không tính $Q_2$ vào hai nửa).
# Hình
hopria
# Ví dụ
? Tìm tứ phân vị của: 1, 3, 4, 6, 7, 8, 10, 12, 15.
$Q_2=7$; nửa dưới 1, 3, 4, 6 ⇒ $Q_1=3{,}5$; nửa trên 8, 10, 12, 15 ⇒ $Q_3=11$.
# Công cụ
thongke
# Liên quan
XS08, XS10, XS12

@XS10 | Khoảng biến thiên, khoảng tứ phân vị, giá trị bất thường | 10 | CB | khoang bien thien, khoang tu phan vi, gia tri bat thuong, outlier | Range, IQR, outliers
# Công thức
Khoảng biến thiên :: R=x_{max}-x_{min}
Khoảng tứ phân vị :: \Delta_Q=Q_3-Q_1
Giá trị bất thường :: x>Q_3+1{,}5\Delta_Q\quad\text{hoặc}\quad x<Q_1-1{,}5\Delta_Q
# Ví dụ
? Mẫu có $Q_1=3{,}5$, $Q_3=11$. Giá trị 25 có bất thường không?
$\Delta_Q=7{,}5$; $Q_3+1{,}5\Delta_Q=22{,}25<25$ ⇒ có, 25 là giá trị bất thường.
# Công cụ
thongke
# Liên quan
XS09, XS11

@XS11 | Phương sai, độ lệch chuẩn | 10 | CB | phuong sai, do lech chuan, do phan tan, s^2 | Variance, standard deviation
# Công thức
Phương sai :: s^2=\frac1n\sum_{i=1}^{n}(x_i-\bar x)^2=\overline{x^2}-\bar x^2
Bảng tần số :: s^2=\frac1N\sum n_i(x_i-\bar x)^2
Độ lệch chuẩn :: s=\sqrt{s^2}
# Bản chất
Phương sai đo **mức độ phân tán** của số liệu quanh số trung bình: $s$ càng lớn, số liệu càng phân tán. Độ lệch chuẩn có **cùng đơn vị** với dữ liệu.
# Ví dụ
? Tính phương sai và độ lệch chuẩn của 2, 4, 6, 8.
$\bar x=5$; $s^2=\dfrac{9+1+1+9}4=5$; $s=\sqrt5\approx2{,}24$.
# Lỗi sai
- Chương trình KNTT dùng mẫu số $n$ (không phải $n-1$ như một số máy tính/phần mềm mặc định).
# Công cụ
thongke
# Liên quan
XS10, XS14

@XS12 | Số đặc trưng của mẫu số liệu ghép nhóm | 11,12 | VD | trung vi ghep nhom, tu phan vi ghep nhom, mot ghep nhom, nhom chua trung vi | Statistics for grouped data
# Công thức
Trung vị :: M_e=a_m+\frac{\frac N2-(n_1+\cdots+n_{m-1})}{n_m}\cdot(a_{m+1}-a_m)
Mốt :: M_o=a_m+\frac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}\cdot h
Tứ phân vị Q₁ :: Q_1=a_p+\frac{\frac N4-(n_1+\cdots+n_{p-1})}{n_p}\cdot h
> Trung vị: $[a_m;a_{m+1})$ là nhóm chứa trung vị (nhóm đầu tiên có tần số tích lũy $\ge\frac N2$). Mốt: $[a_m;a_{m+1})$ là nhóm có tần số lớn nhất, $h$ là độ dài nhóm. $Q_3$: thay $\frac N4$ bằng $\frac{3N}4$.
# Ví dụ
? Nhóm $[40;50),[50;60),[60;70),[70;80),[80;90)$ có tần số 3, 7, 12, 9, 4 ($N=35$). Tìm trung vị.
$\dfrac N2=17{,}5$; tần số tích lũy 3, 10, 22 ⇒ nhóm $[60;70)$: $M_e=60+\dfrac{17{,}5-10}{12}\cdot10=66{,}25$.
# Hình
histogram
# Liên quan
XS06, XS13

@XS13 | Khoảng biến thiên, độ lệch chuẩn của mẫu ghép nhóm | 12 | VD | do phan tan ghep nhom, phuong sai ghep nhom, khoang bien thien ghep nhom | Spread of grouped data
# Công thức
Khoảng biến thiên :: R=a_{k+1}-a_1
Phương sai :: s^2=\frac1N\sum n_i(c_i-\bar x)^2
> $c_i$ là giá trị đại diện của nhóm thứ $i$.
# Ví dụ
? Thời gian (phút) của 10 bạn: nhóm $[0;10)$ có 4 bạn, $[10;20)$ có 6 bạn. Tính $\bar x$ và $s$.
$c=5;15$: $\bar x=\dfrac{20+90}{10}=11$; $s^2=\dfrac{4\cdot36+6\cdot16}{10}=24$; $s\approx4{,}9$.
# Liên quan
XS11, XS12

@XS14 | Ý nghĩa và so sánh các số đặc trưng | 10,12 | VD | so sanh hai mau, rui ro dau tu, do on dinh, dien giai so lieu | Interpreting statistics
# Ghi nhớ
- **Số trung bình, trung vị, mốt**: đo xu thế trung tâm. Có giá trị bất thường → ưu tiên **trung vị**.
- **Khoảng biến thiên, $\Delta_Q$, độ lệch chuẩn**: đo mức phân tán. $\Delta_Q$ không bị ảnh hưởng bởi giá trị bất thường.
- Hai mẫu có cùng trung bình: mẫu có độ lệch chuẩn nhỏ hơn **ổn định hơn** (đầu tư ít rủi ro hơn).
# Ví dụ
? Hai xạ thủ cùng có điểm trung bình 8,5; độ lệch chuẩn lần lượt 0,6 và 1,4. Nên chọn ai thi đấu?
Xạ thủ thứ nhất — kết quả ổn định hơn.
# Liên quan
XS11, XS15

@XS15 | Sai số, số gần đúng | 10 | CB | so gan dung, sai so tuyet doi, sai so tuong doi, do chinh xac, quy tron | Approximation and errors
# Công thức
Sai số tuyệt đối :: \Delta_a=|\bar a-a|\le d
Sai số tương đối :: \delta_a=\frac{\Delta_a}{|a|}\le\frac d{|a|}
# Ghi nhớ
Quy tròn số gần đúng: chữ số đầu bỏ đi $\ge5$ thì cộng 1 vào chữ số giữ lại cuối cùng. Với độ chính xác $d$, quy tròn đến **hàng lớn hơn** hàng của chữ số khác 0 đầu tiên của $d$.
# Ví dụ
? Viết số quy tròn của $a=1{,}7320508$ với độ chính xác $d=0{,}005$.
Hàng của $d$ là phần nghìn ⇒ quy tròn đến phần trăm: $1{,}73$.
# Liên quan
DS03, XS14
`);
