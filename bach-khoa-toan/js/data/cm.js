/* Chuyên đề PHƯƠNG PHÁP CHỨNG MINH HÌNH HỌC — CM01–CM30 */
BK.nap('cm', String.raw`
@@ Chứng minh quan hệ bằng nhau
@CM01 | Chứng minh hai đoạn thẳng bằng nhau | 7-9 | CB | chung minh hai doan thang bang nhau, doan bang nhau, canh tuong ung | Proving segments equal
# Phương pháp
1. **Hai cạnh tương ứng của hai tam giác bằng nhau** (lớp 7) — cách dùng nhiều nhất.
2. Hai cạnh bên của **tam giác cân**; ba cạnh của tam giác đều (lớp 7).
3. Điểm thuộc **đường trung trực** thì cách đều hai đầu mút; điểm thuộc **tia phân giác** thì cách đều hai cạnh (lớp 7).
4. **Trung điểm**, trọng tâm ($AG=2GM$), đường trung bình ($MN=\frac12BC$) (lớp 7–8).
5. Tính chất **tứ giác đặc biệt**: cạnh đối hình bình hành, đường chéo hình chữ nhật, hình thang cân (lớp 8).
6. Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền (lớp 7–8).
7. **Cùng bằng đoạn thứ ba**, hoặc tính độ dài cụ thể (Pythagore, tỉ số).
8. Đường tròn: hai bán kính; hai tiếp tuyến cắt nhau; hai dây cách đều tâm; hai cung bằng nhau căng hai dây bằng nhau (lớp 9).
# Ví dụ
? Cho $\triangle ABC$ cân tại $A$, $M$ là trung điểm $BC$. Trên tia đối của $MA$ lấy $D$ sao cho $MD=MA$. Chứng minh $AB=CD$.
$\triangle MAB$ và $\triangle MDC$: $MA=MD$, $\widehat{AMB}=\widehat{DMC}$ (đối đỉnh), $MB=MC$ ⇒ bằng nhau (c.g.c) ⇒ $AB=DC$.
# Ghi nhớ
Muốn chứng minh $AB=CD$ bằng tam giác bằng nhau: tìm **hai tam giác chứa hai đoạn đó**, rồi tìm thêm hai yếu tố bằng nhau.
# Liên quan
HH15, CM10, HH08

@CM02 | Chứng minh hai góc bằng nhau | 7-9 | CB | chung minh hai goc bang nhau, goc tuong ung, cung phu, cung bu, goc noi tiep | Proving angles equal
# Phương pháp
1. Hai góc tương ứng của **hai tam giác bằng nhau** hoặc **đồng dạng** (lớp 7–8).
2. Hai góc **đối đỉnh**; **so le trong, đồng vị** của hai đường thẳng song song (lớp 7).
3. Hai góc ở đáy tam giác cân; góc của tam giác đều (lớp 7).
4. **Cùng phụ** (hoặc cùng bù) với một góc thứ ba (lớp 7).
5. Tia phân giác chia góc thành hai góc bằng nhau.
6. Góc đối của hình bình hành; góc kề đáy hình thang cân (lớp 8).
7. **Góc nội tiếp cùng chắn một cung**; góc tạo bởi tiếp tuyến và dây với góc nội tiếp cùng chắn cung (lớp 9).
8. Tứ giác nội tiếp: góc ngoài bằng góc trong đối diện (lớp 9).
# Ví dụ
? $\triangle ABC$ vuông tại $A$, đường cao $AH$. Chứng minh $\widehat{BAH}=\widehat{ACB}$.
$\widehat{BAH}$ và $\widehat{ACB}$ cùng phụ với $\widehat{ABC}$ (trong $\triangle ABH$ và $\triangle ABC$) ⇒ bằng nhau.
# Liên quan
HH05, HH17, DT09

@CM10 | Chứng minh hai tam giác bằng nhau | 7 | CB | chung minh hai tam giac bang nhau, c.c.c, c.g.c, g.c.g, canh huyen goc nhon | Proving triangles congruent
# Phương pháp
1. Xác định **hai tam giác** cần xét, viết đúng thứ tự đỉnh tương ứng.
2. Liệt kê ba cặp yếu tố bằng nhau, mỗi cặp có **lí do** (giả thiết, cạnh chung, góc đối đỉnh, …).
3. Kết luận theo trường hợp **c.c.c, c.g.c, g.c.g** (tam giác vuông: thêm cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông).
# Ghi nhớ
Yếu tố "miễn phí" hay gặp: **cạnh chung**, **góc chung**, **góc đối đỉnh**, cạnh bằng nhau do trung điểm, góc bằng nhau do phân giác hoặc song song.
# Ví dụ
? Cho đoạn $AB$, trung điểm $O$. Qua $A$ và $B$ kẻ hai đường thẳng song song, cắt một đường thẳng qua $O$ tại $C$ và $D$. Chứng minh $OC=OD$.
$\triangle OAC$ và $\triangle OBD$: $OA=OB$; $\widehat{AOC}=\widehat{BOD}$ (đối đỉnh); $\widehat{OAC}=\widehat{OBD}$ (so le trong) ⇒ bằng nhau (g.c.g) ⇒ $OC=OD$.
# Liên quan
HH15, HH16, CM01

@CM11 | Chứng minh hai tam giác đồng dạng | 8 | CB | chung minh dong dang, g.g, c.g.c, c.c.c, goc chung | Proving triangles similar
# Phương pháp
1. **Góc – góc** (dùng nhiều nhất): tìm hai cặp góc bằng nhau — thường là **góc chung** và một cặp góc vuông, góc so le, góc nội tiếp.
2. **Cạnh – góc – cạnh**: hai cạnh tỉ lệ và góc xen giữa bằng nhau (hay gặp khi đã có tích $AB\cdot AC=AD\cdot AE$).
3. **Cạnh – cạnh – cạnh**: ba cạnh tỉ lệ (khi biết độ dài).
4. Đường thẳng song song với một cạnh tạo ra tam giác đồng dạng (hệ quả Thalès).
# Ví dụ
? $\triangle ABC$ có hai đường cao $BE, CF$. Chứng minh $\triangle AEF\backsim\triangle ABC$.
$\triangle ABE\backsim\triangle ACF$ (g.g: góc $A$ chung, góc vuông) ⇒ $\dfrac{AE}{AF}=\dfrac{AB}{AC}$ ⇒ $\dfrac{AE}{AB}=\dfrac{AF}{AC}$.
Kết hợp góc $A$ chung ⇒ $\triangle AEF\backsim\triangle ABC$ (c.g.c).
# Liên quan
HH17, CM24, CM25

@CM07 | Chứng minh một điểm là trung điểm | 7-9 | CB | chung minh trung diem, MA=MB, giao hai duong cheo, duong trung binh | Proving a midpoint
# Phương pháp
1. Chứng minh $M$ nằm giữa $A, B$ và $MA=MB$ (thường qua tam giác bằng nhau) (lớp 7).
2. $M$ là chân đường cao (hoặc phân giác, trung tuyến) của **tam giác cân** ứng với cạnh đáy (lớp 7).
3. $M$ là giao điểm hai đường chéo của **hình bình hành** (lớp 8).
4. Đường thẳng qua trung điểm một cạnh, song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba (lớp 8).
5. Đường kính vuông góc với dây thì đi qua trung điểm dây (lớp 9).
# Ví dụ
? Hình bình hành $ABCD$, $O$ là giao điểm hai đường chéo. Đường thẳng qua $O$ cắt $AB, CD$ tại $M, N$. Chứng minh $O$ là trung điểm $MN$.
$\triangle OAM=\triangle OCN$ (g.c.g: $OA=OC$, góc đối đỉnh, góc so le trong) ⇒ $OM=ON$.
# Liên quan
HH02, HH21, HH33

@CM12 | Chứng minh tam giác cân | 7 | CB | chung minh tam giac can, hai canh bang nhau, hai goc bang nhau | Proving a triangle isosceles
# Phương pháp
1. Có **hai cạnh bằng nhau**.
2. Có **hai góc bằng nhau**.
3. Có một đường **vừa là đường cao vừa là trung tuyến** (hoặc vừa là phân giác vừa là đường cao, …).
# Ví dụ
? Cho $\widehat{xOy}$, tia phân giác $Oz$. Qua $A\in Oz$ kẻ đường thẳng song song với $Ox$, cắt $Oy$ tại $B$. Chứng minh $\triangle OAB$ cân.
$\widehat{BAO}=\widehat{AOx}$ (so le trong) $=\widehat{AOB}$ (phân giác) ⇒ $\triangle OAB$ cân tại $B$.
# Liên quan
TG02, CM13

@CM13 | Chứng minh tam giác đều | 7 | CB | chung minh tam giac deu, ba canh bang nhau, can co goc 60 | Proving a triangle equilateral
# Phương pháp
1. Ba cạnh bằng nhau, hoặc ba góc bằng nhau.
2. **Tam giác cân có một góc bằng $60^\circ$**.
3. Tam giác có hai góc bằng $60^\circ$.
# Ví dụ
? Tam giác $ABC$ vuông tại $A$ có $\hat B=60^\circ$, $M$ là trung điểm $BC$. Chứng minh $\triangle ABM$ đều.
$AM=\dfrac{BC}2=BM$ (trung tuyến ứng cạnh huyền) ⇒ $\triangle ABM$ cân tại $M$ có $\hat B=60^\circ$ ⇒ đều.
# Liên quan
TG03, CM12

@CM14 | Chứng minh tam giác vuông | 7-9 | CB | chung minh tam giac vuong, pytago dao, trung tuyen bang nua canh, goc noi tiep chan nua duong tron | Proving a right triangle
# Phương pháp
1. Có một góc bằng $90^\circ$; hai góc nhọn **phụ nhau** (lớp 7).
2. **Pythagore đảo**: $a^2=b^2+c^2$ (lớp 8).
3. Có **trung tuyến bằng nửa cạnh** tương ứng (lớp 8).
4. Góc nội tiếp **chắn nửa đường tròn** (lớp 9).
5. Tọa độ: tích vô hướng $\overrightarrow{AB}\cdot\overrightarrow{AC}=0$ (lớp 10).
# Ví dụ
? Tam giác có cạnh 9, 12, 15. Chứng minh tam giác vuông.
$15^2=225=81+144=9^2+12^2$ ⇒ vuông (Pythagore đảo).
# Liên quan
TG04, HH18, DT09

@@ Chứng minh quan hệ song song – vuông góc – thẳng hàng
@CM03 | Chứng minh hai đường thẳng song song | 7-9 | CB | chung minh song song, so le trong, dong vi, cung vuong goc, duong trung binh, Thales dao | Proving lines parallel
# Phương pháp
1. Có cặp góc **so le trong bằng nhau**, hoặc **đồng vị bằng nhau**, hoặc **trong cùng phía bù nhau** (lớp 7).
2. **Cùng vuông góc** với một đường thẳng; **cùng song song** với đường thẳng thứ ba (lớp 7).
3. **Đường trung bình** của tam giác, hình thang (lớp 8).
4. **Định lý Thalès đảo**: $\dfrac{AM}{MB}=\dfrac{AN}{NC}$ (lớp 8).
5. Hai cạnh đối của hình bình hành (lớp 8).
6. Vectơ: $\overrightarrow{AB}=k\overrightarrow{CD}$ và $A\notin CD$ (lớp 10).
# Ví dụ
? $\triangle ABC$, $M, N$ lần lượt trên $AB, AC$ với $AM=2,\ MB=3,\ AN=4,\ NC=6$. Chứng minh $MN\parallel BC$.
$\dfrac{AM}{MB}=\dfrac23=\dfrac{AN}{NC}$ ⇒ $MN\parallel BC$ (Thalès đảo).
# Liên quan
HH05, HH06, HH19, HH21

@CM04 | Chứng minh hai đường thẳng vuông góc | 7-10 | CB | chung minh vuong goc, duong cao, trung truc, phan giac hai goc ke bu, tiep tuyen, tich vo huong | Proving lines perpendicular
# Phương pháp
1. Tạo với nhau góc $90^\circ$; là **hai tia phân giác của hai góc kề bù** (lớp 7).
2. Là đường cao trong tam giác; **đường thứ ba qua trực tâm** (lớp 7).
3. Đường trung trực; đường trung tuyến của tam giác cân ứng với đáy (lớp 7).
4. Song song với một đường vuông góc với đường kia (lớp 7).
5. **Pythagore đảo** trong một tam giác chứa hai đường (lớp 8).
6. Hai đường chéo hình thoi, hình vuông (lớp 8).
7. **Tiếp tuyến ⊥ bán kính**; đường nối tâm ⊥ dây chung; góc nội tiếp chắn nửa đường tròn (lớp 9).
8. **Tích vô hướng bằng 0** (lớp 10); hệ số góc $a\cdot a'=-1$.
# Ví dụ
? $\triangle ABC$ có hai đường cao $BE, CF$ cắt nhau tại $H$. Chứng minh $AH\perp BC$.
$H$ là trực tâm (giao hai đường cao) nên đường thứ ba $AH$ cũng là đường cao ⇒ $AH\perp BC$.
# Liên quan
HH07, HH24, VT14

@CM05 | Chứng minh ba điểm thẳng hàng | 7-10 | VD | chung minh thang hang, goc bet, tien de oclit, vecto cung phuong, Menelaus | Proving collinearity
# Phương pháp
1. **Góc bẹt**: $\widehat{ABC}=180^\circ$ (tổng hai góc kề bằng $180^\circ$) (lớp 7).
2. **Tiên đề Euclid**: $AB$ và $AC$ cùng song song với một đường thẳng (lớp 7).
3. $AB$ và $AC$ cùng vuông góc với một đường thẳng (lớp 7).
4. Ba điểm cùng thuộc **một đường đặc biệt** (trung trực, phân giác, đường trung bình…).
5. $B$ là trung điểm, trọng tâm…; đường thẳng Euler (nâng cao).
6. **Vectơ cùng phương**: $\overrightarrow{AB}=k\overrightarrow{AC}$ (lớp 10).
7. **Định lý Menelaus** (nâng cao).
# Ví dụ
? $A(1;2),\ B(3;6),\ C(-1;-2)$ có thẳng hàng không?
$\overrightarrow{AB}=(2;4)$, $\overrightarrow{AC}=(-2;-4)=-\overrightarrow{AB}$ ⇒ thẳng hàng.
# Liên quan
VT13, NC03, NC01

@CM06 | Chứng minh ba đường thẳng đồng quy | 7-10 | VD | chung minh dong quy, giao diem, truc tam, trong tam, Ceva | Proving concurrency
# Phương pháp
1. Ba đường là **ba đường đặc biệt** của một tam giác (trung tuyến, đường cao, phân giác, trung trực) (lớp 7).
2. Gọi $O$ là giao điểm của hai đường, chứng minh đường thứ ba **đi qua $O$**.
3. Ba đường là ba đường chéo đi qua trung điểm chung (hai hình bình hành chung một đường chéo) (lớp 8).
4. **Định lý Ceva** (nâng cao).
# Ví dụ
? Hai hình bình hành $ABCD$ và $AECF$ chung đường chéo $AC$. Chứng minh $AC, BD, EF$ đồng quy.
$BD$ và $EF$ đều đi qua trung điểm $O$ của $AC$ (tính chất hình bình hành) ⇒ ba đường đồng quy tại $O$.
# Liên quan
HH23, HH24, NC02

@CM08 | Chứng minh một tia là tia phân giác | 7-9 | CB | chung minh tia phan giac, hai goc bang nhau, cach deu hai canh | Proving an angle bisector
# Phương pháp
1. Chứng minh tia nằm giữa và tạo hai góc **bằng nhau** (tam giác bằng nhau) (lớp 7).
2. Điểm trên tia **cách đều hai cạnh** của góc (lớp 7).
3. Là đường cao/trung tuyến của tam giác cân ứng với đáy (lớp 7).
4. Đường chéo hình thoi, hình vuông (lớp 8).
5. Tia từ giao điểm hai tiếp tuyến đi qua tâm (lớp 9); hai góc nội tiếp chắn hai cung bằng nhau.
# Liên quan
HH09, DT07

@CM09 | Chứng minh đường trung trực | 7-9 | CB | chung minh duong trung truc, hai diem cach deu, vuong goc tai trung diem | Proving a perpendicular bisector
# Phương pháp
1. Đường thẳng **vuông góc tại trung điểm** của đoạn thẳng.
2. Đường thẳng đi qua **hai điểm cùng cách đều** hai đầu mút (dùng nhiều nhất) (lớp 7).
3. Đường cao (trung tuyến) xuất phát từ đỉnh tam giác cân (lớp 7).
4. Đường nối tâm hai đường tròn cắt nhau là trung trực của dây chung; $OM$ là trung trực của $AB$ với $MA, MB$ là hai tiếp tuyến (lớp 9).
# Ví dụ
? Từ $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$. Chứng minh $OM$ là trung trực của $AB$.
$MA=MB$ (hai tiếp tuyến cắt nhau) và $OA=OB=R$ ⇒ $M$ và $O$ cùng thuộc trung trực của $AB$.
# Liên quan
HH08, DT07

@@ Chứng minh tứ giác đặc biệt
@CM15 | Chứng minh hình bình hành | 8 | CB | chung minh hinh binh hanh, 5 dau hieu | Proving a parallelogram
# Phương pháp
Tứ giác là hình bình hành nếu:
1. Các cạnh đối **song song**.
2. Các cạnh đối **bằng nhau**.
3. **Hai cạnh đối song song và bằng nhau** (hay dùng nhất).
4. Các góc đối bằng nhau.
5. Hai đường chéo **cắt nhau tại trung điểm** mỗi đường.
Lớp 10: $\overrightarrow{AB}=\overrightarrow{DC}$.
# Ví dụ
? $\triangle ABC$, $M, N$ là trung điểm $AB, AC$. Trên tia đối của $NM$ lấy $P$ sao cho $NP=NM$. Chứng minh $AMCP$ là hình bình hành.
Hai đường chéo $AC$ và $MP$ cắt nhau tại trung điểm $N$ của mỗi đường.
# Liên quan
HH33, CM16, CM17

@CM16 | Chứng minh hình chữ nhật | 8 | CB | chung minh hinh chu nhat, ba goc vuong, hinh binh hanh co goc vuong | Proving a rectangle
# Phương pháp
1. Tứ giác có **ba góc vuông**.
2. Hình bình hành có **một góc vuông**.
3. Hình bình hành có **hai đường chéo bằng nhau**.
4. Hình thang cân có một góc vuông.
# Ví dụ
? $\triangle ABC$ vuông tại $A$, $M$ thuộc $BC$; $D, E$ là hình chiếu của $M$ trên $AB, AC$. Chứng minh $ADME$ là hình chữ nhật.
$\hat A=\hat D=\hat E=90^\circ$ ⇒ tứ giác có ba góc vuông.
# Liên quan
HH34, CM15

@CM17 | Chứng minh hình thoi | 8 | CB | chung minh hinh thoi, bon canh bang nhau, duong cheo vuong goc | Proving a rhombus
# Phương pháp
1. Tứ giác có **bốn cạnh bằng nhau**.
2. Hình bình hành có **hai cạnh kề bằng nhau**.
3. Hình bình hành có **hai đường chéo vuông góc**.
4. Hình bình hành có một đường chéo là **phân giác** một góc.
# Liên quan
HH35, CM15

@CM18 | Chứng minh hình vuông | 8 | CB | chung minh hinh vuong | Proving a square
# Phương pháp
1. Hình chữ nhật có **hai cạnh kề bằng nhau** (hoặc hai đường chéo vuông góc, hoặc đường chéo là phân giác).
2. Hình thoi có **một góc vuông** (hoặc hai đường chéo bằng nhau).
# Ghi nhớ
Quy trình thường gặp: chứng minh **hình bình hành** → thêm điều kiện thành **hình chữ nhật** hoặc **hình thoi** → thêm điều kiện thành **hình vuông**.
# Liên quan
HH36, CM16, CM17

@CM19 | Chứng minh hình thang cân | 8 | CB | chung minh hinh thang can, hai goc ke day, hai duong cheo bang nhau | Proving an isosceles trapezoid
# Phương pháp
1. Chứng minh là **hình thang** (hai cạnh đối song song), rồi:
2. có **hai góc kề một đáy bằng nhau**, hoặc
3. có **hai đường chéo bằng nhau**.
4. Hình thang nội tiếp đường tròn là hình thang cân (lớp 9).
# Lỗi sai
Hình thang có hai cạnh bên bằng nhau chưa chắc là hình thang cân.
# Liên quan
HH31

@@ Chứng minh với đường tròn
@CM20 | Chứng minh tứ giác nội tiếp | 9 | CB | chung minh tu giac noi tiep, tong hai goc doi, hai dinh cung nhin, goc ngoai | Proving a cyclic quadrilateral
# Phương pháp
1. **Tổng hai góc đối bằng $180^\circ$** (thường hai góc vuông đối nhau).
2. **Hai đỉnh kề nhau cùng nhìn** cạnh nối hai đỉnh còn lại **dưới một góc bằng nhau** (thường là góc vuông).
3. Góc ngoài tại một đỉnh bằng góc trong của đỉnh đối diện.
4. Bốn đỉnh cách đều một điểm.
# Ví dụ
? Từ $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$. Chứng minh $MAOB$ nội tiếp.
$\widehat{MAO}+\widehat{MBO}=90^\circ+90^\circ=180^\circ$ ⇒ nội tiếp đường tròn đường kính $MO$.
# Liên quan
DT14, DT13

@CM21 | Chứng minh nhiều điểm cùng thuộc một đường tròn | 9 | VD | chung minh cac diem cung thuoc duong tron, cung nhin duoi goc vuong, cach deu | Proving concyclic points
# Phương pháp
1. Các điểm **cách đều** một điểm cố định.
2. Các điểm **cùng nhìn một đoạn thẳng dưới góc vuông** ⇒ thuộc đường tròn đường kính đoạn đó.
3. Chứng minh từng nhóm 4 điểm là tứ giác nội tiếp trên **cùng một** đường tròn.
# Ví dụ
? Hình chữ nhật $ABCD$. Chứng minh bốn đỉnh cùng thuộc một đường tròn.
$O$ là giao hai đường chéo: $OA=OB=OC=OD$ (hai đường chéo bằng nhau, cắt nhau tại trung điểm).
# Liên quan
DT14, CM20

@CM22 | Chứng minh đường thẳng là tiếp tuyến | 9 | CB | chung minh tiep tuyen, vuong goc ban kinh, khoang cach bang R | Proving a tangent line
# Phương pháp
1. Đường thẳng **đi qua một điểm $A$ của đường tròn và vuông góc với bán kính $OA$** (dùng nhiều nhất).
2. **Khoảng cách từ tâm** đến đường thẳng bằng bán kính.
3. Góc tạo bởi đường thẳng và dây bằng góc nội tiếp chắn cung đó (nâng cao).
# Ví dụ
? $\triangle ABC$ vuông tại $A$, đường tròn tâm $B$ bán kính $BA$. Chứng minh $CA$ là tiếp tuyến.
$A$ thuộc đường tròn và $CA\perp BA$ (bán kính) ⇒ $CA$ là tiếp tuyến tại $A$.
# Liên quan
DT06

@@ Chứng minh hệ thức – tính toán – tối ưu
@CM23 | Chứng minh hệ thức hình học | 8-10 | VD | chung minh he thuc, dang thuc hinh hoc, tam giac dong dang, Pythagore | Proving geometric identities
# Phương pháp
1. Đưa về **tỉ lệ thức** → tìm hai tam giác đồng dạng (lớp 8).
2. Dùng **Pythagore**, hệ thức lượng tam giác vuông (lớp 8–9).
3. Dùng **định lý côsin, sin**, công thức diện tích (lớp 10).
4. Dùng **vectơ, tích vô hướng** (lớp 10).
5. Biến đổi tương đương, dùng đoạn thẳng trung gian.
# Ví dụ
? $\triangle ABC$ vuông tại $A$, đường cao $AH$. Chứng minh $AB^2=BH\cdot BC$.
$\triangle HBA\backsim\triangle ABC$ (g.g, góc $B$ chung) ⇒ $\dfrac{BH}{AB}=\dfrac{AB}{BC}$ ⇒ $AB^2=BH\cdot BC$.
# Liên quan
CM24, HH26

@CM24 | Chứng minh tích hai đoạn thẳng bằng nhau | 8-9 | VD | chung minh tich bang nhau, MA.MB=MC.MD, dong dang, phuong tich | Proving products of segments equal
# Phương pháp
**Quy trình:** $AB\cdot CD=EF\cdot GH$ ⇔ $\dfrac{AB}{EF}=\dfrac{GH}{CD}$ ⇒ tìm hai tam giác đồng dạng chứa các cạnh $AB, GH$ và $EF, CD$.
- Gặp $MA\cdot MB=MC\cdot MD$ với cát tuyến đường tròn: $\triangle MAC\backsim\triangle MDB$ (lớp 9).
- Gặp bình phương $MT^2=MA\cdot MB$: tiếp tuyến và cát tuyến.
# Ví dụ
? Hai dây $AB, CD$ cắt nhau tại $M$ trong đường tròn. Chứng minh $MA\cdot MB=MC\cdot MD$.
$\triangle MAC\backsim\triangle MDB$ (g.g: góc đối đỉnh; $\widehat{MAC}=\widehat{MDB}$ cùng chắn cung $BC$) ⇒ $\dfrac{MA}{MD}=\dfrac{MC}{MB}$.
# Liên quan
CM11, DT20

@CM25 | Chứng minh tỉ số các đoạn thẳng | 8 | VD | chung minh ti so, Thales, phan giac, dong dang, ti le | Proving ratios of segments
# Phương pháp
1. **Định lý Thalès**, hệ quả Thalès (đường thẳng song song).
2. **Tính chất đường phân giác** $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.
3. **Tam giác đồng dạng**.
4. Dùng **tỉ số trung gian**: $\dfrac ab=\dfrac mn$ và $\dfrac cd=\dfrac mn$ ⇒ $\dfrac ab=\dfrac cd$.
5. Tỉ số diện tích (cùng đường cao ⇒ tỉ số đáy).
# Liên quan
HH19, HH22, CM11

@CM26 | Chứng minh diện tích bằng nhau | 6-9 | VD | chung minh dien tich bang nhau, cung day cung chieu cao, trung tuyen chia doi dien tich | Proving equal areas
# Phương pháp
1. Hai tam giác **cùng đáy và cùng chiều cao** (hoặc đáy bằng nhau, chiều cao bằng nhau).
2. **Trung tuyến** chia tam giác thành hai phần có diện tích bằng nhau.
3. Hai tam giác bằng nhau thì có diện tích bằng nhau.
4. Cộng – trừ diện tích: $S_1=S-S_2$.
5. Hai tam giác có chung đáy, đỉnh thứ ba nằm trên đường thẳng song song với đáy.
# Ví dụ
? Hình thang $ABCD$ ($AB\parallel CD$), hai đường chéo cắt nhau tại $O$. Chứng minh $S_{AOD}=S_{BOC}$.
$S_{ADC}=S_{BDC}$ (chung đáy $DC$, chiều cao bằng khoảng cách giữa hai đáy). Trừ đi $S_{ODC}$ ⇒ $S_{AOD}=S_{BOC}$.
# Liên quan
HH28, HH23

@CM27 | Chứng minh bất đẳng thức hình học | 7-10 | NC | bat dang thuc hinh hoc, bat dang thuc tam giac, duong vuong goc ngan nhat, quan he canh goc | Geometric inequalities
# Phương pháp
1. **Bất đẳng thức tam giác**: $AB<AC+CB$ (lớp 7).
2. **Quan hệ cạnh – góc**: cạnh lớn đối diện góc lớn (lớp 7).
3. **Đường vuông góc ngắn hơn đường xiên** (lớp 7).
4. Đường kính là dây lớn nhất; dây gần tâm hơn thì dài hơn (lớp 9).
5. Bất đẳng thức đại số (Cauchy) sau khi đặt độ dài.
# Ví dụ
? $M$ là điểm nằm trong $\triangle ABC$. Chứng minh $MB+MC<AB+AC$.
Kéo dài $BM$ cắt $AC$ tại $D$: $MC<MD+DC$ ⇒ $MB+MC<BD+DC<AB+AD+DC=AB+AC$.
# Liên quan
HH13, HH14, DS28

@CM28 | Tìm giá trị lớn nhất, nhỏ nhất trong hình học | 8-10 | NC | cuc tri hinh hoc, GTLN GTNN hinh hoc, doan ngan nhat, dien tich lon nhat | Geometric extremum problems
# Phương pháp
1. **Đường vuông góc ngắn nhất**; đường kính là dây lớn nhất.
2. **Bất đẳng thức tam giác** (điểm thẳng hàng cho tổng ngắn nhất).
3. **Đối xứng trục** (bài toán đường đi ngắn nhất qua một đường thẳng).
4. Đặt ẩn độ dài, đưa về hàm số / bất đẳng thức đại số.
# Ví dụ
? Hai điểm $A, B$ cùng phía đường thẳng $d$. Tìm $M\in d$ để $MA+MB$ nhỏ nhất.
Lấy $A'$ đối xứng với $A$ qua $d$: $MA+MB=MA'+MB\ge A'B$. Dấu "=" khi $M$ là giao điểm của $A'B$ với $d$.
# Liên quan
CM27, DS29, GT22

@CM29 | Phương pháp vẽ đường phụ | 7-9 | VD | ve duong phu, ve them hinh, keo dai trung tuyen, ke duong song song | Auxiliary lines
# Phương pháp
Các đường phụ hay dùng:
1. **Kéo dài trung tuyến** một đoạn bằng chính nó (tạo hình bình hành / tam giác bằng nhau).
2. Kẻ **đường song song** với một cạnh (tạo góc so le, đồng vị, dùng Thalès).
3. Kẻ **đường cao, đường vuông góc** (tạo tam giác vuông, dùng Pythagore).
4. Lấy **trung điểm** để có đường trung bình.
5. Nối **tâm với tiếp điểm**, tâm với trung điểm dây (đường tròn).
6. Dựng **tam giác đều**, tam giác vuông cân trên một cạnh.
# Ví dụ
? Chứng minh trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền.
$\triangle ABC$ vuông tại $A$, trung tuyến $AM$. Kéo dài $AM$ lấy $D$ với $MD=MA$ ⇒ $ABDC$ là hình bình hành có góc vuông ⇒ hình chữ nhật ⇒ $AD=BC$ ⇒ $AM=\dfrac{BC}2$.
# Liên quan
CM01, HH21

@CM30 | Phương pháp tìm quỹ tích (tập hợp điểm) | 9-10 | NC | quy tich, tap hop diem, cung chua goc, duong tron, duong trung truc | Locus problems
# Phương pháp
**Các quỹ tích cơ bản:**
- Điểm cách đều hai điểm $A, B$: **đường trung trực** của $AB$.
- Điểm cách đều hai cạnh một góc: **tia phân giác**.
- Điểm cách $O$ một khoảng $R$: **đường tròn** $(O;R)$.
- Điểm $M$ nhìn đoạn $AB$ dưới góc vuông: **đường tròn đường kính $AB$**.
- Điểm $M$ nhìn đoạn $AB$ dưới góc $\alpha$ không đổi: **hai cung chứa góc** $\alpha$ dựng trên $AB$.
**Trình bày:** phần thuận (điểm thỏa điều kiện thuộc hình $H$) → giới hạn → phần đảo → kết luận.
# Liên quan
HH08, HH09, DT09
`);
