/* Chuyên đề HÌNH HỌC PHẲNG — HH01–HH40, TG01–TG06, NC01–NC06 */
BK.nap('hp', String.raw`
@@ Kiến thức hình học cơ bản
@HH01 | Điểm, đường thẳng, tia, đoạn thẳng | 6 | CB | diem, duong thang, tia, doan thang, ba diem thang hang, hai tia doi nhau | Point, line, ray, segment
# Khái niệm
- **Điểm** kí hiệu bằng chữ in hoa ($A, B, M$); **đường thẳng** bằng chữ thường ($a, d$) hoặc hai điểm ($AB$), không giới hạn về hai phía.
- **Ba điểm thẳng hàng** khi cùng thuộc một đường thẳng.
- **Tia** $Ox$: hình gồm điểm $O$ và một phần đường thẳng bị chia ra bởi $O$. Hai tia chung gốc tạo thành đường thẳng gọi là **hai tia đối nhau**.
- **Đoạn thẳng** $AB$: gồm hai điểm $A, B$ và mọi điểm nằm giữa $A$ và $B$.
# Tính chất
- Có **một và chỉ một** đường thẳng đi qua hai điểm phân biệt.
- Trong ba điểm thẳng hàng, có một và chỉ một điểm nằm giữa hai điểm còn lại.
- Nếu $M$ nằm giữa $A$ và $B$ thì $AM+MB=AB$.
- Hai đường thẳng phân biệt hoặc cắt nhau (một điểm chung), hoặc song song (không có điểm chung).
# Hình
diemduong
# Ví dụ
? Cho 5 điểm, không có ba điểm nào thẳng hàng. Vẽ được bao nhiêu đường thẳng đi qua 2 trong 5 điểm?
Mỗi điểm nối với 4 điểm còn lại, mỗi đường được đếm hai lần: $\dfrac{5\cdot4}2=10$ đường thẳng. Tổng quát $\dfrac{n(n-1)}2$.
? $M$ nằm giữa $A, B$; $AM=3$ cm, $AB=8$ cm. Tính $MB$.
$MB=AB-AM=5$ cm.
# Lỗi sai
- Gọi tia $Ox$ là tia $xO$ (tên tia phải viết **gốc trước**).
- Cho rằng hai tia $Ox$ và $Oy$ có chung gốc là đối nhau (phải cùng nằm trên một đường thẳng).
# Liên quan
HH02, HH03

@HH02 | Trung điểm của đoạn thẳng | 6 | CB | trung diem, chia doi doan thang, MA=MB | Midpoint
# Khái niệm
$M$ là **trung điểm** của đoạn thẳng $AB$ nếu $M$ nằm giữa $A, B$ và $MA=MB$.
# Công thức
Tính chất :: MA=MB=\frac{AB}2
Tọa độ trung điểm (lớp 10) :: M\left(\frac{x_A+x_B}2;\ \frac{y_A+y_B}2\right)
# Hình
trungdiem
# Ví dụ
? $M$ là trung điểm $AB$, $AB=10$ cm; $N$ là trung điểm $MB$. Tính $AN$.
$MB=5$, $MN=2{,}5$ ⇒ $AN=AM+MN=7{,}5$ cm.
# Lỗi sai
- Chỉ có $MA=MB$ chưa đủ (điểm $M$ có thể không nằm trên $AB$ — đó là điểm trên đường trung trực).
# Liên quan
HH01, HH08, VT12

@HH03 | Góc và các loại góc | 6 | CB | goc, goc nhon, goc vuong, goc tu, goc bet, so do goc, thuoc do goc | Angles
# Khái niệm
**Góc** là hình gồm hai tia chung gốc; gốc chung là **đỉnh**, hai tia là hai **cạnh**. Kí hiệu $\widehat{xOy}$ hoặc $\widehat{AOB}$.
Phân loại theo số đo:
- **Góc nhọn:** $0^\circ<\alpha<90^\circ$; **góc vuông:** $\alpha=90^\circ$;
- **Góc tù:** $90^\circ<\alpha<180^\circ$; **góc bẹt:** $\alpha=180^\circ$ (hai cạnh là hai tia đối nhau).
# Hình
cacgoc
# Ví dụ
? Lúc 3 giờ, kim giờ và kim phút tạo thành góc bao nhiêu độ? Lúc 4 giờ?
Mỗi khoảng giữa hai số liên tiếp trên mặt đồng hồ ứng với $30^\circ$. Lúc 3 giờ: $90^\circ$ (góc vuông); lúc 4 giờ: $120^\circ$ (góc tù).
# Lỗi sai
- Đọc thước đo góc nhầm vòng số trong/ngoài.
- Viết tên góc mà đỉnh không ở giữa: $\widehat{AOB}$ có đỉnh $O$.
# Liên quan
HH04, HH09

@HH04 | Góc kề bù, góc đối đỉnh | 7 | CB | goc ke bu, goc doi dinh, hai goc phu nhau, hai goc bu nhau, ke nhau | Supplementary and vertical angles
# Khái niệm
- Hai góc **kề nhau**: có chung một cạnh, hai cạnh còn lại nằm về hai phía của cạnh chung.
- Hai góc **kề bù**: kề nhau và hai cạnh còn lại là hai tia đối nhau.
- Hai góc **đối đỉnh**: mỗi cạnh của góc này là tia đối của một cạnh của góc kia.
- Hai góc **phụ nhau**: tổng $90^\circ$; **bù nhau**: tổng $180^\circ$.
# Tính chất
- Hai góc kề bù có tổng số đo bằng $180^\circ$.
- **Hai góc đối đỉnh thì bằng nhau** (điều ngược lại không đúng).
# Hình
kebu
# Ví dụ
? Hai đường thẳng cắt nhau tại $O$ tạo thành bốn góc, trong đó một góc bằng $50^\circ$. Tính ba góc còn lại.
Góc đối đỉnh với nó bằng $50^\circ$; hai góc còn lại kề bù với nó nên bằng $130^\circ$.
# Lỗi sai
- Cho rằng hai góc bằng nhau thì đối đỉnh.
# Liên quan
HH03, HH05

@HH05 | Góc đồng vị, so le trong, trong cùng phía | 7 | CB | dong vi, so le trong, trong cung phia, cat tuyen, dau hieu song song | Corresponding and alternate angles
# Khái niệm
Đường thẳng $c$ cắt hai đường thẳng $a, b$ tại $A$ và $B$ tạo thành 8 góc. Các cặp góc:
- **So le trong:** nằm giữa $a, b$ và ở hai phía của $c$.
- **Đồng vị:** cùng vị trí tương ứng tại $A$ và tại $B$.
- **Trong cùng phía:** nằm giữa $a, b$ và cùng một phía của $c$.
# Định lý
Nếu $a\parallel b$ thì: hai góc **so le trong bằng nhau**; hai góc **đồng vị bằng nhau**; hai góc **trong cùng phía bù nhau**.
**Dấu hiệu nhận biết:** nếu $c$ cắt $a, b$ tạo ra một cặp góc so le trong bằng nhau (hoặc đồng vị bằng nhau) thì $a\parallel b$.
# Hình
songsong
# Ví dụ
? Cho $a\parallel b$, cát tuyến $c$ tạo góc $\widehat{A_1}=70^\circ$. Tính góc so le trong và góc trong cùng phía với $\widehat{A_1}$ tại $B$.
So le trong: $70^\circ$; trong cùng phía: $180^\circ-70^\circ=110^\circ$.
# Liên quan
HH06, CM03

@HH06 | Hai đường thẳng song song – Tiên đề Euclid | 7 | CB | hai duong thang song song, tien de oclit, euclid, tinh chat song song | Parallel lines
# Khái niệm
Hai đường thẳng **song song** là hai đường thẳng không có điểm chung (trong mặt phẳng). Kí hiệu $a\parallel b$.
# Định lý
- **Tiên đề Euclid:** qua một điểm nằm ngoài một đường thẳng, chỉ có **một** đường thẳng song song với đường thẳng đó.
- Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.
- Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường kia.
- Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau.
# Hình
songsong
# Liên quan
HH05, HH07, CM03

@HH07 | Hai đường thẳng vuông góc | 6,7 | CB | vuong goc, duong vuong goc, duong xien, khoang cach tu diem den duong thang | Perpendicular lines
# Khái niệm
Hai đường thẳng cắt nhau tạo thành một góc vuông gọi là **vuông góc**, kí hiệu $a\perp b$.
Qua một điểm, có **một và chỉ một** đường thẳng vuông góc với một đường thẳng cho trước.
# Tính chất
- **Đường vuông góc và đường xiên:** trong các đoạn thẳng kẻ từ điểm $A$ ngoài $d$ đến $d$, đoạn vuông góc $AH$ là **ngắn nhất**. Độ dài $AH$ là **khoảng cách** từ $A$ đến $d$.
- Đường xiên có hình chiếu lớn hơn thì lớn hơn (và ngược lại).
# Hình
vuonggoc
kcdiemdt | Đoạn vuông góc là khoảng cách từ điểm đến đường thẳng
# Liên quan
HH06, HH08, CM04, VT19

@HH08 | Đường trung trực của đoạn thẳng | 7 | CB | duong trung truc, cach deu hai dau mut, vuong goc tai trung diem | Perpendicular bisector
# Khái niệm
**Đường trung trực** của đoạn thẳng $AB$ là đường thẳng **vuông góc với $AB$ tại trung điểm** của $AB$.
# Định lý
- Điểm nằm trên đường trung trực của đoạn thẳng thì **cách đều hai đầu mút**.
- **Đảo lại:** điểm cách đều hai đầu mút của đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó.
- Đường trung trực là **tập hợp các điểm cách đều** hai đầu mút.
# Hình
trungtruc
# Ví dụ
? Chứng minh: nếu $MA=MB$ và $NA=NB$ ($M\ne N$) thì $MN$ là đường trung trực của $AB$.
$M$ và $N$ cùng cách đều $A, B$ nên cùng thuộc đường trung trực của $AB$. Hai điểm phân biệt xác định một đường thẳng ⇒ $MN$ là đường trung trực.
# Liên quan
HH25, CM09, DT16

@HH09 | Tia phân giác của góc | 7 | CB | tia phan giac, chia doi goc, cach deu hai canh | Angle bisector
# Khái niệm
Tia $Oz$ là **tia phân giác** của $\widehat{xOy}$ nếu $Oz$ nằm giữa hai tia $Ox, Oy$ và $\widehat{xOz}=\widehat{zOy}=\dfrac12\widehat{xOy}$.
# Định lý
- Điểm nằm trên tia phân giác của một góc thì **cách đều hai cạnh** của góc.
- **Đảo lại:** điểm nằm bên trong góc và cách đều hai cạnh thì nằm trên tia phân giác.
- Hai tia phân giác của hai góc kề bù thì vuông góc với nhau.
# Hình
tiaphangiac
# Liên quan
HH22, CM08, DT15

@HH10 | Đối xứng trục, đối xứng tâm | 6,9 | CB | doi xung truc, doi xung tam, truc doi xung, tam doi xung, phep quay | Line and point symmetry
# Khái niệm
- Hai điểm $A, A'$ **đối xứng qua đường thẳng $d$** nếu $d$ là đường trung trực của $AA'$.
- Hai điểm $A, A'$ **đối xứng qua điểm $O$** nếu $O$ là trung điểm của $AA'$.
- Hình $H$ có **trục đối xứng** $d$ nếu điểm đối xứng của mỗi điểm thuộc $H$ qua $d$ cũng thuộc $H$. Tương tự cho **tâm đối xứng**.
- **Phép quay** (lớp 9) tâm $O$ góc $\alpha$ biến $A$ thành $A'$ với $OA'=OA$, $\widehat{AOA'}=\alpha$; đa giác đều $n$ cạnh "quay về chính nó" qua các phép quay góc $\dfrac{360^\circ}n\cdot k$.
# Bảng
| Hình | Số trục đối xứng | Tâm đối xứng |
| Tam giác cân | 1 | không |
| Tam giác đều | 3 | không |
| Hình thang cân | 1 | không |
| Hình bình hành | 0 | giao hai đường chéo |
| Hình chữ nhật | 2 | giao hai đường chéo |
| Hình thoi | 2 | giao hai đường chéo |
| Hình vuông | 4 | giao hai đường chéo |
| Đường tròn | vô số | tâm |
# Hình
doixung
# Liên quan
HH08, HH37, VT25

@@ Các loại tam giác
@TG01 | Tam giác thường | 7 | CB | tam giac, chu vi, dien tich, canh, goc, tam giac nhon | Triangle
# Khái niệm
Tam giác $ABC$ là hình gồm ba đoạn thẳng $AB, BC, CA$ với $A, B, C$ không thẳng hàng. Kí hiệu cạnh: $a=BC$, $b=CA$, $c=AB$ (cạnh đối diện góc cùng tên).
Phân loại theo góc: **nhọn** (ba góc nhọn), **vuông**, **tù**. Phân loại theo cạnh: **thường**, **cân**, **đều**.
# Công thức
Chu vi :: C=a+b+c
Diện tích :: S=\frac12a\cdot h_a
Tổng ba góc :: \hat A+\hat B+\hat C=180^\circ
Bất đẳng thức tam giác :: |b-c|<a<b+c
# Hình
tamgiac
# Tính chất
- Cạnh lớn hơn đối diện góc lớn hơn.
- Bốn đường đặc biệt: trung tuyến (trọng tâm $G$), đường cao (trực tâm $H$), phân giác (tâm nội tiếp $I$), trung trực (tâm ngoại tiếp $O$).
# Liên quan
HH11, HH13, HH28, TG02

@TG02 | Tam giác cân | 7 | CB | tam giac can, hai canh ben, goc o day, dau hieu nhan biet tam giac can | Isosceles triangle
# Khái niệm
Tam giác **cân** là tam giác có hai cạnh bằng nhau. $\triangle ABC$ cân tại $A$: $AB=AC$; $A$ là **đỉnh**, $BC$ là **cạnh đáy**, $\hat B,\hat C$ là hai **góc ở đáy**.
# Tính chất
- Hai góc ở đáy bằng nhau: $\hat B=\hat C=\dfrac{180^\circ-\hat A}2$.
- Đường trung tuyến, đường cao, phân giác, trung trực **ứng với cạnh đáy trùng nhau**.
# Dấu hiệu
Tam giác là tam giác cân nếu có một trong các điều kiện:
- hai cạnh bằng nhau; hai góc bằng nhau;
- có một đường vừa là trung tuyến vừa là đường cao (hoặc phân giác, …) xuất phát từ cùng một đỉnh.
# Hình
tgcan
# Ví dụ
? $\triangle ABC$ cân tại $A$ có $\hat A=40^\circ$. Tính $\hat B$.
$\hat B=\hat C=\dfrac{180^\circ-40^\circ}2=70^\circ$.
# Liên quan
CM12, TG03, TG05

@TG03 | Tam giác đều | 6,7 | CB | tam giac deu, ba canh bang nhau, goc 60 do, chieu cao tam giac deu, dien tich tam giac deu | Equilateral triangle
# Khái niệm
Tam giác **đều** có ba cạnh bằng nhau, ba góc bằng nhau và bằng $60^\circ$.
# Công thức
Chiều cao :: h=\frac{a\sqrt3}2
Diện tích :: S=\frac{a^2\sqrt3}4
Bán kính ngoại tiếp :: R=\frac{a\sqrt3}3=\frac23h
Bán kính nội tiếp :: r=\frac{a\sqrt3}6=\frac13h
# Dấu hiệu
- Tam giác có ba cạnh bằng nhau, hoặc ba góc bằng nhau.
- Tam giác cân có một góc bằng $60^\circ$.
# Tính chất
Bốn điểm đặc biệt (trọng tâm, trực tâm, tâm nội tiếp, tâm ngoại tiếp) **trùng nhau**.
# Hình
tgdeu
# Ví dụ
? Tính diện tích tam giác đều cạnh 6 cm.
$S=\dfrac{36\sqrt3}4=9\sqrt3\approx15{,}59$ cm².
# Liên quan
TG02, CM13, HH37

@TG04 | Tam giác vuông | 7,8 | CB | tam giac vuong, canh huyen, canh goc vuong, trung tuyen ung voi canh huyen, goc nhon phu nhau | Right triangle
# Khái niệm
Tam giác vuông có một góc vuông. Cạnh đối diện góc vuông là **cạnh huyền** (cạnh lớn nhất); hai cạnh còn lại là **cạnh góc vuông**.
# Tính chất
- Hai góc nhọn **phụ nhau**.
- **Pythagore:** $BC^2=AB^2+AC^2$ (vuông tại $A$).
- **Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền** ⇒ tâm đường tròn ngoại tiếp là trung điểm cạnh huyền.
- Cạnh góc vuông đối diện góc $30^\circ$ bằng nửa cạnh huyền.
# Công thức
Diện tích :: S=\frac12AB\cdot AC
Đường cao ứng với cạnh huyền :: AH=\frac{AB\cdot AC}{BC}
Bán kính ngoại tiếp :: R=\frac{BC}2
# Hình
tgvuong
# Dấu hiệu
Tam giác có một góc vuông; có hai góc phụ nhau; có $a^2=b^2+c^2$ (Pythagore đảo); có trung tuyến bằng nửa cạnh tương ứng.
# Liên quan
HH18, HH26, CM14, LG17

@TG05 | Tam giác vuông cân | 7 | CB | tam giac vuong can, goc 45 do, canh huyen bang canh goc vuong nhan can 2 | Isosceles right triangle
# Khái niệm
Tam giác vừa vuông vừa cân: vuông tại $A$ và $AB=AC$. Hai góc nhọn bằng $45^\circ$.
# Công thức
Cạnh huyền :: BC=AB\sqrt2
Đường cao ứng với cạnh huyền :: AH=\frac{BC}2=\frac{AB\sqrt2}{2}
Diện tích :: S=\frac{AB^2}2=\frac{BC^2}{4}
# Hình
tgvuongcan
# Ví dụ
? Đường chéo của hình vuông cạnh 5 cm dài bao nhiêu?
Đường chéo chia hình vuông thành hai tam giác vuông cân: $d=5\sqrt2\approx7{,}07$ cm.
# Liên quan
TG04, HH36

@TG06 | Tam giác tù | 7 | CB | tam giac tu, goc tu, duong cao nam ngoai, truc tam nam ngoai | Obtuse triangle
# Khái niệm
Tam giác có một góc tù (lớn hơn $90^\circ$). Mỗi tam giác có **nhiều nhất một** góc tù hoặc góc vuông.
# Tính chất
- Góc $A$ tù $\iff a^2>b^2+c^2$ (từ định lý côsin).
- Hai đường cao xuất phát từ hai đỉnh góc nhọn nằm **ngoài** tam giác; trực tâm và tâm ngoại tiếp nằm ngoài tam giác.
# Hình
tgtu
# Ví dụ
? Tam giác có ba cạnh 4, 5, 7 là tam giác gì?
$7^2=49>4^2+5^2=41$ ⇒ tam giác tù (góc đối diện cạnh 7 tù).
# Liên quan
TG01, LG15

@@ Định lý và tính chất trong tam giác
@HH11 | Tổng ba góc trong tam giác | 7 | CB | tong ba goc, 180 do, hai goc nhon phu nhau | Angle sum of a triangle
# Định lý
Tổng ba góc của một tam giác bằng $180^\circ$: $\hat A+\hat B+\hat C=180^\circ$.
# Bản chất
Qua $A$ kẻ đường thẳng $xy\parallel BC$. Theo tính chất so le trong: $\widehat{xAB}=\hat B$, $\widehat{yAC}=\hat C$. Ba góc $\widehat{xAB},\hat A,\widehat{yAC}$ tạo thành góc bẹt nên tổng bằng $180^\circ$.
# Hình
tamgiac
# Ví dụ
? Tam giác có $\hat A=60^\circ$, $\hat B=50^\circ$. Tính $\hat C$.
$\hat C=180^\circ-60^\circ-50^\circ=70^\circ$.
? Tam giác có ba góc tỉ lệ với $1:2:3$. Tính các góc.
$\dfrac{180^\circ}6=30^\circ$ ⇒ $30^\circ,\ 60^\circ,\ 90^\circ$ (tam giác vuông).
# Liên quan
HH12, HH29

@HH12 | Góc ngoài của tam giác | 7 | CB | goc ngoai, tong hai goc trong khong ke | Exterior angle
# Khái niệm
**Góc ngoài** tại đỉnh $C$ là góc kề bù với góc $C$ của tam giác.
# Định lý
Mỗi góc ngoài bằng **tổng hai góc trong không kề với nó**: $\widehat{ACx}=\hat A+\hat B$. Do đó góc ngoài lớn hơn mỗi góc trong không kề với nó.
# Hình
gocngoai
# Ví dụ
? Tam giác $ABC$ có $\hat A=55^\circ,\ \hat B=65^\circ$. Tính góc ngoài tại $C$.
$55^\circ+65^\circ=120^\circ$.
# Liên quan
HH11

@HH13 | Bất đẳng thức tam giác | 7 | CB | bat dang thuc tam giac, ba doan thang tao thanh tam giac, tong hai canh | Triangle inequality
# Định lý
Trong một tam giác, độ dài một cạnh **nhỏ hơn tổng** và **lớn hơn hiệu** độ dài hai cạnh còn lại.
$$|b-c|<a<b+c$$
# Ghi nhớ
Kiểm tra nhanh ba đoạn có tạo thành tam giác không: chỉ cần **cạnh lớn nhất nhỏ hơn tổng hai cạnh kia**.
# Hình
batdangthuctg
# Ví dụ
? Bộ ba nào tạo thành tam giác: $(2;3;6)$, $(3;4;5)$, $(2;4;6)$?
$6>2+3$: không; $5<3+4$: có; $6=2+4$: không (ba điểm thẳng hàng).
? Tam giác cân có hai cạnh 3 cm và 7 cm. Tính chu vi.
Cạnh bên phải là 7 (nếu cạnh bên là 3 thì $3+3<7$ vô lí). Chu vi $7+7+3=17$ cm.
# Liên quan
HH14, CM27

@HH14 | Quan hệ giữa cạnh và góc đối diện | 7 | CB | canh lon doi dien goc lon, goc lon doi dien canh lon, duong vuong goc duong xien | Side–angle relationship
# Định lý
Trong một tam giác: **cạnh lớn hơn đối diện với góc lớn hơn**; **góc lớn hơn đối diện với cạnh lớn hơn**. Hai cạnh bằng nhau ⇔ hai góc đối diện bằng nhau.
# Ví dụ
? $\triangle ABC$ có $AB=5,\ BC=7,\ CA=6$. Sắp xếp các góc theo thứ tự tăng dần.
$AB<CA<BC$ ⇒ $\hat C<\hat B<\hat A$.
# Liên quan
HH13, HH07

@HH15 | Các trường hợp bằng nhau của tam giác | 7 | CB | tam giac bang nhau, c.c.c, c.g.c, g.c.g, canh canh canh, canh goc canh, goc canh goc | Congruent triangles
# Khái niệm
Hai tam giác **bằng nhau** nếu có các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau. Viết $\triangle ABC=\triangle A'B'C'$ theo **đúng thứ tự** các đỉnh tương ứng.
# Định lý
1. **Cạnh – cạnh – cạnh (c.c.c):** ba cạnh tương ứng bằng nhau.
2. **Cạnh – góc – cạnh (c.g.c):** hai cạnh và **góc xen giữa** tương ứng bằng nhau.
3. **Góc – cạnh – góc (g.c.g):** một cạnh và **hai góc kề** cạnh đó tương ứng bằng nhau.
# Hình
tgbang
# Ví dụ
? Cho góc $xOy$, lấy $A\in Ox$, $B\in Oy$ với $OA=OB$. Tia phân giác của góc cắt $AB$ tại $M$. Chứng minh $MA=MB$.
Xét $\triangle OAM$ và $\triangle OBM$: $OA=OB$, $\widehat{AOM}=\widehat{BOM}$, $OM$ chung ⇒ bằng nhau (c.g.c) ⇒ $MA=MB$.
# Lỗi sai
- Dùng "c.c.g" hay "g.g.c" (không phải trường hợp bằng nhau): góc trong c.g.c phải **xen giữa**.
- Viết sai thứ tự đỉnh tương ứng.
# Liên quan
HH16, CM10, CM01

@HH16 | Các trường hợp bằng nhau của tam giác vuông | 7 | CB | tam giac vuong bang nhau, canh huyen canh goc vuong, canh huyen goc nhon, hai canh goc vuong | Congruent right triangles
# Định lý
Hai tam giác vuông bằng nhau nếu:
1. **Hai cạnh góc vuông** tương ứng bằng nhau (c.g.c).
2. **Một cạnh góc vuông và góc nhọn kề** cạnh ấy bằng nhau (g.c.g).
3. **Cạnh huyền và một góc nhọn** bằng nhau.
4. **Cạnh huyền và một cạnh góc vuông** bằng nhau.
# Ví dụ
? $\triangle ABC$ cân tại $A$, $AH\perp BC$. Chứng minh $HB=HC$.
$\triangle AHB$ và $\triangle AHC$ vuông tại $H$ có cạnh huyền $AB=AC$, cạnh góc vuông $AH$ chung ⇒ bằng nhau ⇒ $HB=HC$.
# Liên quan
HH15, CM10

@HH17 | Các trường hợp đồng dạng của tam giác | 8 | CB | tam giac dong dang, ti so dong dang, g.g, c.g.c, c.c.c, dong dang tam giac vuong | Similar triangles
# Khái niệm
$\triangle A'B'C'\backsim\triangle ABC$ nếu các góc tương ứng bằng nhau và các cạnh tương ứng **tỉ lệ**: $\dfrac{A'B'}{AB}=\dfrac{B'C'}{BC}=\dfrac{C'A'}{CA}=k$ (tỉ số đồng dạng).
# Định lý
1. **c.c.c:** ba cạnh tương ứng tỉ lệ.
2. **c.g.c:** hai cạnh tương ứng tỉ lệ và góc xen giữa bằng nhau.
3. **g.g:** hai góc tương ứng bằng nhau.
**Tam giác vuông:** đồng dạng nếu có một góc nhọn bằng nhau, hoặc hai cạnh góc vuông tỉ lệ, hoặc **cạnh huyền và cạnh góc vuông tỉ lệ**.
# Công thức
Tỉ số chu vi :: \frac{C'}{C}=k
Tỉ số diện tích :: \frac{S'}{S}=k^2
Tỉ số đường cao, trung tuyến, phân giác tương ứng :: k
# Hình
tgdongdang
# Ví dụ
? Bóng một cây dài 6 m, cùng lúc bóng một cọc cao 1,5 m dài 2 m. Tính chiều cao cây.
Hai tam giác vuông đồng dạng (g.g): $\dfrac h{1{,}5}=\dfrac62\Rightarrow h=4{,}5$ m.
? Hai tam giác đồng dạng tỉ số $\dfrac23$, tam giác nhỏ có diện tích $20$ cm². Tính diện tích tam giác lớn.
$S=20:\left(\dfrac23\right)^2=45$ cm².
# Lỗi sai
- Tỉ số diện tích bằng $k$ (sai, phải là $k^2$).
- Lập tỉ số không đúng cặp cạnh tương ứng.
# Liên quan
HH19, CM11, CM24, TT09

@HH18 | Định lý Pythagore thuận và đảo | 8 | CB | pytago, pythagore, pitago, canh huyen, binh phuong canh huyen, dinh ly dao, bo ba pytago | Pythagorean theorem
# Phát biểu
**Định lý:** Trong một tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.
**Định lý đảo:** Nếu một tam giác có bình phương một cạnh bằng tổng bình phương hai cạnh còn lại thì tam giác đó là tam giác vuông.
# Công thức
Tam giác ABC vuông tại A :: BC^2=AB^2+AC^2
Tính cạnh huyền :: BC=\sqrt{AB^2+AC^2}
Tính cạnh góc vuông :: AB=\sqrt{BC^2-AC^2}
# Hình
pytago | Diện tích hình vuông dựng trên cạnh huyền bằng tổng diện tích hai hình vuông dựng trên hai cạnh góc vuông
# Bản chất
Ghép bốn tam giác vuông bằng nhau (cạnh góc vuông $a, b$, cạnh huyền $c$) vào hình vuông cạnh $a+b$, phần còn lại là hình vuông cạnh $c$:
$$(a+b)^2=4\cdot\frac{ab}2+c^2\Rightarrow a^2+b^2=c^2$$
# Ví dụ
? Tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm. Tính cạnh huyền.
$BC=\sqrt{36+64}=10$ cm.
? Tam giác có ba cạnh 7, 24, 25 có vuông không?
$25^2=625=49+576=7^2+24^2$ ⇒ vuông (góc đối diện cạnh 25).
? Một chiếc tivi 43 inch có tỉ lệ màn hình $16:9$. Tính chiều rộng màn hình (1 inch = 2,54 cm).
Đường chéo $\sqrt{16^2+9^2}\approx18{,}36$ phần ⇒ mỗi phần $\approx2{,}342$ inch; chiều rộng $16\cdot2{,}342\approx37{,}5$ inch $\approx95$ cm.
# Ghi nhớ
Bộ ba Pythagore hay gặp: $(3;4;5)$, $(5;12;13)$, $(8;15;17)$, $(7;24;25)$ và các bội của chúng.
# Công cụ
tamgiac
# Lỗi sai
- Áp dụng cho tam giác chưa chứng minh là tam giác vuông.
- Lấy nhầm cạnh huyền (cạnh huyền là cạnh **đối diện góc vuông**, luôn lớn nhất).
- $\sqrt{a^2+b^2}=a+b$ (sai).
# Liên quan
TG04, HH26, LG15, CM14

@HH19 | Định lý Thalès thuận và đảo | 8 | CB | thales, ta let, talet, doan thang ti le, duong thang song song cat hai canh | Thales's (intercept) theorem
# Phát biểu
**Định lý Thalès:** Nếu một đường thẳng song song với một cạnh của tam giác và cắt hai cạnh còn lại thì nó định ra trên hai cạnh đó những đoạn thẳng **tương ứng tỉ lệ**.
**Định lý đảo:** Nếu một đường thẳng cắt hai cạnh của tam giác và định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ thì đường thẳng đó song song với cạnh còn lại.
# Công thức
MN ∥ BC :: \frac{AM}{AB}=\frac{AN}{AC},\qquad\frac{AM}{MB}=\frac{AN}{NC},\qquad\frac{MB}{AB}=\frac{NC}{AC}
# Hình
thales
# Ví dụ
? $\triangle ABC$ có $MN\parallel BC$ ($M\in AB,\ N\in AC$), $AM=3,\ MB=2,\ AC=10$. Tính $AN$.
$\dfrac{AN}{AC}=\dfrac{AM}{AB}=\dfrac35\Rightarrow AN=6$.
# Lỗi sai
- Lập tỉ số $\dfrac{AM}{AB}=\dfrac{MN}{BC}$ rồi dùng chiều đảo để kết luận song song (định lý đảo chỉ dùng tỉ số trên **hai cạnh**).
# Liên quan
HH20, HH21, HH17, CM25

@HH20 | Hệ quả của định lý Thalès | 8 | CB | he qua talet, tam giac tao thanh co ba canh ti le, MN/BC | Corollary of Thales's theorem
# Phát biểu
Nếu một đường thẳng cắt hai cạnh của tam giác và song song với cạnh còn lại thì nó tạo thành một tam giác mới có **ba cạnh tương ứng tỉ lệ** với ba cạnh của tam giác đã cho.
# Công thức
MN ∥ BC :: \frac{AM}{AB}=\frac{AN}{AC}=\frac{MN}{BC}
# Hình
thales
# Ví dụ
? Để đo khoảng cách $BC$ giữa hai điểm ở hai bờ sông, người ta dựng $MN\parallel BC$ với $AM=20$ m, $AB=50$ m, $MN=18$ m. Tính $BC$.
$\dfrac{MN}{BC}=\dfrac{AM}{AB}\Rightarrow BC=18\cdot\dfrac{50}{20}=45$ m.
# Liên quan
HH19, TT09

@HH21 | Đường trung bình của tam giác | 8 | CB | duong trung binh tam giac, noi trung diem hai canh, song song bang nua | Midsegment of a triangle
# Khái niệm
Đường trung bình của tam giác là đoạn thẳng **nối trung điểm hai cạnh**.
# Định lý
- Đường trung bình **song song với cạnh thứ ba** và **bằng nửa cạnh ấy**: $MN\parallel BC$, $MN=\dfrac{BC}2$.
- Đường thẳng đi qua trung điểm một cạnh và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.
# Hình
dtbtamgiac
# Ví dụ
? Chứng minh: trung điểm bốn cạnh của một tứ giác bất kì là bốn đỉnh của một hình bình hành.
Tứ giác $ABCD$, trung điểm $M, N, P, Q$ của $AB, BC, CD, DA$. $MN$ và $QP$ cùng song song và bằng $\dfrac{AC}2$ ⇒ $MNPQ$ là hình bình hành (hình **Varignon**).
# Liên quan
HH32, CM07, CM15

@HH22 | Tính chất đường phân giác của tam giác | 7,8 | CB | phan giac trong tam giac, ti le DB/DC=AB/AC, dong quy phan giac, tam duong tron noi tiep | Angle bisector theorem
# Định lý
- **Lớp 7:** ba đường phân giác của tam giác **đồng quy** tại một điểm $I$ cách đều ba cạnh — tâm đường tròn nội tiếp.
- **Lớp 8:** đường phân giác trong của một góc chia cạnh đối diện thành hai đoạn **tỉ lệ với hai cạnh kề** hai đoạn ấy.
# Công thức
AD là phân giác :: \frac{DB}{DC}=\frac{AB}{AC}
Tính trực tiếp :: DB=\frac{a\cdot c}{b+c},\quad DC=\frac{a\cdot b}{b+c}
# Hình
phangiac
noitiep
# Ví dụ
? $\triangle ABC$ có $AB=6,\ AC=9,\ BC=10$, $AD$ là phân giác. Tính $DB$.
$\dfrac{DB}{DC}=\dfrac69=\dfrac23\Rightarrow DB=\dfrac{2}{5}\cdot10=4$.
# Liên quan
HH09, DT15, CM25

@HH23 | Đường trung tuyến – Trọng tâm | 7 | CB | trung tuyen, trong tam, hai phan ba, dong quy trung tuyen | Median, centroid
# Khái niệm
**Đường trung tuyến** là đoạn thẳng nối một đỉnh với trung điểm cạnh đối diện. Ba đường trung tuyến **đồng quy** tại **trọng tâm** $G$.
# Công thức
Vị trí trọng tâm :: AG=\frac23AM,\quad GM=\frac13AM,\quad AG=2GM
Tọa độ (lớp 10) :: G\left(\frac{x_A+x_B+x_C}3;\ \frac{y_A+y_B+y_C}3\right)
Độ dài trung tuyến (lớp 10) :: m_a^2=\frac{2b^2+2c^2-a^2}4
# Hình
trungtuyen
# Tính chất
- Mỗi trung tuyến chia tam giác thành hai tam giác có **diện tích bằng nhau**; ba trung tuyến chia tam giác thành 6 tam giác có diện tích bằng nhau.
- Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.
# Ví dụ
? Trung tuyến $AM=9$ cm. Tính $AG$, $GM$.
$AG=6$ cm, $GM=3$ cm.
# Liên quan
HH24, HH25, NC01, VT12

@HH24 | Đường cao – Trực tâm | 7 | CB | duong cao, truc tam, dong quy duong cao, chan duong cao | Altitude, orthocenter
# Khái niệm
**Đường cao** là đoạn vuông góc kẻ từ một đỉnh đến đường thẳng chứa cạnh đối diện. Ba đường cao (hoặc đường thẳng chứa chúng) **đồng quy** tại **trực tâm** $H$.
# Tính chất
- Tam giác nhọn: $H$ nằm trong; tam giác vuông: $H$ trùng đỉnh góc vuông; tam giác tù: $H$ nằm ngoài.
- Trong tam giác cân, đường cao ứng với cạnh đáy đồng thời là trung tuyến, phân giác, trung trực.
# Công thức
Đường cao theo diện tích :: h_a=\frac{2S}a
# Hình
duongcao
# Liên quan
HH23, HH28, CM04, NC01

@HH25 | Đường trung trực của tam giác – Tâm đường tròn ngoại tiếp | 7 | CB | trung truc tam giac, tam duong tron ngoai tiep, dong quy trung truc, cach deu ba dinh | Circumcenter
# Định lý
Ba đường trung trực của tam giác **đồng quy** tại một điểm $O$ **cách đều ba đỉnh** — tâm đường tròn ngoại tiếp tam giác.
# Tính chất
- Tam giác nhọn: $O$ nằm trong; tam giác vuông: $O$ là **trung điểm cạnh huyền**; tam giác tù: $O$ nằm ngoài.
# Hình
ngoaitiep
# Liên quan
HH08, DT16, NC01

@HH26 | Hệ thức lượng trong tam giác vuông | 9 | VD | he thuc luong tam giac vuong, b^2=ab', h^2=b'c', ah=bc, 1/h^2, hinh chieu | Right-triangle metric relations
# Phát biểu
$\triangle ABC$ vuông tại $A$, đường cao $AH=h$; $BC=a$, $CA=b$, $AB=c$; $HB=c'$, $HC=b'$ là hình chiếu của $c, b$ trên cạnh huyền. Các hệ thức sau chứng minh được nhờ **tam giác đồng dạng**.
# Công thức
Cạnh góc vuông và hình chiếu :: b^2=a\cdot b',\qquad c^2=a\cdot c'
Đường cao và hình chiếu :: h^2=b'\cdot c'
Đường cao và cạnh :: a\cdot h=b\cdot c
Nghịch đảo :: \frac1{h^2}=\frac1{b^2}+\frac1{c^2}
# Hình
htlvuong
# Ví dụ
? Tam giác vuông có $b'=9,\ c'=16$. Tính $h,\ b,\ c$.
$h=\sqrt{9\cdot16}=12$; $a=25$; $b=\sqrt{25\cdot9}=15$; $c=\sqrt{25\cdot16}=20$.
# Liên quan
HH18, HH17, LG18

@HH27 | Công thức Heron | 10 | CB | heron, hê rông, dien tich biet ba canh, nua chu vi | Heron's formula
# Công thức
Heron :: S=\sqrt{p(p-a)(p-b)(p-c)},\qquad p=\frac{a+b+c}2
# Hình
heron
# Ví dụ
? Tính diện tích tam giác có ba cạnh 5, 6, 7.
$p=9$; $S=\sqrt{9\cdot4\cdot3\cdot2}=\sqrt{216}=6\sqrt6\approx14{,}7$.
? Một mảnh đất tam giác có ba cạnh 30 m, 40 m, 50 m. Tính diện tích.
$p=60$; $S=\sqrt{60\cdot30\cdot20\cdot10}=600$ m² (đây là tam giác vuông: $\dfrac12\cdot30\cdot40=600$ ✓).
# Công cụ
tamgiac
# Liên quan
LG16, HH28

@HH28 | Các công thức tính diện tích tam giác | 6-10 | CB | dien tich tam giac, nua tich day nhan chieu cao, sin, heron, R, r, toa do | Triangle area formulas
# Công thức
Đáy × chiều cao :: S=\frac12a\cdot h_a
Hai cạnh, góc xen giữa :: S=\frac12bc\sin A
Heron :: S=\sqrt{p(p-a)(p-b)(p-c)}
Theo R :: S=\frac{abc}{4R}
Theo r :: S=p\cdot r
Tam giác vuông :: S=\frac12\cdot\text{tích hai cạnh góc vuông}
Tam giác đều cạnh a :: S=\frac{a^2\sqrt3}4
Theo tọa độ :: S=\frac12\left|(x_B-x_A)(y_C-y_A)-(x_C-x_A)(y_B-y_A)\right|
# Hình
dientichtg
# Ghi nhớ
- Hai tam giác **cùng chiều cao** thì tỉ số diện tích bằng tỉ số hai đáy.
- Hai tam giác **cùng đáy** thì tỉ số diện tích bằng tỉ số hai chiều cao.
# Liên quan
HH27, LG16, CM26

@@ Kiến thức nâng cao về tam giác
@NC01 | Đường thẳng Euler | 9-10 | NC | duong thang euler, truc tam trong tam tam ngoai tiep thang hang, GH=2GO | Euler line
# Phát biểu
Trong tam giác không đều, trực tâm $H$, trọng tâm $G$ và tâm đường tròn ngoại tiếp $O$ **thẳng hàng**; $G$ nằm giữa và $GH=2GO$.
# Công thức
Hệ thức vectơ :: \overrightarrow{OH}=\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}
# Hình
euler
# Bản chất
Gọi $M$ là trung điểm $BC$. Chứng minh được $AH=2OM$ và $AH\parallel OM$ (cùng vuông góc $BC$), nên $\triangle AHG\backsim\triangle MOG$ tỉ số 2 ⇒ $H, G, O$ thẳng hàng và $GH=2GO$.
# Liên quan
HH23, HH24, HH25, NC04

@NC02 | Định lý Ceva | 9-10 | NC | dinh ly ceva, ba duong thang dong quy, ti so | Ceva's theorem
# Phát biểu
Cho $D, E, F$ lần lượt nằm trên các cạnh $BC, CA, AB$ của $\triangle ABC$. Ba đường $AD, BE, CF$ **đồng quy** khi và chỉ khi:
$$\frac{DB}{DC}\cdot\frac{EC}{EA}\cdot\frac{FA}{FB}=1$$
# Hình
ceva
# Ứng dụng
Chứng minh nhanh sự đồng quy của ba trung tuyến (mỗi tỉ số bằng 1), ba phân giác (tích $\dfrac ca\cdot\dfrac ab\cdot\dfrac bc=1$).
# Liên quan
NC03, CM06

@NC03 | Định lý Menelaus | 9-10 | NC | dinh ly menelaus, ba diem thang hang, cat tuyen | Menelaus's theorem
# Phát biểu
Một đường thẳng cắt các đường thẳng $BC, CA, AB$ lần lượt tại $D, E, F$ (không trùng đỉnh). Khi đó $D, E, F$ **thẳng hàng** khi và chỉ khi:
$$\frac{DB}{DC}\cdot\frac{EC}{EA}\cdot\frac{FA}{FB}=1$$
(dùng độ dài; với tỉ số có hướng thì tích bằng $-1$).
# Hình
menelaus
# Liên quan
NC02, CM05

@NC04 | Đường tròn chín điểm (đường tròn Euler) | 10 | NC | duong tron chin diem, duong tron euler, trung diem, chan duong cao | Nine-point circle
# Phát biểu
Trong mọi tam giác, **9 điểm** sau cùng nằm trên một đường tròn: trung điểm ba cạnh; chân ba đường cao; trung điểm ba đoạn nối trực tâm với ba đỉnh.
Tâm $N$ là trung điểm $OH$, bán kính bằng $\dfrac R2$.
# Hình
chindiem
# Liên quan
NC01, DT16

@NC05 | Định lý Stewart | 10 | NC | dinh ly stewart, do dai doan noi dinh voi canh doi dien | Stewart's theorem
# Phát biểu
Cho $D$ thuộc cạnh $BC$ với $BD=m,\ DC=n$, $AD=d$, $BC=a=m+n$. Khi đó:
$$b^2m+c^2n=a\left(d^2+mn\right)$$
# Hình
stewart
# Ứng dụng
Khi $D$ là trung điểm ($m=n=\frac a2$) ta được công thức độ dài trung tuyến $m_a^2=\dfrac{2b^2+2c^2-a^2}4$.
# Liên quan
HH23, LG16

@NC06 | Định lý Ptolemy | 9-10 | NC | dinh ly ptoleme, tu giac noi tiep, tich hai duong cheo | Ptolemy's theorem
# Phát biểu
Tứ giác $ABCD$ **nội tiếp** đường tròn thì tích hai đường chéo bằng tổng các tích hai cặp cạnh đối:
$$AC\cdot BD=AB\cdot CD+AD\cdot BC$$
Với tứ giác bất kì: $AC\cdot BD\le AB\cdot CD+AD\cdot BC$ (bất đẳng thức Ptolemy), dấu "=" khi tứ giác nội tiếp.
# Hình
ptolemy
# Liên quan
DT13, DT14

@@ Tứ giác và đa giác
@HH29 | Tứ giác và tổng các góc | 8 | CB | tu giac, tu giac loi, tong bon goc 360, duong cheo | Quadrilateral
# Khái niệm
Tứ giác $ABCD$ gồm bốn đoạn $AB, BC, CD, DA$, trong đó không có hai đoạn nào cùng nằm trên một đường thẳng. **Tứ giác lồi** luôn nằm về một phía của đường thẳng chứa bất kì cạnh nào.
# Định lý
Tổng các góc của một tứ giác bằng $360^\circ$.
# Bản chất
Đường chéo $AC$ chia tứ giác thành hai tam giác, mỗi tam giác có tổng góc $180^\circ$.
# Hình
tugiac
# Ví dụ
? Tứ giác có ba góc $80^\circ,\ 95^\circ,\ 110^\circ$. Tính góc thứ tư.
$360^\circ-285^\circ=75^\circ$.
# Liên quan
HH11, HH39

@HH30 | Hình thang | 6,8 | CB | hinh thang, hai day song song, hinh thang vuong, dien tich hinh thang | Trapezoid
# Khái niệm
**Hình thang** là tứ giác có hai cạnh đối **song song** (hai đáy). **Hình thang vuông** có một cạnh bên vuông góc với hai đáy.
# Công thức
Diện tích :: S=\frac{(a+b)\cdot h}2
Hai góc kề một cạnh bên :: \hat A+\hat B=180^\circ\ (AD\parallel BC)
# Hình
hinhthang
# Ví dụ
? Hình thang có hai đáy 6 cm và 10 cm, chiều cao 5 cm. Tính diện tích.
$S=\dfrac{(6+10)\cdot5}2=40$ cm².
# Liên quan
HH31, HH32

@HH31 | Hình thang cân | 6,8 | CB | hinh thang can, hai goc ke day bang nhau, hai duong cheo bang nhau, dau hieu | Isosceles trapezoid
# Khái niệm
**Hình thang cân** là hình thang có **hai góc kề một đáy bằng nhau**.
# Tính chất
- Hai cạnh bên bằng nhau.
- Hai đường chéo bằng nhau.
- Có một trục đối xứng (đường thẳng qua trung điểm hai đáy); nội tiếp được đường tròn.
# Dấu hiệu
Hình thang có hai góc kề một đáy bằng nhau, hoặc có **hai đường chéo bằng nhau** là hình thang cân.
# Hình
thangcan
# Lỗi sai
- Hình thang có hai cạnh bên bằng nhau **chưa chắc** là hình thang cân (có thể là hình bình hành).
# Liên quan
HH30, CM19

@HH32 | Đường trung bình của hình thang | 8 | VD | duong trung binh hinh thang, nua tong hai day | Midsegment of a trapezoid
# Khái niệm
Đường trung bình của hình thang là đoạn nối **trung điểm hai cạnh bên**.
# Định lý
Đường trung bình của hình thang song song với hai đáy và bằng **nửa tổng hai đáy**: $MN=\dfrac{AD+BC}2$.
# Hình
dtbthang
# Ví dụ
? Hình thang có hai đáy 8 cm và 14 cm. Tính độ dài đường trung bình.
$\dfrac{8+14}2=11$ cm. Diện tích hình thang = đường trung bình × chiều cao.
# Liên quan
HH21, HH30

@HH33 | Hình bình hành | 6,8 | CB | hinh binh hanh, canh doi song song, duong cheo cat nhau tai trung diem, dau hieu nhan biet | Parallelogram
# Khái niệm
**Hình bình hành** là tứ giác có các cạnh đối **song song**.
# Tính chất
- Các cạnh đối bằng nhau; các góc đối bằng nhau.
- Hai đường chéo **cắt nhau tại trung điểm** mỗi đường (tâm đối xứng).
# Dấu hiệu
1. Tứ giác có các cạnh đối song song.
2. Tứ giác có các cạnh đối bằng nhau.
3. Tứ giác có **hai cạnh đối song song và bằng nhau**.
4. Tứ giác có các góc đối bằng nhau.
5. Tứ giác có hai đường chéo cắt nhau tại trung điểm mỗi đường.
# Công thức
Diện tích :: S=a\cdot h_a=ab\sin\alpha
# Hình
hbh
# Liên quan
CM15, HH34, HH35, VT06

@HH34 | Hình chữ nhật | 6,8 | CB | hinh chu nhat, bon goc vuong, duong cheo bang nhau, dau hieu | Rectangle
# Khái niệm
**Hình chữ nhật** là tứ giác có **bốn góc vuông**.
# Tính chất
Có mọi tính chất của hình bình hành và hình thang cân; **hai đường chéo bằng nhau** và cắt nhau tại trung điểm mỗi đường.
# Dấu hiệu
1. Tứ giác có ba góc vuông.
2. Hình bình hành có một góc vuông.
3. Hình bình hành có hai đường chéo bằng nhau.
4. Hình thang cân có một góc vuông.
# Công thức
Chu vi, diện tích :: C=2(a+b),\quad S=ab
Đường chéo :: d=\sqrt{a^2+b^2}
# Hình
hcn
# Ứng dụng
Trong tam giác vuông, trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền (vì hình chữ nhật có hai đường chéo bằng nhau).
# Liên quan
CM16, HH33

@HH35 | Hình thoi | 6,8 | CB | hinh thoi, bon canh bang nhau, duong cheo vuong goc, phan giac, dien tich hinh thoi | Rhombus
# Khái niệm
**Hình thoi** là tứ giác có **bốn cạnh bằng nhau**.
# Tính chất
Có mọi tính chất của hình bình hành; hai đường chéo **vuông góc** với nhau và là **phân giác** các góc của hình thoi.
# Dấu hiệu
1. Tứ giác có bốn cạnh bằng nhau.
2. Hình bình hành có hai cạnh kề bằng nhau.
3. Hình bình hành có hai đường chéo vuông góc.
4. Hình bình hành có một đường chéo là phân giác của một góc.
# Công thức
Diện tích :: S=\frac{d_1\cdot d_2}2
# Hình
thoi
# Ví dụ
? Hình thoi có hai đường chéo 6 cm và 8 cm. Tính cạnh và diện tích.
Nửa đường chéo 3 và 4 ⇒ cạnh $\sqrt{9+16}=5$ cm; $S=\dfrac{6\cdot8}2=24$ cm².
# Liên quan
CM17, HH33

@HH36 | Hình vuông | 6,8 | CB | hinh vuong, duong cheo hinh vuong, dau hieu nhan biet hinh vuong | Square
# Khái niệm
**Hình vuông** là tứ giác có **bốn góc vuông và bốn cạnh bằng nhau**. Hình vuông vừa là hình chữ nhật, vừa là hình thoi.
# Dấu hiệu
1. Hình chữ nhật có hai cạnh kề bằng nhau.
2. Hình chữ nhật có hai đường chéo vuông góc.
3. Hình chữ nhật có một đường chéo là phân giác.
4. Hình thoi có một góc vuông.
5. Hình thoi có hai đường chéo bằng nhau.
# Công thức
Chu vi, diện tích :: C=4a,\quad S=a^2=\frac{d^2}2
Đường chéo :: d=a\sqrt2
# Hình
hvuong
# Liên quan
CM18, HH34, HH35

@HH37 | Đa giác đều | 9 | CB | da giac deu, luc giac deu, goc o tam, duong tron ngoai tiep da giac, canh da giac deu | Regular polygon
# Khái niệm
**Đa giác đều** là đa giác lồi có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau. Mọi đa giác đều đều nội tiếp và ngoại tiếp được đường tròn (cùng tâm).
# Công thức
Mỗi góc trong :: \frac{(n-2)\cdot180^\circ}n
Góc ở tâm :: \frac{360^\circ}n
Cạnh theo R :: a=2R\sin\frac{180^\circ}n
Lục giác đều :: a=R,\quad S=\frac{3\sqrt3}2a^2
# Hình
dagiacdeu: 6
dagiacdeu: 5
# Ví dụ
? Tính số đo mỗi góc của ngũ giác đều.
$\dfrac{3\cdot180^\circ}5=108^\circ$.
? Phép quay tâm $O$ góc bao nhiêu giữ nguyên lục giác đều tâm $O$?
Các góc $60^\circ,\ 120^\circ,\dots,\ 360^\circ$.
# Liên quan
HH39, DT16, HH10

@HH38 | Chu vi và diện tích các hình phẳng | 6 | CB | chu vi, dien tich, hinh chu nhat, hinh vuong, hinh binh hanh, hinh thoi, hinh thang, hinh tron | Perimeter and area
# Bảng
| Hình | Chu vi | Diện tích |
| Hình vuông cạnh $a$ | $4a$ | $a^2$ |
| Hình chữ nhật $a\times b$ | $2(a+b)$ | $ab$ |
| Hình bình hành đáy $a$, cao $h$ | $2(a+b)$ | $ah$ |
| Hình thoi chéo $d_1, d_2$ | $4a$ | $\dfrac{d_1d_2}2$ |
| Hình thang đáy $a, b$, cao $h$ | tổng 4 cạnh | $\dfrac{(a+b)h}2$ |
| Tam giác | $a+b+c$ | $\dfrac12ah$ |
| Hình tròn bán kính $R$ | $2\pi R$ | $\pi R^2$ |
# Ví dụ
? Một mảnh vườn hình chữ nhật dài 25 m, rộng 12 m, có lối đi rộng 1 m chạy dọc giữa vườn theo chiều dài. Tính diện tích trồng rau.
$25\cdot12-25\cdot1=275$ m².
# Ghi nhớ
Đa giác phức tạp: **chia** thành các hình quen thuộc hoặc **bù** (lấy hình lớn trừ phần thừa).
# Liên quan
HH28, DT18, TT10, BT17

@HH39 | Tổng số đo các góc trong đa giác | 8,9 | VD | tong goc da giac, (n-2)180, goc ngoai da giac 360 | Interior angle sum of polygons
# Công thức
Tổng các góc trong của n-giác lồi :: (n-2)\cdot180^\circ
Tổng các góc ngoài (mỗi đỉnh một góc) :: 360^\circ
# Bản chất
Từ một đỉnh kẻ $n-3$ đường chéo, chia đa giác thành $n-2$ tam giác.
# Ví dụ
? Tổng các góc của lục giác lồi?
$(6-2)\cdot180^\circ=720^\circ$.
? Đa giác đều có mỗi góc trong $140^\circ$ có bao nhiêu cạnh?
Mỗi góc ngoài $40^\circ$ ⇒ $n=\dfrac{360^\circ}{40^\circ}=9$ cạnh.
# Liên quan
HH29, HH37, HH40

@HH40 | Số đường chéo của đa giác | 8 | VD | so duong cheo, n(n-3)/2, da giac n canh | Number of diagonals
# Công thức
Số đường chéo của đa giác n cạnh :: \frac{n(n-3)}2
Từ một đỉnh :: n-3\ \text{đường chéo}
# Bản chất
Mỗi đỉnh nối với $n-3$ đỉnh không kề nó; mỗi đường chéo được đếm hai lần.
# Hình
duongcheo
# Ví dụ
? Đa giác 10 cạnh có bao nhiêu đường chéo?
$\dfrac{10\cdot7}2=35$.
? Đa giác nào có số đường chéo bằng số cạnh?
$\dfrac{n(n-3)}2=n\iff n=5$: ngũ giác.
# Liên quan
HH39, XS19
`);
