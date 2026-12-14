/* Chuyên đề ĐƯỜNG TRÒN — DT01–DT20 */
BK.nap('dt', String.raw`
@@ Đường tròn, dây và vị trí tương đối
@DT01 | Đường tròn, hình tròn | 9 | CB | duong tron, hinh tron, tam, ban kinh, duong kinh, chu vi duong tron, dien tich hinh tron | Circle, disc
# Khái niệm
**Đường tròn** tâm $O$ bán kính $R$, kí hiệu $(O;R)$, là tập hợp các điểm cách $O$ một khoảng bằng $R$. **Hình tròn** gồm đường tròn và các điểm nằm bên trong.
Vị trí của điểm $M$: $OM<R$ — nằm trong; $OM=R$ — nằm trên; $OM>R$ — nằm ngoài đường tròn.
# Công thức
Chu vi :: C=2\pi R=\pi d
Diện tích hình tròn :: S=\pi R^2
# Tính chất
- Đường tròn có **tâm đối xứng** là tâm $O$ và **vô số trục đối xứng** (mọi đường kính).
- Qua ba điểm không thẳng hàng xác định **một và chỉ một** đường tròn.
# Hình
duongtron
# Ví dụ
? Bánh xe đạp đường kính 65 cm lăn được 1000 vòng. Xe đi được bao xa?
Mỗi vòng $\pi\cdot0{,}65\approx2{,}042$ m ⇒ khoảng $2042$ m.
# Liên quan
DT02, DT16, HH38

@DT02 | Dây cung và đường kính | 9 | CB | day cung, duong kinh, duong kinh la day lon nhat, duong kinh vuong goc voi day | Chords and diameters
# Định lý
- Trong các dây của đường tròn, **đường kính là dây lớn nhất**.
- Đường kính **vuông góc** với một dây thì đi qua **trung điểm** của dây ấy.
- Đường kính đi qua trung điểm của một dây **không qua tâm** thì vuông góc với dây ấy.
# Hình
daycung
# Ví dụ
? Đường tròn $(O;5\text{ cm})$, dây $AB=8$ cm. Tính khoảng cách từ $O$ đến $AB$.
Kẻ $OH\perp AB$ thì $H$ là trung điểm, $HB=4$. $OH=\sqrt{25-16}=3$ cm.
# Liên quan
DT03, DT01

@DT03 | Liên hệ giữa dây và khoảng cách từ tâm đến dây | 9 | VD | day va khoang cach den tam, day lon hon gan tam hon | Chord–distance relation
# Định lý
Trong một đường tròn:
- Hai dây **bằng nhau** thì **cách đều tâm**; hai dây cách đều tâm thì bằng nhau.
- Dây nào **lớn hơn** thì dây đó **gần tâm hơn**; dây nào gần tâm hơn thì lớn hơn.
# Công thức
Độ dài dây cách tâm d :: AB=2\sqrt{R^2-d^2}
# Hình
daycung
# Liên quan
DT02, DT08

@DT04 | Vị trí tương đối của đường thẳng và đường tròn | 9 | CB | vi tri tuong doi duong thang va duong tron, cat nhau, tiep xuc, khong giao nhau, d va R | Line and circle positions
# Bảng
| Vị trí | Số điểm chung | Hệ thức |
| Cắt nhau | 2 | $d<R$ |
| Tiếp xúc | 1 | $d=R$ |
| Không giao nhau | 0 | $d>R$ |
> $d$ là khoảng cách từ tâm $O$ đến đường thẳng.
# Hình
vtdtdt
# Ví dụ
? Đường tròn $(O;6)$, đường thẳng $a$ cách $O$ là 4. Xác định vị trí và tính độ dài dây chung.
$d=4<6$: cắt nhau. Dây $=2\sqrt{36-16}=4\sqrt5$.
# Liên quan
DT06, VT21

@DT05 | Vị trí tương đối của hai đường tròn | 9 | CB | hai duong tron cat nhau, tiep xuc ngoai, tiep xuc trong, ngoai nhau, dung nhau, doan noi tam | Relative position of two circles
# Bảng
| Vị trí | Số điểm chung | Hệ thức ($R\ge r$, $d=OO'$) |
| Cắt nhau | 2 | $R-r<d<R+r$ |
| Tiếp xúc ngoài | 1 | $d=R+r$ |
| Tiếp xúc trong | 1 | $d=R-r>0$ |
| Ở ngoài nhau | 0 | $d>R+r$ |
| Đựng nhau | 0 | $d<R-r$ |
# Tính chất
- Hai đường tròn cắt nhau: đường nối tâm là **đường trung trực** của dây chung.
- Hai đường tròn tiếp xúc: tiếp điểm **nằm trên đường nối tâm**.
# Hình
vt2dt
# Liên quan
DT04

@@ Tiếp tuyến
@DT06 | Tiếp tuyến của đường tròn – Dấu hiệu nhận biết | 9 | CB | tiep tuyen, tiep diem, vuong goc ban kinh, dau hieu tiep tuyen | Tangent to a circle
# Khái niệm
Đường thẳng có **đúng một điểm chung** với đường tròn gọi là **tiếp tuyến**; điểm chung là **tiếp điểm**.
# Định lý
- Tiếp tuyến **vuông góc với bán kính** tại tiếp điểm.
- **Dấu hiệu:** đường thẳng đi qua một điểm của đường tròn và vuông góc với bán kính tại điểm đó là tiếp tuyến.
# Hình
tieptuyen
# Ví dụ
? Cho $(O;3)$, điểm $A$ cách $O$ là 5. Tính độ dài tiếp tuyến $AB$ ($B$ là tiếp điểm).
$OB\perp AB$: $AB=\sqrt{25-9}=4$.
# Liên quan
DT07, CM22, DT04

@DT07 | Tính chất hai tiếp tuyến cắt nhau | 9 | CB | hai tiep tuyen cat nhau, MA=MB, phan giac, tia noi tam | Two tangents from a point
# Định lý
Nếu hai tiếp tuyến của một đường tròn cắt nhau tại $M$ (tiếp điểm $A, B$) thì:
- $MA=MB$;
- $MO$ là **tia phân giác** của $\widehat{AMB}$;
- $OM$ là **tia phân giác** của $\widehat{AOB}$; $OM$ là đường trung trực của $AB$.
# Hình
haitieptuyen
# Ví dụ
? Từ $M$ ngoài $(O;R)$ kẻ hai tiếp tuyến $MA, MB$, $\widehat{AMB}=60^\circ$. Tính $OM$ theo $R$.
$\widehat{AMO}=30^\circ$ ⇒ $OM=\dfrac{R}{\sin30^\circ}=2R$.
# Liên quan
DT06, DT15

@@ Góc với đường tròn
@DT08 | Góc ở tâm – Số đo cung | 9 | CB | goc o tam, so do cung, cung nho, cung lon, cung bang nhau | Central angle, arc measure
# Khái niệm
**Góc ở tâm** là góc có đỉnh trùng tâm đường tròn. Số đo **cung nhỏ** bằng số đo góc ở tâm chắn cung đó; cung lớn có số đo $360^\circ$ trừ cung nhỏ.
# Công thức
Số đo cung :: \text{sđ}\,\overset{\frown}{AB}=\widehat{AOB}
Cộng cung :: \text{sđ}\,\overset{\frown}{AB}=\text{sđ}\,\overset{\frown}{AC}+\text{sđ}\,\overset{\frown}{CB}\ (C\in\overset{\frown}{AB})
# Tính chất
Trong một đường tròn: hai cung bằng nhau căng hai dây bằng nhau và ngược lại; cung lớn hơn căng dây lớn hơn.
# Hình
goctam
# Liên quan
DT09, DT17

@DT09 | Góc nội tiếp | 9 | CB | goc noi tiep, bang nua goc o tam, chan nua duong tron goc vuong, cung chan | Inscribed angle
# Khái niệm
**Góc nội tiếp** là góc có đỉnh nằm trên đường tròn và hai cạnh chứa hai dây cung.
# Định lý
- Số đo góc nội tiếp bằng **nửa số đo cung bị chắn**.
- Góc nội tiếp bằng **nửa góc ở tâm** cùng chắn một cung.
- Các góc nội tiếp cùng chắn một cung (hoặc chắn các cung bằng nhau) thì **bằng nhau**.
- **Góc nội tiếp chắn nửa đường tròn là góc vuông.**
# Công thức
Góc nội tiếp :: \widehat{AMB}=\frac12\,\text{sđ}\,\overset{\frown}{AB}=\frac12\widehat{AOB}
# Hình
gocnoitiep
# Ví dụ
? $AB$ là đường kính của $(O)$, $M$ thuộc đường tròn. Tính $\widehat{AMB}$.
$\widehat{AMB}$ chắn nửa đường tròn nên bằng $90^\circ$.
? Cho $\widehat{AOB}=110^\circ$. Tính góc nội tiếp $\widehat{ACB}$ chắn cung nhỏ $AB$.
$\widehat{ACB}=55^\circ$.
# Lỗi sai
- Nhầm góc nội tiếp chắn cung nhỏ với chắn cung lớn (hai góc này bù nhau).
# Liên quan
DT08, DT13, CM20

@DT10 | Góc tạo bởi tiếp tuyến và dây cung | 9 | VD | goc tao boi tia tiep tuyen va day cung, bang goc noi tiep | Tangent–chord angle
# Định lý
Số đo góc tạo bởi tia tiếp tuyến và dây cung bằng **nửa số đo cung bị chắn**, do đó bằng góc nội tiếp cùng chắn cung đó.
> Nội dung không còn là bài riêng trong SGK 2018 nhưng vẫn dùng nhiều trong bài tập chứng minh.
# Hình
goctiepday
# Ví dụ
? $Ax$ là tiếp tuyến tại $A$ của $(O)$, dây $AB$ có $\text{sđ}\,\overset{\frown}{AB}=100^\circ$. Tính $\widehat{xAB}$.
$\widehat{xAB}=50^\circ$.
# Liên quan
DT09, DT06

@DT11 | Góc có đỉnh bên trong đường tròn | 9 | NC | goc co dinh ben trong duong tron, nua tong hai cung | Angle inside a circle
# Định lý
Số đo góc có đỉnh bên trong đường tròn bằng **nửa tổng** số đo hai cung bị chắn giữa hai cạnh và các tia đối của chúng.
# Công thức
Đỉnh E bên trong :: \widehat{AEB}=\frac{\text{sđ}\,\overset{\frown}{AB}+\text{sđ}\,\overset{\frown}{CD}}2
# Hình
gocdinhtrong
# Liên quan
DT12, DT09

@DT12 | Góc có đỉnh bên ngoài đường tròn | 9 | NC | goc co dinh ben ngoai duong tron, nua hieu hai cung | Angle outside a circle
# Định lý
Số đo góc có đỉnh bên ngoài đường tròn bằng **nửa hiệu** số đo hai cung bị chắn.
# Công thức
Đỉnh E bên ngoài :: \widehat{AEB}=\frac{\text{sđ}\,\overset{\frown}{AB}-\text{sđ}\,\overset{\frown}{CD}}2
# Hình
gocdinhngoai
# Liên quan
DT11

@@ Đường tròn và đa giác
@DT13 | Tứ giác nội tiếp | 9 | CB | tu giac noi tiep, tong hai goc doi 180, noi tiep duong tron | Cyclic quadrilateral
# Khái niệm
Tứ giác có **bốn đỉnh cùng nằm trên một đường tròn** gọi là tứ giác nội tiếp đường tròn.
# Định lý
Trong tứ giác nội tiếp, **tổng hai góc đối bằng $180^\circ$**.
# Hình
tugiacnt
# Ví dụ
? Tứ giác $ABCD$ nội tiếp có $\hat A=75^\circ$, $\hat B=110^\circ$. Tính $\hat C,\ \hat D$.
$\hat C=105^\circ$, $\hat D=70^\circ$.
# Liên quan
DT14, CM20, NC06

@DT14 | Dấu hiệu nhận biết tứ giác nội tiếp | 9 | CB | dau hieu tu giac noi tiep, hai dinh cung nhin mot canh, goc ngoai bang goc trong doi | Tests for cyclic quadrilaterals
# Dấu hiệu
Tứ giác $ABCD$ nội tiếp được đường tròn nếu có một trong các điều kiện:
1. **Tổng hai góc đối** bằng $180^\circ$.
2. **Góc ngoài tại một đỉnh bằng góc trong của đỉnh đối diện.**
3. **Hai đỉnh kề nhau cùng nhìn cạnh chứa hai đỉnh còn lại dưới các góc bằng nhau** ($\widehat{ADB}=\widehat{ACB}$).
4. Có bốn đỉnh cách đều một điểm.
**Đặc biệt:** hai đỉnh cùng nhìn một đoạn dưới **góc vuông** ⇒ bốn điểm thuộc đường tròn đường kính đoạn đó.
# Hình
tugiacnt
# Ví dụ
? $\triangle ABC$ nhọn có hai đường cao $BE, CF$. Chứng minh $BCEF$ nội tiếp.
$\widehat{BEC}=\widehat{BFC}=90^\circ$: $E, F$ cùng nhìn $BC$ dưới góc vuông ⇒ $B, C, E, F$ thuộc đường tròn đường kính $BC$.
# Lỗi sai
- Hình bình hành, hình thoi (không phải hình chữ nhật) **không** nội tiếp được.
# Liên quan
DT13, CM20, CM21

@DT15 | Đường tròn nội tiếp tam giác | 9 | CB | duong tron noi tiep, tam noi tiep, giao ba phan giac, r=S/p | Incircle
# Khái niệm
Đường tròn **tiếp xúc với ba cạnh** của tam giác. Tâm $I$ là **giao điểm ba đường phân giác** trong.
# Công thức
Bán kính :: r=\frac Sp
Tam giác đều cạnh a :: r=\frac{a\sqrt3}6
Tam giác vuông :: r=\frac{b+c-a}2\ (a\ \text{là cạnh huyền})
Đoạn tiếp tuyến từ đỉnh A :: AE=AF=p-a
# Hình
noitiep
# Liên quan
HH22, DT07, DT16

@DT16 | Đường tròn ngoại tiếp tam giác | 9 | CB | duong tron ngoai tiep, tam ngoai tiep, giao ba trung truc, R=abc/4S | Circumcircle
# Khái niệm
Đường tròn **đi qua ba đỉnh** của tam giác. Tâm $O$ là **giao điểm ba đường trung trực**.
# Công thức
Bán kính :: R=\frac{abc}{4S}=\frac{a}{2\sin A}
Tam giác vuông :: R=\frac{\text{cạnh huyền}}2
Tam giác đều cạnh a :: R=\frac{a\sqrt3}3
# Hình
ngoaitiep
# Liên quan
HH25, LG15, DT15

@@ Độ dài cung – Diện tích
@DT17 | Độ dài cung tròn | 9 | CB | do dai cung tron, l = pi R n/180, cung n do | Arc length
# Công thức
Cung n° :: l=\frac{\pi Rn}{180}
Theo radian (lớp 11) :: l=R\alpha
# Hình
cungtron
# Ví dụ
? Tính độ dài cung $60^\circ$ của đường tròn bán kính 6 cm.
$l=\dfrac{\pi\cdot6\cdot60}{180}=2\pi\approx6{,}28$ cm.
# Liên quan
DT18, LG01

@DT18 | Diện tích hình quạt tròn, hình vành khuyên | 9 | CB | dien tich hinh quat, quat tron, vanh khuyen, S = pi R^2 n/360, lR/2 | Sector area, annulus
# Công thức
Hình quạt n° :: S_q=\frac{\pi R^2n}{360}=\frac{lR}2
Hình vành khuyên :: S=\pi\left(R^2-r^2\right)
# Hình
quattron
vanhkhuyen
# Ví dụ
? Tính diện tích quạt tròn bán kính 4 cm, góc $90^\circ$.
$S=\dfrac{\pi\cdot16\cdot90}{360}=4\pi\approx12{,}57$ cm².
? Vành khuyên giới hạn bởi hai đường tròn đồng tâm bán kính 5 cm và 3 cm.
$S=\pi(25-9)=16\pi$ cm².
# Liên quan
DT17, DT19

@DT19 | Diện tích hình viên phân | 9 | VD | vien phan, quat tru tam giac | Circular segment
# Khái niệm
**Hình viên phân** là phần hình tròn giới hạn bởi một cung và dây căng cung đó.
# Công thức
Viên phân :: S_{vp}=S_{quạt}-S_{\triangle OAB}=\frac{\pi R^2n}{360}-\frac12R^2\sin n^\circ
# Hình
vienphan
# Ví dụ
? Tính diện tích viên phân ứng với cung $60^\circ$ của đường tròn bán kính 6 cm.
$S_q=6\pi$; $\triangle OAB$ đều cạnh 6 có diện tích $9\sqrt3$. $S_{vp}=6\pi-9\sqrt3\approx3{,}26$ cm².
# Liên quan
DT18

@DT20 | Phương tích của một điểm đối với đường tròn | 9-10 | NC | phuong tich, MA.MB=MC.MD, MT^2, truc dang phuong | Power of a point
# Định lý
Từ điểm $M$ kẻ hai cát tuyến $MAB$ và $MCD$ tới $(O;R)$:
$$MA\cdot MB=MC\cdot MD=\left|MO^2-R^2\right|$$
Nếu $MT$ là tiếp tuyến thì $MT^2=MA\cdot MB$.
# Công thức
Phương tích :: P_{M/(O)}=MO^2-R^2
# Hình
phuongtich
# Ví dụ
? Từ $M$ ngoài đường tròn kẻ tiếp tuyến $MT=6$ và cát tuyến $MAB$ với $MA=4$. Tính $AB$.
$MB=\dfrac{36}4=9\Rightarrow AB=5$.
# Bản chất
$\triangle MAC\backsim\triangle MDB$ (g.g, vì $\widehat{MAC}=\widehat{MDB}$ do tứ giác nội tiếp) ⇒ $\dfrac{MA}{MD}=\dfrac{MC}{MB}$.
# Liên quan
CM24, DT13
`);
