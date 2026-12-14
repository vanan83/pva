/* Chuyên đề HÌNH HỌC KHÔNG GIAN — KH01–KH10 (hình khối), KG01–KG20 */
BK.nap('kg', String.raw`
@@ Các hình khối trong thực tiễn
@KH01 | Hình lập phương | 7 | CB | hinh lap phuong, the tich lap phuong, dien tich xung quanh, duong cheo | Cube
# Khái niệm
Hình lập phương có **6 mặt là hình vuông** bằng nhau, 12 cạnh bằng nhau, 8 đỉnh, 4 đường chéo bằng nhau.
# Công thức
Diện tích xung quanh :: S_{xq}=4a^2
Diện tích toàn phần :: S_{tp}=6a^2
Thể tích :: V=a^3
Đường chéo :: d=a\sqrt3
# Hình
lapphuong
# Ví dụ
? Một bể hình lập phương cạnh 1,2 m chứa đầy nước. Bể chứa bao nhiêu lít?
$V=1{,}2^3=1{,}728\ \text{m}^3=1728$ lít.
# Công cụ
khoi
# Liên quan
KH02, BT18

@KH02 | Hình hộp chữ nhật | 7 | CB | hinh hop chu nhat, the tich hop, abc, duong cheo hinh hop | Rectangular box
# Khái niệm
Hình hộp chữ nhật có **6 mặt là hình chữ nhật**; ba kích thước: chiều dài $a$, chiều rộng $b$, chiều cao $c$.
# Công thức
Diện tích xung quanh :: S_{xq}=2(a+b)c
Diện tích toàn phần :: S_{tp}=2(ab+bc+ca)
Thể tích :: V=abc
Đường chéo :: d=\sqrt{a^2+b^2+c^2}
# Hình
hop: 4,2.5,2
# Ví dụ
? Một căn phòng dài 5 m, rộng 4 m, cao 3 m. Tính diện tích cần sơn bốn bức tường (không tính cửa) và độ dài đường chéo phòng.
$S_{xq}=2(5+4)\cdot3=54\ \text{m}^2$; $d=\sqrt{25+16+9}=\sqrt{50}\approx7{,}07$ m.
# Lỗi sai
- Tính diện tích sơn tường bằng $S_{tp}$ (gồm cả trần và sàn).
- Không đổi về cùng đơn vị trước khi nhân.
# Công cụ
khoi
# Liên quan
KH01, KH03

@KH03 | Hình lăng trụ đứng tam giác, tứ giác | 7 | CB | lang tru dung, lang tru tam giac, lang tru tu giac, chu vi day nhan chieu cao | Right prism
# Khái niệm
Hình lăng trụ đứng có hai **đáy** là hai đa giác bằng nhau nằm trong hai mặt phẳng song song; các **mặt bên** là hình chữ nhật, vuông góc với đáy. Độ dài cạnh bên là **chiều cao**.
# Công thức
Diện tích xung quanh :: S_{xq}=C_{đáy}\cdot h
Thể tích :: V=S_{đáy}\cdot h
# Hình
langtru
# Ví dụ
? Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông 3 cm, 4 cm; chiều cao 10 cm. Tính $S_{xq}$ và $V$.
Cạnh huyền 5 cm. $S_{xq}=(3+4+5)\cdot10=120\ \text{cm}^2$; $V=\dfrac12\cdot3\cdot4\cdot10=60\ \text{cm}^3$.
# Công cụ
khoi
# Liên quan
KH02, KG18

@KH04 | Hình chóp tam giác đều, chóp tứ giác đều | 8 | CB | hinh chop deu, trung doan, chop tu giac deu, chop tam giac deu, kim tu thap | Regular pyramid
# Khái niệm
Hình chóp đều có **đáy là đa giác đều**, các cạnh bên bằng nhau; chân đường cao trùng **tâm của đáy**. Đường cao của mặt bên kẻ từ đỉnh là **trung đoạn** $d$.
# Công thức
Diện tích xung quanh :: S_{xq}=p\cdot d\quad(p\ \text{là nửa chu vi đáy})
Thể tích :: V=\frac13S_{đáy}\cdot h
# Hình
chop
# Ví dụ
? Chóp tứ giác đều có cạnh đáy 6 cm, chiều cao 4 cm. Tính trung đoạn, $S_{xq}$ và $V$.
Trung đoạn $d=\sqrt{4^2+3^2}=5$ cm. $S_{xq}=12\cdot5=60\ \text{cm}^2$. $V=\dfrac13\cdot36\cdot4=48\ \text{cm}^3$.
# Lỗi sai
- Nhầm **trung đoạn** (đường cao mặt bên) với **chiều cao** hình chóp.
- Quên hệ số $\dfrac13$ trong thể tích.
# Công cụ
khoi
# Liên quan
KG17, KH08

@KH05 | Hình trụ | 9 | CB | hinh tru, the tich tru, dien tich xung quanh tru, 2 pi r h | Cylinder
# Khái niệm
Quay một hình chữ nhật quanh một cạnh cố định ta được **hình trụ**. Hai đáy là hai hình tròn bán kính $r$, chiều cao $h$.
# Công thức
Diện tích xung quanh :: S_{xq}=2\pi rh
Diện tích toàn phần :: S_{tp}=2\pi rh+2\pi r^2
Thể tích :: V=\pi r^2h
# Hình
tru
# Ví dụ
? Một lon nước hình trụ có đường kính đáy 6 cm, cao 12 cm. Tính thể tích.
$r=3$: $V=\pi\cdot9\cdot12=108\pi\approx339{,}3\ \text{cm}^3$.
# Lỗi sai
- Dùng **đường kính** thay cho bán kính trong công thức.
# Công cụ
khoi
# Liên quan
KH06, KH09

@KH06 | Hình nón | 9 | CB | hinh non, duong sinh, the tich non, pi r l | Cone
# Khái niệm
Quay một tam giác vuông quanh một cạnh góc vuông cố định ta được **hình nón**; cạnh huyền tạo nên **đường sinh** $l$.
# Công thức
Đường sinh :: l=\sqrt{r^2+h^2}
Diện tích xung quanh :: S_{xq}=\pi rl
Diện tích toàn phần :: S_{tp}=\pi rl+\pi r^2
Thể tích :: V=\frac13\pi r^2h
# Hình
non
# Ví dụ
? Hình nón có bán kính đáy 3 cm, chiều cao 4 cm. Tính $S_{xq}$ và $V$.
$l=5$; $S_{xq}=15\pi\ \text{cm}^2$; $V=\dfrac13\pi\cdot9\cdot4=12\pi\ \text{cm}^3$.
# Công cụ
khoi
# Liên quan
KH05, KH07

@KH07 | Hình nón cụt | 9 | VD | hinh non cut, xo, chau cay, non cut | Frustum
# Khái niệm
Cắt hình nón bởi một mặt phẳng song song với đáy, phần nằm giữa mặt phẳng và đáy là **hình nón cụt**, hai đáy bán kính $r_1,\ r_2$.
# Công thức
Diện tích xung quanh :: S_{xq}=\pi(r_1+r_2)l
Thể tích :: V=\frac13\pi h\left(r_1^2+r_1r_2+r_2^2\right)
# Hình
noncut
# Ví dụ
? Một cái xô có đáy bán kính 10 cm, miệng bán kính 15 cm, cao 30 cm. Xô chứa được bao nhiêu lít?
$V=\dfrac13\pi\cdot30\,(100+150+225)=4750\pi\approx14\,923\ \text{cm}^3\approx14{,}9$ lít.
# Công cụ
khoi
# Liên quan
KH06

@KH08 | Tứ diện đều | 11 | VD | tu dien deu, the tich tu dien deu, a^3 can2/12 | Regular tetrahedron
# Khái niệm
Tứ diện đều có **4 mặt là tam giác đều** bằng nhau; mọi cạnh bằng $a$.
# Công thức
Chiều cao :: h=\frac{a\sqrt6}3
Thể tích :: V=\frac{a^3\sqrt2}{12}
Diện tích toàn phần :: S=a^2\sqrt3
# Hình
tudien
# Bản chất
Chân đường cao là trọng tâm $G$ của đáy, $AG=\dfrac{a\sqrt3}3$, nên $h=\sqrt{a^2-\dfrac{a^2}3}=\dfrac{a\sqrt6}3$; $V=\dfrac13\cdot\dfrac{a^2\sqrt3}4\cdot\dfrac{a\sqrt6}3=\dfrac{a^3\sqrt2}{12}$.
# Ví dụ
? Tính thể tích tứ diện đều cạnh 6 cm.
$V=\dfrac{216\sqrt2}{12}=18\sqrt2\approx25{,}5\ \text{cm}^3$.
# Công cụ
khoi
# Liên quan
KH04, KG17

@KH09 | Hình cầu, mặt cầu | 9 | CB | hinh cau, mat cau, the tich cau, 4 pi r^2, 4/3 pi r^3 | Sphere
# Khái niệm
Quay một nửa hình tròn quanh đường kính cố định ta được **hình cầu**. Mặt ngoài là **mặt cầu** tâm $O$, bán kính $R$.
# Công thức
Diện tích mặt cầu :: S=4\pi R^2
Thể tích :: V=\frac43\pi R^3
# Hình
cau
# Bản chất
Archimedes: thể tích hình cầu bằng $\dfrac23$ thể tích hình trụ ngoại tiếp ($\pi R^2\cdot2R$). Ở lớp 12 có thể chứng minh bằng tích phân: $V=\pi\displaystyle\int_{-R}^{R}(R^2-x^2)\,dx$.
# Ví dụ
? Một quả bóng có đường kính 22 cm. Tính diện tích da làm vỏ và thể tích quả bóng.
$R=11$: $S=4\pi\cdot121=484\pi\approx1520{,}5\ \text{cm}^2$; $V=\dfrac43\pi\cdot1331\approx5575{,}3\ \text{cm}^3$.
# Lỗi sai
- Diện tích mặt cầu viết $\pi R^2$ (đó là diện tích hình tròn lớn) — đúng là **gấp 4 lần**.
# Công cụ
khoi
# Liên quan
KH05, GT21, OX11

@KH10 | Khối đa diện, khối lăng trụ, khối chóp | 11 | CB | khoi da dien, khoi lang tru, khoi chop, chop cut, Euler da dien | Polyhedra
# Khái niệm
**Hình đa diện** là hình gồm hữu hạn đa giác (mặt) thỏa mãn: hai mặt bất kì hoặc không chung điểm, hoặc chung một đỉnh, hoặc chung một cạnh; mỗi cạnh là cạnh chung của đúng hai mặt. Hình đa diện cùng phần bên trong là **khối đa diện**.
# Công thức
Khối lăng trụ :: V=S\cdot h
Khối chóp :: V=\frac13S\cdot h
Khối chóp cụt (đáy S, S') :: V=\frac13h\left(S+\sqrt{SS'}+S'\right)
Hệ thức Euler (đa diện lồi) :: Đ-C+M=2
# Hình
langtru
chop
# Ví dụ
? Hình lăng trụ tam giác có bao nhiêu đỉnh, cạnh, mặt? Kiểm tra hệ thức Euler.
6 đỉnh, 9 cạnh, 5 mặt: $6-9+5=2$ ✓.
# Liên quan
KG17, KG18

@@ Quan hệ song song trong không gian
@KG01 | Điểm, đường thẳng, mặt phẳng; tính chất thừa nhận | 11 | CB | diem duong thang mat phang khong gian, tinh chat thua nhan, xac dinh mat phang | Points, lines and planes
# Khái niệm
Mặt phẳng được kí hiệu $(P)$, $(ABC)$… Một mặt phẳng **được xác định** khi biết:
- ba điểm không thẳng hàng;
- một đường thẳng và một điểm không thuộc nó;
- hai đường thẳng cắt nhau; hai đường thẳng song song.
# Tính chất
- Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.
- Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.
- Nếu một đường thẳng có hai điểm thuộc mặt phẳng thì mọi điểm của nó đều thuộc mặt phẳng đó.
- Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng còn điểm chung khác, và tập điểm chung là một **đường thẳng** (giao tuyến).
# Hình
matphang
# Liên quan
KG02, KG03

@KG02 | Hình chóp, hình tứ diện | 11 | CB | hinh chop, hinh tu dien, mat ben, canh ben, day | Pyramid and tetrahedron
# Khái niệm
Cho đa giác $A_1A_2\ldots A_n$ và điểm $S$ không thuộc mặt phẳng chứa nó. Hình gồm đa giác và các tam giác $SA_1A_2,\ldots$ là **hình chóp** $S.A_1A_2\ldots A_n$. Hình chóp tam giác gọi là **tứ diện**.
# Hình
chop
tudien
# Ví dụ
? Hình chóp $S.ABCD$ có bao nhiêu mặt, bao nhiêu cạnh?
5 mặt (1 đáy + 4 mặt bên), 8 cạnh (4 cạnh đáy + 4 cạnh bên).
# Liên quan
KG01, KH04

@KG03 | Tìm giao tuyến của hai mặt phẳng | 11 | VD | giao tuyen hai mat phang, hai diem chung, giao tuyen song song | Intersection line of two planes
# Phương pháp
- **Cách 1:** tìm **hai điểm chung** phân biệt của hai mặt phẳng; giao tuyến là đường thẳng qua hai điểm đó.
- **Cách 2:** tìm một điểm chung $M$ và hai đường thẳng song song $a\subset(P),\ b\subset(Q)$: giao tuyến đi qua $M$ và **song song** với $a, b$.
> Điểm chung thường là giao của hai đường thẳng **cùng nằm trong một mặt phẳng** (như hai đường chéo của đáy).
# Hình
giaotuyen
# Ví dụ
? Hình chóp $S.ABCD$ đáy là tứ giác có $AC$ cắt $BD$ tại $O$. Tìm giao tuyến của $(SAC)$ và $(SBD)$.
$S$ là điểm chung thứ nhất; $O\in AC\subset(SAC)$ và $O\in BD\subset(SBD)$ là điểm chung thứ hai. Giao tuyến là $SO$.
? Hình chóp $S.ABCD$ đáy là hình bình hành. Tìm giao tuyến của $(SAB)$ và $(SCD)$.
$S$ chung, $AB\parallel CD$ ⇒ giao tuyến là đường thẳng qua $S$ song song với $AB$.
# Lỗi sai
- Lấy giao điểm của hai đường thẳng **chéo nhau** (không cắt nhau) làm điểm chung.
# Liên quan
KG04, KG05

@KG04 | Giao điểm của đường thẳng và mặt phẳng; thiết diện | 11 | VD | giao diem duong thang mat phang, thiet dien, mat phang phu | Line–plane intersection, cross-section
# Phương pháp
Tìm giao điểm của $d$ và $(P)$:
1. Chọn mặt phẳng phụ $(Q)$ chứa $d$.
2. Tìm giao tuyến $\Delta=(P)\cap(Q)$.
3. Giao điểm cần tìm là $d\cap\Delta$.
**Thiết diện**: lần lượt tìm giao tuyến của mặt phẳng cắt với từng mặt của hình chóp; đa giác tạo bởi các đoạn giao tuyến là thiết diện.
# Ví dụ
? Hình chóp $S.ABCD$, $M$ thuộc cạnh $SC$. Tìm giao điểm của $AM$ với $(SBD)$.
Mặt phẳng phụ $(SAC)\supset AM$; $(SAC)\cap(SBD)=SO$ ($O=AC\cap BD$). Giao điểm là $I=AM\cap SO$.
# Liên quan
KG03

@KG05 | Hai đường thẳng song song, chéo nhau | 11 | CB | hai duong thang song song khong gian, cheo nhau, dong phang | Parallel and skew lines
# Khái niệm
Hai đường thẳng trong không gian:
- **đồng phẳng**: cắt nhau, song song hoặc trùng nhau;
- **chéo nhau**: không cùng nằm trong mặt phẳng nào.
# Tính chất
- Qua một điểm ngoài đường thẳng $a$ có duy nhất một đường thẳng song song với $a$.
- Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.
- **Định lí ba giao tuyến:** ba mặt phẳng cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó đồng quy hoặc đôi một song song.
# Ví dụ
? Tứ diện $ABCD$: $AB$ và $CD$ có vị trí thế nào?
Nếu chúng đồng phẳng thì $A,B,C,D$ đồng phẳng — vô lí. Vậy $AB$ và $CD$ chéo nhau.
# Liên quan
KG06, KG16

@KG06 | Đường thẳng song song với mặt phẳng | 11 | CB | duong thang song song mat phang, dieu kien song song, a // (P) | Line parallel to plane
# Định lý
**Dấu hiệu:** nếu $a\not\subset(P)$ và $a$ song song với một đường thẳng $d\subset(P)$ thì $a\parallel(P)$.
# Tính chất
Nếu $a\parallel(P)$ và mặt phẳng $(Q)\supset a$ cắt $(P)$ theo giao tuyến $b$ thì $b\parallel a$.
# Ví dụ
? Hình chóp $S.ABCD$ đáy hình bình hành, $M, N$ là trung điểm $SA, SB$. Chứng minh $MN\parallel(SCD)$.
$MN\parallel AB$ (đường trung bình) và $AB\parallel CD$ ⇒ $MN\parallel CD\subset(SCD)$, $MN\not\subset(SCD)$ ⇒ $MN\parallel(SCD)$.
# Liên quan
KG05, KG07

@KG07 | Hai mặt phẳng song song; hình lăng trụ, hình hộp | 11 | CB | hai mat phang song song, lang tru, hinh hop, Thales khong gian | Parallel planes
# Định lý
**Dấu hiệu:** nếu $(P)$ chứa hai đường thẳng **cắt nhau** cùng song song với $(Q)$ thì $(P)\parallel(Q)$.
# Tính chất
- Qua một điểm ngoài $(P)$ có duy nhất một mặt phẳng song song với $(P)$.
- Hai mặt phẳng song song bị mặt phẳng thứ ba cắt theo hai giao tuyến song song.
- **Định lí Thalès trong không gian:** ba mặt phẳng song song chắn trên hai cát tuyến bất kì các đoạn tương ứng tỉ lệ.
# Hình
langtru
# Liên quan
KG06, KH10

@KG08 | Phép chiếu song song | 11 | CB | phep chieu song song, hinh bieu dien, ve hinh khong gian | Parallel projection
# Tính chất
Phép chiếu song song:
- biến đường thẳng thành đường thẳng, đoạn thẳng thành đoạn thẳng;
- biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau;
- **giữ nguyên tỉ số** độ dài hai đoạn thẳng cùng phương (nên trung điểm → trung điểm, trọng tâm → trọng tâm).
# Ghi nhớ
Khi vẽ hình không gian: nét khuất vẽ **nét đứt**; hình vuông, hình chữ nhật đáy thường vẽ thành hình bình hành; góc vuông không còn là góc vuông trên hình vẽ.
# Liên quan
KG01

@@ Quan hệ vuông góc
@KG09 | Góc giữa hai đường thẳng trong không gian | 11 | CB | goc giua hai duong thang khong gian, hai duong thang vuong goc, cheo nhau | Angle between skew lines
# Khái niệm
Góc giữa hai đường thẳng $a, b$ là góc giữa hai đường thẳng $a', b'$ **cùng đi qua một điểm** và lần lượt song song với $a, b$. Góc nằm trong $[0^\circ;90^\circ]$. Nếu góc bằng $90^\circ$ thì $a\perp b$ (có thể chéo nhau).
# Phương pháp
Dời một đường thẳng song song (thường qua đường trung bình) để hai đường cắt nhau, rồi tính góc trong một tam giác bằng định lí côsin.
# Ví dụ
? Hình lập phương $ABCD.A'B'C'D'$. Tính góc giữa $AB'$ và $BC'$.
$BC'\parallel AD'$ ⇒ góc cần tìm là $\widehat{B'AD'}$; tam giác $AB'D'$ đều (ba cạnh là đường chéo của mặt) ⇒ góc $60^\circ$.
# Liên quan
KG10, KG13

@KG10 | Đường thẳng vuông góc với mặt phẳng | 11 | CB | duong thang vuong goc mat phang, dieu kien vuong goc, hai duong cat nhau | Line perpendicular to plane
# Định lý
**Dấu hiệu:** nếu $d$ vuông góc với **hai đường thẳng cắt nhau** nằm trong $(P)$ thì $d\perp(P)$.
# Tính chất
- $d\perp(P)$ ⇒ $d$ vuông góc với **mọi** đường thẳng nằm trong $(P)$.
- Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song.
# Hình
dtvgmp
# Ví dụ
? Hình chóp $S.ABCD$ đáy hình vuông, $SA\perp(ABCD)$. Chứng minh $BC\perp(SAB)$.
$BC\perp AB$ (hình vuông) và $BC\perp SA$ (vì $SA\perp$ đáy). $AB, SA$ cắt nhau trong $(SAB)$ ⇒ $BC\perp(SAB)$.
# Lỗi sai
- Chỉ chứng minh $d$ vuông góc với **một** đường thẳng, hoặc hai đường thẳng **song song**, trong mặt phẳng.
# Liên quan
KG11, KG12

@KG11 | Định lí ba đường vuông góc | 11 | VD | dinh li ba duong vuong goc, hinh chieu, duong xien | Three perpendiculars theorem
# Định lý
Cho $a\subset(P)$, đường thẳng $b$ không vuông góc với $(P)$, $b'$ là hình chiếu vuông góc của $b$ lên $(P)$. Khi đó:
$$a\perp b\iff a\perp b'.$$
# Ví dụ
? Chóp $S.ABC$ có $SA\perp(ABC)$, tam giác $ABC$ vuông tại $B$. Chứng minh $SB\perp BC$.
Hình chiếu của $SB$ lên $(ABC)$ là $AB$, mà $BC\perp AB$ ⇒ $BC\perp SB$. Vậy tam giác $SBC$ vuông tại $B$.
# Liên quan
KG10, KG14

@KG12 | Hai mặt phẳng vuông góc | 11 | CB | hai mat phang vuong goc, dieu kien vuong goc hai mat phang | Perpendicular planes
# Định lý
**Dấu hiệu:** nếu $(P)$ chứa một đường thẳng vuông góc với $(Q)$ thì $(P)\perp(Q)$.
# Tính chất
- Nếu $(P)\perp(Q)$ thì đường thẳng nằm trong $(P)$ vuông góc với giao tuyến sẽ vuông góc với $(Q)$.
- Hai mặt phẳng cắt nhau cùng vuông góc với mặt phẳng thứ ba thì giao tuyến của chúng vuông góc với mặt phẳng đó.
# Ví dụ
? Chóp $S.ABCD$, $SA\perp(ABCD)$. Chứng minh $(SAB)\perp(ABCD)$.
$(SAB)$ chứa $SA\perp(ABCD)$ ⇒ $(SAB)\perp(ABCD)$.
# Liên quan
KG10, KG14

@KG13 | Góc giữa đường thẳng và mặt phẳng | 11 | VD | goc giua duong thang va mat phang, hinh chieu, goc canh ben va day | Angle between a line and a plane
# Khái niệm
Nếu $d$ không vuông góc với $(P)$: góc giữa $d$ và $(P)$ là góc giữa $d$ và **hình chiếu** $d'$ của nó lên $(P)$. Nếu $d\perp(P)$ thì góc bằng $90^\circ$.
# Phương pháp
Tìm giao điểm $A=d\cap(P)$, lấy $S\in d$, tìm hình chiếu $H$ của $S$ lên $(P)$: góc cần tìm là $\widehat{SAH}$, $\tan\widehat{SAH}=\dfrac{SH}{AH}$.
# Hình
gocdtmp
# Ví dụ
? Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp$ đáy, $SA=a\sqrt6$. Tính góc giữa $SC$ và đáy.
Hình chiếu của $SC$ là $AC=a\sqrt2$: $\tan\varphi=\dfrac{a\sqrt6}{a\sqrt2}=\sqrt3\Rightarrow\varphi=60^\circ$.
# Liên quan
KG11, OX10

@KG14 | Góc nhị diện, góc giữa hai mặt phẳng | 11 | VD | goc nhi dien, goc phang nhi dien, goc giua hai mat phang, mat ben va day | Dihedral angle
# Khái niệm
**Góc phẳng nhị diện** $[P,d,Q]$: lấy $O\in d$, kẻ $Ox\subset(P)$, $Oy\subset(Q)$ cùng vuông góc với $d$; góc $\widehat{xOy}$ là góc phẳng nhị diện. Góc giữa hai mặt phẳng nằm trong $[0^\circ;90^\circ]$.
# Phương pháp
Góc giữa mặt bên $(SBC)$ và đáy: kẻ $AH\perp BC$ (với $SA\perp$ đáy) thì $SH\perp BC$ (ba đường vuông góc) ⇒ góc cần tìm là $\widehat{SHA}$.
# Hình
nhidien
# Ví dụ
? Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp$ đáy, $SA=a$. Tính góc giữa $(SBC)$ và đáy.
$BC\perp AB$, $BC\perp SB$ ⇒ góc là $\widehat{SBA}$, $\tan=\dfrac{SA}{AB}=1$ ⇒ $45^\circ$.
# Liên quan
KG11, KG12

@KG19 | Hình lăng trụ đứng, lăng trụ đều, hình chóp đều | 11 | CB | lang tru dung, lang tru deu, hinh chop deu, chan duong cao, tam day, hinh hop chu nhat | Right prisms and regular pyramids
# Khái niệm
- **Hình lăng trụ đứng**: cạnh bên vuông góc với mặt đáy; các mặt bên là hình chữ nhật; chiều cao bằng cạnh bên.
- **Hình lăng trụ đều**: lăng trụ đứng có đáy là đa giác đều.
- **Hình hộp đứng**: lăng trụ đứng có đáy là hình bình hành; **hình hộp chữ nhật**: đáy là hình chữ nhật; **hình lập phương**: mọi mặt là hình vuông.
- **Hình chóp đều**: đáy là đa giác đều và chân đường cao trùng với **tâm của đáy**.
# Tính chất
- Hình chóp đều có các cạnh bên bằng nhau, các mặt bên là những tam giác cân bằng nhau.
- Các cạnh bên tạo với đáy các góc bằng nhau; các mặt bên tạo với đáy các góc bằng nhau.
- Tâm đáy của chóp tam giác đều là trọng tâm tam giác đáy; của chóp tứ giác đều là giao điểm hai đường chéo hình vuông.
# Công thức
Đường chéo hình hộp chữ nhật :: d=\sqrt{a^2+b^2+c^2}
Tâm đến đỉnh đáy, tam giác đều cạnh a :: OA=\frac{a\sqrt3}3
Tâm đến đỉnh đáy, hình vuông cạnh a :: OA=\frac{a\sqrt2}2
Chiều cao hình chóp đều :: h=SO=\sqrt{SA^2-OA^2}
# Hình
chop
langtru
# Ví dụ
? Hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $a$, cạnh bên $a\sqrt2$. Tính chiều cao.
$OA=\dfrac{a\sqrt2}2$; $h=\sqrt{2a^2-\dfrac{a^2}2}=\dfrac{a\sqrt6}2$.
? Hình chóp tam giác đều có cạnh đáy $a$, cạnh bên $2a$. Tính chiều cao.
$OA=\dfrac{a\sqrt3}3$; $h=\sqrt{4a^2-\dfrac{a^2}3}=\dfrac{a\sqrt{33}}3$.
? Hình hộp chữ nhật có kích thước $3$, $4$, $12$. Tính độ dài đường chéo.
$d=\sqrt{9+16+144}=13$.
# Lỗi sai
- Cho rằng hình chóp đều có cạnh bên bằng cạnh đáy (chỉ đúng với tứ diện đều).
- Lấy chân đường cao của chóp tam giác đều là trung điểm một cạnh thay vì trọng tâm đáy.
# Liên quan
KG02, KG07, KG17, KG18, KH08

@@ Khoảng cách và thể tích
@KG15 | Khoảng cách từ điểm đến mặt phẳng | 11 | VD | khoang cach tu diem den mat phang, duong cao, doi diem, ti so khoang cach | Point-to-plane distance
# Phương pháp
- **Trực tiếp:** dựng $AH\perp(P)$ — thường dựng $AK\perp$ giao tuyến rồi $AH\perp SK$.
- **Đổi điểm:** nếu $AB\parallel(P)$ thì $d(A,(P))=d(B,(P))$; nếu $AB$ cắt $(P)$ tại $I$ thì $\dfrac{d(A,(P))}{d(B,(P))}=\dfrac{IA}{IB}$.
- **Thể tích:** $d=\dfrac{3V}{S}$.
# Công thức
Tam diện vuông OA, OB, OC đôi một vuông góc :: \frac1{h^2}=\frac1{OA^2}+\frac1{OB^2}+\frac1{OC^2}
# Ví dụ
? Chóp $S.ABCD$ đáy hình vuông cạnh $a$, $SA\perp$ đáy, $SA=a$. Tính $d(A,(SBC))$.
Kẻ $AH\perp SB$ ⇒ $AH\perp(SBC)$ (vì $BC\perp(SAB)$). $\dfrac1{AH^2}=\dfrac1{a^2}+\dfrac1{a^2}\Rightarrow AH=\dfrac{a\sqrt2}2$.
# Liên quan
KG16, OX09

@KG16 | Khoảng cách giữa hai đường thẳng chéo nhau | 11 | NC | khoang cach hai duong thang cheo nhau, duong vuong goc chung | Distance between skew lines
# Khái niệm
Đường thẳng cắt và vuông góc với cả hai đường chéo nhau $a, b$ là **đường vuông góc chung**; độ dài đoạn vuông góc chung là khoảng cách giữa $a$ và $b$.
# Phương pháp
- Tìm mặt phẳng $(P)\supset b$, $(P)\parallel a$: $d(a,b)=d(a,(P))=d(M,(P))$ với $M\in a$.
- Hai mặt phẳng song song lần lượt chứa $a, b$: khoảng cách giữa hai mặt phẳng.
# Hình
kccheo
# Ví dụ
? Hình lập phương cạnh $a$. Tính khoảng cách giữa $AA'$ và $BD$.
$AA'\perp(ABCD)$; trong đáy kẻ $AO\perp BD$ ($O$ là tâm) thì $AO$ vuông góc với cả $AA'$ và $BD$: $d=AO=\dfrac{a\sqrt2}2$.
# Liên quan
KG15, OX09

@KG17 | Thể tích khối chóp | 11 | CB | the tich khoi chop, 1/3 Bh, ti so the tich, Simpson | Volume of a pyramid
# Công thức
Khối chóp :: V=\frac13B\cdot h
Tỉ số thể tích (A', B', C' thuộc SA, SB, SC) :: \frac{V_{S.A'B'C'}}{V_{S.ABC}}=\frac{SA'}{SA}\cdot\frac{SB'}{SB}\cdot\frac{SC'}{SC}
# Ví dụ
? Chóp $S.ABC$ có $SA\perp(ABC)$, $SA=3$, tam giác $ABC$ vuông tại $B$ với $AB=4,\ BC=5$. Tính thể tích.
$B=\dfrac12\cdot4\cdot5=10$, $V=\dfrac13\cdot10\cdot3=10$.
? $M, N$ là trung điểm $SB, SC$ của chóp $S.ABC$. Tính tỉ số $\dfrac{V_{S.AMN}}{V_{S.ABC}}$.
$1\cdot\dfrac12\cdot\dfrac12=\dfrac14$.
# Lỗi sai
- Công thức tỉ số chỉ dùng cho **chóp tam giác**; chóp tứ giác phải chia thành hai chóp tam giác.
# Hình
choptg
# Công cụ
khoi
# Liên quan
KH04, KG18, BT18

@KG18 | Thể tích khối lăng trụ, khối hộp | 11 | CB | the tich khoi lang tru, Bh, lang tru xien, khoi hop | Volume of a prism
# Công thức
Khối lăng trụ :: V=B\cdot h
Khối hộp chữ nhật :: V=abc
> Lăng trụ xiên: $h$ là khoảng cách giữa hai đáy, **không phải** cạnh bên.
# Ví dụ
? Lăng trụ $ABC.A'B'C'$ có đáy là tam giác đều cạnh $a$, cạnh bên $2a$ tạo với đáy góc $60^\circ$. Tính thể tích.
$h=2a\sin60^\circ=a\sqrt3$; $V=\dfrac{a^2\sqrt3}4\cdot a\sqrt3=\dfrac{3a^3}4$.
# Hình
langtru
# Công cụ
khoi
# Liên quan
KH03, KG17, BT18

@KG20 | Hình chóp cụt đều và thể tích | 11 | CB | chop cut deu, the tich chop cut, hai day dong dang, mat ben hinh thang can | Regular frustum
# Khái niệm
Cắt hình chóp đều bởi một mặt phẳng song song với đáy, phần nằm giữa mặt cắt và đáy là **hình chóp cụt đều**. Hai đáy là hai đa giác đều đồng dạng nằm trên hai mặt phẳng song song; các mặt bên là những **hình thang cân** bằng nhau.
# Công thức
Thể tích (S, S' là diện tích hai đáy, h là chiều cao) :: V=\frac h3\left(S+S'+\sqrt{SS'}\right)
# Ví dụ
? Hình chóp cụt tứ giác đều có cạnh đáy lớn $4$, cạnh đáy nhỏ $2$, chiều cao $3$. Tính thể tích.
$S=16$, $S'=4$, $\sqrt{SS'}=8$. $V=\dfrac33(16+4+8)=28$.
? Một chậu cây hình chóp cụt tứ giác đều, miệng chậu là hình vuông cạnh $60$ cm, đáy chậu cạnh $40$ cm, cao $30$ cm. Chậu chứa được bao nhiêu lít đất?
$S=3600$, $S'=1600$, $\sqrt{SS'}=2400$; $V=\dfrac{30}3\cdot7600=76\,000\ \text{cm}^3=76$ lít.
# Lỗi sai
- Tính $V=\dfrac{S+S'}2\cdot h$ (công thức trung bình hai đáy — sai).
- Quên hệ số $\dfrac h3$, dùng $h$ như lăng trụ.
# Liên quan
KG17, KG19, KH07
`);
