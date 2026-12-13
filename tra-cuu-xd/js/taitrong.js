/* PVA Tra cứu Xây dựng — bảng tra Tải trọng & tác động + giới hạn độ võng, vết nứt.
   Nguồn: TCVN 2737:2023, TCVN 5574:2018, QCVN 03:2022/BXD (đối chiếu từng bảng với bản gốc, ghi số bảng/điều dưới mỗi bảng). */
(function () {
  'use strict';
  function f(x, n) { return x == null || !isFinite(x) ? '—' : String(+(+x).toFixed(n)); }
  function vn(x) { return String(x).replace('.', ','); }
  var $ = function (id) { return document.getElementById(id); };
  function ghi(t) { return '<div class="nguon">' + t + '</div>'; }

  /* ---------------- trọng lượng đơn vị (kN/m³): [tên, γ, γf, nguồn 'A' = Bảng A.1] */
  var TLR = [
    ['Bê tông nặng có cốt thép', 25, 1.1, 'A'], ['Bê tông nặng không có cốt thép', 24, 1.1, 'A'], ['Thép', 78.5, 1.05, 'A'], ['Nhôm', 27, 1.05, 'A'], ['Kính tấm', 25, 1.2, 'A'],
    ['Gạch ceramic lát', 22, 1.1], ['Gạch granite lát', 24, 1.1], ['Vữa xi măng (lót, trát)', 18, 1.3], ['Lớp chống thấm', 22, 1.3], ['Bê tông gạch vỡ tạo dốc', 18, 1.3],
    ['Khối xây gạch đặc', 18, 1.1], ['Khối xây gạch rỗng', 15, 1.1], ['Bê tông khí chưng áp (AAC) 6–8', 8, 1.2], ['Đá granite ốp', 28, 1.1], ['Đất đắp', 18, 1.15]
  ];
  var LOP_MAC_DINH = [{ vl: 5, d: '10', n: '1.1' }, { vl: 7, d: '30', n: '1.3' }, { vl: 0, d: '100', n: '1.1' }, { vl: 7, d: '15', n: '1.3' }];

  /* ---------------- hoạt tải TCVN 2737:2023: [mã, mô tả, q_k,t, η (null = không quy định), γf, Q_k,t tập trung (kN) hoặc không có] */
  var HT = [
    ['Khu vực A — Khu vực ở (Bảng 4)', [
      ['A1a', 'Căn hộ; phòng ngủ trường mầm non, trại trẻ, nhà nghỉ, dưỡng lão, ký túc xá, khách sạn, bệnh viện; bếp, vệ sinh — sàn', 1.5, 0.35, 1.3],
      ['A1b', 'Như A1 — ban công, lô gia', 2.0, 0.35, 1.3],
      ['A2', 'Sảnh, phòng chờ, hành lang, cầu thang bộ thông với A1', 3.0, 0.35, 1.3]]],
    ['Khu vực B — Làm việc, văn phòng, kỹ thuật (Bảng 4)', [
      ['B1a', 'Phòng làm việc trụ sở, nghiên cứu khoa học; phòng sinh hoạt của cơ sở công nghiệp, nhà công cộng — sàn', 2.0, 0.35, 1.3],
      ['B1b', 'Như B1 — ban công, lô gia', 2.5, 0.35, 1.3],
      ['B2a', 'Phòng làm việc, thí nghiệm y tế; thí nghiệm giáo dục, khoa học; phòng máy tính; bếp nhà công cộng; dịch vụ đời sống — sàn', 2.0, 0.35, 1.3],
      ['B2b', 'Như B2 — ban công, lô gia', 2.5, 0.35, 1.3],
      ['B3', 'Gian phòng kỹ thuật', 2.0, 0.35, 1.3],
      ['B4', 'Sảnh, phòng chờ, hành lang, cầu thang bộ thông với B1, B2, B3', 3.0, 0.35, 1.3],
      ['B5', 'Khu vực bảo dưỡng, sửa chữa thiết bị trong phòng xưởng', 1.5, null, 1.3]]],
    ['Khu vực C — Có thể tập trung đông người (Bảng 4)', [
      ['C1.1', 'Phòng học của cơ sở giáo dục, lễ tân', 2.0, 0.35, 1.3],
      ['C1.2', 'Phòng đọc sách', 2.0, 0.35, 1.3],
      ['C1.3', 'Phòng ăn: quán cà phê, nhà hàng, nhà ăn', 3.0, 0.35, 1.3],
      ['C1.4', 'Sảnh, phòng chờ, hành lang, cầu thang bộ thông với C1.1–C1.3', 3.0, 0.35, 1.3],
      ['C2.1', 'Rạp chiếu phim, rạp hát, nhà thờ, phòng hoà nhạc, hội trường, phòng họp, phòng chờ (ghế cố định)', 4.0, 0.35, 1.3],
      ['C2.2', 'Sảnh, phòng chờ, hành lang, cầu thang bộ thông với C2.1', 4.0, 0.35, 1.3],
      ['C3', 'Người đi lại tự do: bảo tàng, triển lãm, trưng bày; khu vực thông với chúng; sân ga đường sắt', 4.0, 0.35, 1.3],
      ['C4', 'Người hoạt động nhiều: khiêu vũ, tập thể hình, bida và khu vực thông với chúng', 4.0, 0.35, 1.3],
      ['C5.1', 'Tập trung rất đông người: hoà nhạc, thể thao, khán đài, sân khấu, sân thượng, sân ga lớn, gian lánh nạn', 5.0, 0.35, 1.3],
      ['C5.2', 'Sảnh, phòng chờ, hành lang, cầu thang bộ thông với C5.1', 5.0, 0.35, 1.3]]],
    ['Khu vực D — Thương mại (Bảng 4)', [
      ['D1', 'Cửa hàng kinh doanh bán lẻ', 4.0, 0.35, 1.3],
      ['D2', 'Khu bán hàng trung tâm thương mại, siêu thị', 5.0, 0.35, 1.3]]],
    ['Khu vực E — Kho (Bảng 2, γf theo Bảng 3)', [
      ['E1', 'Kho thương mại', 5.0, null, 1.2, 6.0],
      ['E2', 'Phòng kho xưởng, công nghiệp — tính bản sàn, dầm phụ (xà, cột, móng: 2,0)', 3.0, null, 1.2, 3.0],
      ['E3', 'Kho sách, kho lưu trữ', 5.0, null, 1.2, 6.0]]],
    ['Khu vực F, G — Bãi đỗ xe trong nhà (Bảng 5)', [
      ['F-a', 'Xe tổng trọng lượng ≤ 30 kN — khu vực đỗ xe', 3.5, 0.6, 1.2, 20],
      ['F-b', 'Xe ≤ 30 kN — đường dốc, đường vào tầng hầm', 5.0, 0.6, 1.2, 25],
      ['G-a', 'Xe 30 ÷ 160 kN — khu vực đỗ xe', 5.0, 0.35, 1.2, 90],
      ['G-b', 'Xe 30 ÷ 160 kN — đường dốc, đường vào tầng hầm', 7.0, 0.35, 1.2, 100]]],
    ['Khu vực H, I — Mái (Bảng 4)', [
      ['H', 'Mái không sử dụng, chỉ có người đi lại sửa chữa', 0.3, null, 1.3],
      ['I1', 'Mái có sử dụng: chỗ tập trung đông người', 4.0, 0.35, 1.3],
      ['I2', 'Mái có sử dụng: chỗ nghỉ ngơi', 1.5, 0.35, 1.3],
      ['I3', 'Mái có sử dụng: những chỗ khác', 0.7, 0.35, 1.3]]],
    ['Khu vực L — Chăn nuôi (Bảng 4)', [
      ['L1', 'Chăn nuôi gia súc nhỏ (không nhỏ hơn)', 2.0, 0.35, 1.3],
      ['L2', 'Chăn nuôi gia súc lớn (không nhỏ hơn)', 5.0, 0.35, 1.3]]]
  ];
  function timHT(ma) { var r = null; HT.forEach(function (g) { g[1].forEach(function (x) { if (x[0] === ma) r = x; }); }); return r; }

  /* ---------------- gió TCVN 2737:2023 — Bảng 7 (W0), Bảng 8 (zg, zmin, α), Bảng 9 (k(ze)) */
  var W0 = { I: 65, II: 95, III: 125, IV: 155, V: 185 };
  var DH = {
    A: { zg: 213.36, zmin: 2.13, a: 11.5, max: 1.99, mo: 'Trống trải, không hoặc rất ít vật cản cao ≤ 1,5 m (bờ biển thoáng, mặt sông, hồ lớn, đồng muối, cánh đồng không cây cao…)' },
    B: { zg: 274.32, zmin: 4.57, a: 9.5, max: 1.97, mo: 'Tương đối trống trải, vật cản thưa thớt cao ≤ 10 m (ngoại ô ít nhà, thị trấn, làng mạc, rừng thưa…)' },
    C: { zg: 365.76, zmin: 9.14, a: 7.0, max: 1.98, mo: 'Bị che chắn mạnh, nhiều vật cản sát nhau cao ≥ 10 m (trong thành phố, rừng rậm…)' }
  };
  var KZ_Z = [5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 150, 200, 250, 300, 350, 400];
  var KZ = {
    A: [1.05, 1.18, 1.27, 1.33, 1.43, 1.50, 1.56, 1.61, 1.69, 1.76, 1.89, 1.99, 1.99, 1.99, 1.99, 1.99],
    B: [0.87, 1.00, 1.09, 1.16, 1.26, 1.34, 1.40, 1.46, 1.55, 1.63, 1.77, 1.88, 1.97, 1.97, 1.97, 1.97],
    C: [0.59, 0.72, 0.81, 0.88, 0.98, 1.07, 1.14, 1.20, 1.30, 1.39, 1.56, 1.69, 1.80, 1.90, 1.98, 1.98]
  };
  // công thức (12): k = 2,01·(ze/zg)^(2/α), ze ≥ zmin, k ≤ giới hạn của từng dạng địa hình
  function kz(dh, z) { var d = DH[dh] || DH.B, ze = Math.max(z, d.zmin); return Math.min(d.max, 2.01 * Math.pow(ze / d.zg, 2 / d.a)); }

  /* ---------------- độ võng giới hạn — TCVN 2737:2023 Bảng G.1 */
  var VONG_TM = [[1, 120], [3, 150], [6, 200], [24, 250], [36, 300]], VONG_TM_THAP = [[1, 120], [3, 150], [6, 200], [12, 250], [24, 300]];
  var VONG_XE = [[6, 200], [12, 250], [24, 300]];
  function noiMau(b, L) {
    if (L <= b[0][0]) return b[0][1];
    for (var i = 0; i < b.length - 1; i++) if (L <= b[i + 1][0]) return b[i][1] + (b[i + 1][1] - b[i][1]) * (L - b[i][0]) / (b[i + 1][0] - b[i][0]);
    return b[b.length - 1][1];
  }
  function vongTM(L, thap) { return noiMau(thap ? VONG_TM_THAP : VONG_TM, L); }

  /* ================================================================ GIỚI HẠN ĐỘ VÕNG + VẾT NỨT (trang Vật liệu) */
  function dungGioiHan(A) {
    var S = A.S;
    A.noi('ghL', S.gh, 'L', ve);
    $('ghThap').checked = !!S.gh.thap;
    $('ghThap').onchange = function () { S.gh.thap = this.checked; A.luu(); ve(); };
    function ve() {
      var L = A.so(S.gh.L), co = L > 0;
      var n = co ? vongTM(L, S.gh.thap) : null, nx = co ? noiMau(VONG_XE, L) : null;
      $('ghKq').innerHTML = co ? '<div class="nl-kq">' +
        '<div class="kqo"><span>Dầm, sàn, mái nhìn thấy được (mục 2a)</span><b>L/' + f(n, 0) + ' = ' + f(L * 1000 / n, 1) + ' mm</b><small>thẩm mỹ – tâm lý · nội suy theo L</small></div>' +
        '<div class="kqo"><span>Mái, sàn bãi đỗ xe trong nhà (mục 2d)</span><b>L/' + f(nx, 0) + ' = ' + f(L * 1000 / nx, 1) + ' mm</b><small>tâm sinh lý</small></div>' +
        '<div class="kqo"><span>Sàn chịu tải di động (mục 2c)</span><b>L/350 = ' + f(L * 1000 / 350, 1) + ' mm</b><small>tâm sinh lý</small></div>' +
        '</div>' : '<div class="trong">Nhập nhịp L (m) để tính độ võng giới hạn.</div>';
    }
    var b1 = '<table class="bang tra gh"><thead><tr><th>Cấu kiện</th><th>Yêu cầu</th><th>f<sub>u</sub></th><th>Tải trọng để tính f</th></tr></thead><tbody>' +
      '<tr><td class="ten trai" rowspan="5">2a. Dầm, giàn, xà, bản, tấm — mái và sàn tầng nhìn thấy được</td><td rowspan="5">Thẩm mỹ – tâm lý</td><td>L ≤ 1 m: L/120</td><td rowspan="5" class="trai nho">Thường xuyên + tạm thời dài hạn (có tải Bảng 4 với hệ số giảm η theo 8.3.3)</td></tr>' +
      '<tr><td>L = 3 m: L/150</td></tr><tr><td>L = 6 m: L/200</td></tr><tr><td>L = 24 (12) m: L/250</td></tr><tr><td>L ≥ 36 (24) m: L/300</td></tr>' +
      '<tr><td class="ten trai">2b. Mái, sàn khi dùng pa lăng, cần trục treo điều khiển từ cabin</td><td>Tâm sinh lý</td><td>L/400 hoặc a/200 (lấy nhỏ hơn)</td><td class="trai nho">Một cần trục / pa lăng trên một đường ray</td></tr>' +
      '<tr><td class="ten trai">2c. Sàn chịu tải di động, vật liệu, máy móc (không ray)</td><td>Tâm sinh lý</td><td>L/350</td><td class="trai nho">Bất lợi hơn: 0,7·q<sub>k,t</sub> hoặc một xe xếp tải</td></tr>' +
      '<tr><td class="ten trai">2c. Sàn chịu tải di chuyển trên ray</td><td>Tâm sinh lý</td><td>khổ hẹp L/400 · khổ rộng L/500</td><td class="trai nho">Một toa (xe) trên một đường ray</td></tr>' +
      '<tr><td class="ten trai" rowspan="3">2d. Mái và sàn bãi đỗ xe trong nhà</td><td rowspan="3">Tâm sinh lý</td><td>L = 6 m: L/200</td><td rowspan="3" class="trai nho">Như mục 2a</td></tr><tr><td>L = 12 m: L/250</td></tr><tr><td>L ≥ 24 m: L/300</td></tr>' +
      '<tr><td class="ten trai">3. Bản thang, chiếu nghỉ, chiếu tới, cốn; ban công, lô gia</td><td>Thẩm mỹ – tâm lý</td><td colspan="2">Như mục 2a (tâm sinh lý: theo G.2.2)</td></tr>' +
      '<tr><td class="ten trai">4. Lanh tô, tấm tường treo trên lỗ cửa</td><td>Thẩm mỹ – tâm lý</td><td colspan="2">Như mục 2a</td></tr>' +
      '<tr><td class="ten trai">1. Dầm cầu trục (điều khiển từ cabin)</td><td>Tâm sinh lý</td><td>A1–A6: L/400 · A7: L/500 · A8: L/600</td><td class="trai nho">Một cần trục</td></tr></tbody></table>';
    var b3 = '<table class="bang tra gh"><thead><tr><th>Loại cốt thép</th><th>Dài hạn</th><th>Ngắn hạn</th></tr></thead><tbody>' +
      '<tr class="nhom-ht"><td colspan="3">1. Theo điều kiện đảm bảo tính toàn vẹn cho cốt thép</td></tr>' +
      '<tr><td class="ten trai">CB240-T, CB300-T, CB300-V, CB400-V, CB500-V; dây thép vuốt nguội</td><td><b>0,3</b></td><td><b>0,4</b></td></tr>' +
      '<tr><td class="ten trai">Thép thanh cường độ cao; dây thép kéo nguội cường độ cao; cáp 7 sợi Ø ≥ 12,4 mm; cáp 19 sợi</td><td>0,2</td><td>0,3</td></tr>' +
      '<tr><td class="ten trai">Cáp 7 sợi Ø &lt; 12,4 mm</td><td>0,1</td><td>0,2</td></tr>' +
      '<tr class="nhom-ht"><td colspan="3">2. Theo điều kiện hạn chế thấm cho kết cấu</td></tr>' +
      '<tr><td class="ten trai">Mọi loại cốt thép</td><td><b>0,2</b></td><td><b>0,3</b></td></tr></tbody></table>';
    $('ghBang').innerHTML =
      '<div class="tt-2"><div><h4 class="tieu">Độ võng đứng giới hạn f<sub>u</sub> (Bảng G.1)</h4><div class="khung-bang" style="max-height:none">' + b1 + '</div>' +
      ghi('TCVN 2737:2023 Phụ lục G (thay Phụ lục M của TCVN 5574:2018). L — nhịp tính toán; công xôn lấy L = 2 lần chiều dài vươn. Số trong ngoặc khi chiều cao phòng ≤ 6 m; giá trị trung gian nội suy tuyến tính. Theo thẩm mỹ – tâm lý được lấy L bằng khoảng cách giữa mặt trong các tường chịu lực (cột).') + '</div>' +
      '<div><h4 class="tieu">Chiều rộng vết nứt giới hạn a<sub>crc,u</sub> (mm)</h4><div class="khung-bang" style="max-height:none">' + b3 + '</div>' +
      ghi('TCVN 5574:2018 Bảng 17 (8.2.2.1.3: a<sub>crc</sub> ≤ a<sub>crc,u</sub>). Dài hạn: chỉ do tải thường xuyên và tạm thời dài hạn; ngắn hạn: do toàn bộ tải.') + '</div></div>';
    ve();
    return { ve: ve };
  }

  /* ================================================================ TRANG TẢI TRỌNG & TÁC ĐỘNG */
  var TAB = [['vl', 'Trọng lượng vật liệu'], ['ht', 'Hoạt tải'], ['hs', 'Hệ số & tổ hợp'], ['gio', 'Tải trọng gió'], ['hq', 'Cấp hậu quả']];
  function dungTaiTrong(A) {
    var S = A.S, T = S.tt, esc = A.esc, so = A.so;
    // dữ liệu lưu từ bản theo TCVN 2737:1995 (≤ 13.6) → đưa về mặc định của bản 2023
    if (T.ban !== 2023) {
      T.ban = 2023; T.ht = ''; T.lop = JSON.parse(JSON.stringify(LOP_MAC_DINH));
      T.gio = { vung: 'II', dh: 'B', z: '10', c: '0.8', gf: '0.85' };
      A.luu();
    }
    $('ttTab').innerHTML = TAB.map(function (t) { return '<button class="chip" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
    $('ttTab').onclick = function (e) { var c = e.target.closest('[data-t]'); if (!c) return; T.tab = c.dataset.t; A.luu(); ve(); };

    function veVL() {
      var bang = '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Vật liệu</th><th>γ<br><small>kN/m³</small></th><th>γ<sub>f</sub></th></tr></thead><tbody>' +
        '<tr class="nhom-ht"><td colspan="3">Bảng A.1 — TCVN 2737:2023</td></tr>' +
        TLR.map(function (x, i) {
          return (i === 5 ? '<tr class="nhom-ht"><td colspan="3">Vật liệu khác — giá trị thường dùng (A.2: lấy theo tài liệu nhà sản xuất nếu có)</td></tr>' : '') +
            '<tr data-vl="' + i + '"><td class="ten trai">' + x[0] + '</td><td class="num">' + vn(x[1]) + '</td><td class="num">' + vn(x[2]) + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        ghi('γ<sub>f</sub> theo Bảng 1: kim loại 1,05; bê tông &gt; 1600 kg/m³, BTCT, khối xây, gỗ 1,1; bê tông ≤ 1600 kg/m³, lớp ngăn cách, căn phẳng, hoàn thiện — làm trong nhà máy 1,2, ngoài công trường 1,3; đất nguyên thổ 1,1, đất đắp 1,15.');
      var lop = T.lop.map(function (l, i) {
        return '<div class="lop" data-i="' + i + '"><select data-k="vl">' + TLR.map(function (x, j) { return '<option value="' + j + '"' + (j === +l.vl ? ' selected' : '') + '>' + x[0] + '</option>'; }).join('') + '</select>' +
          '<div class="o"><label>Dày (mm)</label><input data-k="d" inputmode="decimal" value="' + esc(l.d) + '"></div>' +
          '<div class="o"><label>γ<sub>f</sub></label><input data-k="n" inputmode="decimal" value="' + esc(l.n) + '"></div>' +
          '<div class="lop-kq" data-kq="' + i + '"></div><button class="btn nhe xoa-lop" title="Xoá lớp">' + A.ic('err') + '</button></div>';
      }).join('');
      return '<div class="tt-2"><div><h4 class="tieu">Trọng lượng đơn vị</h4>' + bang + '</div>' +
        '<div><h4 class="tieu">Tĩnh tải các lớp sàn g = Σ γ·δ·γ<sub>f</sub></h4><div id="ttLop">' + lop + '</div>' +
        '<div class="hang-nut"><button class="btn" id="ttThemLop">' + A.ic('hop') + 'Thêm lớp</button></div>' +
        '<div id="ttTong"></div></div></div>';
    }
    function tinhLop() {
      var gc = 0, gt = 0;
      T.lop.forEach(function (l, i) {
        var x = TLR[+l.vl] || TLR[0], d = so(l.d), n = so(l.n), c = d > 0 ? x[1] * d / 1000 : 0, t = c * (n > 0 ? n : 1);
        gc += c; gt += t;
        var o = document.querySelector('[data-kq="' + i + '"]'); if (o) o.innerHTML = '<b>' + f(t, 3) + '</b><small>tc ' + f(c, 3) + '</small>';
      });
      $('ttTong').innerHTML = '<div class="nl-kq" style="margin-top:12px"><div class="kqo"><span>Tĩnh tải tiêu chuẩn g<sup>tc</sup></span><b>' + f(gc, 3) + ' kN/m²</b><small>' + f(gc * 100, 1) + ' daN/m²</small></div>' +
        '<div class="kqo"><span>Tĩnh tải tính toán g<sup>tt</sup></span><b>' + f(gt, 3) + ' kN/m²</b><small>' + f(gt * 100, 1) + ' daN/m²</small></div></div>' +
        '<div class="hang-nut"><button class="btn pri" id="ttGuiG">Dùng gᵗᵗ cho Tính thép sàn</button></div>';
      $('ttGuiG').onclick = function () { S.ts.g = f(gt, 3); A.luu(); A.toast('Đã đặt gᵗᵗ = ' + f(gt, 3) + ' kN/m² cho Tính thép sàn'); A.moTrang('tinhsan'); };
    }

    function veHT() {
      var dong = '';
      HT.forEach(function (g) {
        dong += '<tr class="nhom-ht"><td colspan="6">' + g[0] + '</td></tr>';
        g[1].forEach(function (x) {
          dong += '<tr data-ht="' + x[0] + '"' + (T.ht === x[0] ? ' class="sel"' : '') + '><td class="trai nho"><b class="ma">' + x[0] + '</b> ' + x[1] + (x[5] ? ' <i>· Q<sub>k,t</sub> ≥ ' + vn(x[5]) + ' kN</i>' : '') + '</td>' +
            '<td class="num">' + vn(x[2]) + '</td><td class="num">' + (x[3] == null ? '—' : vn(x[3])) + '</td><td class="num">' + (x[3] == null ? '—' : vn(f(x[2] * x[3], 3))) + '</td><td class="num">' + vn(x[4]) + '</td><td class="num"><b>' + vn(f(x[2] * x[4], 2)) + '</b></td></tr>';
        });
      });
      return '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b ht"><thead><tr><th>Khu vực sử dụng</th><th>q<sub>k,t</sub><br><small>kN/m²</small></th><th>η</th><th>q<sub>k,qper</sub><br><small>kN/m²</small></th><th>γ<sub>f</sub></th><th>p<sup>tt</sup><br><small>kN/m²</small></th></tr></thead><tbody>' + dong + '</tbody></table></div>' +
        ghi('TCVN 2737:2023 Bảng 4 (sàn, mái, cầu thang), Bảng 2 (kho), Bảng 5 (bãi đỗ xe) — giá trị tiêu chuẩn không nhỏ hơn. q<sub>k,qper</sub> = η·q<sub>k,t</sub> là giá trị tiêu chuẩn giảm (phần dài hạn): η = 0,35 (8.3.3, trừ B5 và H), F 0,6 · G 0,35 (8.5.4). γ<sub>f</sub> = 1,3 (8.3.5a); kho và bãi đỗ xe 1,2 (Bảng 3, 8.5.5). p<sup>tt</sup> = γ<sub>f</sub>·q<sub>k,t</sub>.') +
        ghi('CHÚ THÍCH Bảng 4: cầu thang bộ, tiền sảnh nhà ở cao trên 75 m, công trình công cộng cao trên 50 m: q<sub>k,t</sub> ≥ 5,0; sảnh, hành lang tầng 1 của các nhà đó ≥ 4,0 kN/m². Vách ngăn tạm thời: tải phân bố bổ sung ≥ 1,0 kN/m² (8.3.2). Tải tập trung kiểm tra cục bộ (8.4.2): 1,5 kN sàn, cầu thang; 1,0 kN sàn áp mái, mái, sân thượng, ban công; 0,5 kN mái đi bằng thang; γ<sub>f</sub> = 1,2.') +
        '<div class="hang-nut" id="ttHtNut"></div>';
    }
    function nutHT() {
      var el = $('ttHtNut'); if (!el) return;
      var x = T.ht ? timHT(T.ht) : null;
      if (!x) { el.innerHTML = ''; return; }
      var pt = x[2] * x[4];
      el.innerHTML = '<button class="btn pri" id="ttGuiP">Dùng pᵗᵗ = ' + vn(f(pt, 2)) + ' kN/m² (' + x[0] + ') cho Tính thép sàn</button>';
      $('ttGuiP').onclick = function () { S.ts.p = f(pt, 3); A.luu(); A.toast('Đã đặt pᵗᵗ = ' + f(pt, 3) + ' kN/m²'); A.moTrang('tinhsan'); };
    }

    function veHS() {
      function bang(dau, hang) { return '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr>' + dau.map(function (d) { return '<th>' + d + '</th>'; }).join('') + '</tr></thead><tbody>' + hang + '</tbody></table></div>'; }
      function h(a, b) { return '<tr><td class="ten trai">' + a + '</td><td class="num"><b>' + b + '</b></td></tr>'; }
      return '<div class="tt-2"><div>' +
        '<h4 class="tieu">Hệ số độ tin cậy về tải trọng γ<sub>f</sub></h4>' +
        bang(['Tải trọng', 'γ<sub>f</sub>'],
          '<tr class="nhom-ht"><td colspan="2">Trọng lượng kết cấu và đất — Bảng 1</td></tr>' +
          h('Kim loại', '1,05') + h('Bê tông &gt; 1600 kg/m³, BTCT, khối xây, gỗ', '1,1') + h('Bê tông ≤ 1600 kg/m³, lớp ngăn cách, căn phẳng, hoàn thiện — nhà máy', '1,2') + h('Như trên — ngoài công trường', '1,3') + h('Đất nguyên thổ', '1,1') + h('Đất đắp', '1,15') + h('Khi giảm trọng lượng làm bất lợi hơn (chống lật…) — 7.3', '0,9') +
          '<tr class="nhom-ht"><td colspan="2">Thiết bị và vật liệu — Bảng 3</td></tr>' +
          h('Thiết bị cố định', '1,05') + h('Lớp ngăn cách của thiết bị cố định', '1,2') + h('Chất lỏng trong thiết bị, bể, đường ống', '1,0') + h('Huyền phù, chất cặn, vật liệu rời', '1,1') + h('Xe bốc xếp, xe điện nâng chuyển (kể cả hàng)', '1,2') + h('Vật liệu, sản phẩm chất kho; kho sách, lưu trữ', '1,2') +
          '<tr class="nhom-ht"><td colspan="2">Tải tạm thời</td></tr>' +
          h('Tải phân bố đều trên sàn, mái, cầu thang (Bảng 4) — 8.3.5a', '1,3') + h('Vách ngăn tạm thời — 8.3.5b', 'theo Bảng 3') + h('Tải ngang lên tay vịn — 8.3.5c', '1,2') + h('Tải tập trung kiểm tra cục bộ — 8.4.3', '1,2') + h('Bãi đỗ xe (Bảng 5) — 8.5.5', '1,2') + h('Tải trọng gió chính — 10.1.6', '2,1') + h('Gió khi tính kích động xoáy cộng hưởng', '1,0')) +
        ghi('TCVN 2737:2023.') + '</div><div>' +
        '<h4 class="tieu">Hệ số tổ hợp ψ</h4>' +
        bang(['Tải trọng', 'ψ'],
          '<tr class="nhom-ht"><td colspan="2">Tạm thời dài hạn — 6.3 (tổ hợp cơ bản và đặc biệt)</td></tr>' + h('Tải chủ đạo ψ<sub>L,1</sub>', '1,0') + h('Các tải còn lại ψ<sub>L,2</sub>, ψ<sub>L,3</sub>…', '0,95') +
          '<tr class="nhom-ht"><td colspan="2">Tạm thời ngắn hạn — tổ hợp cơ bản (6.4)</td></tr>' + h('Tải chủ đạo ψ<sub>t,1</sub>', '1,0') + h('Tải thứ hai ψ<sub>t,2</sub>', '0,9') + h('Các tải còn lại ψ<sub>t,3</sub>, ψ<sub>t,4</sub>…', '0,7') +
          '<tr class="nhom-ht"><td colspan="2">Tạm thời ngắn hạn — tổ hợp đặc biệt (6.5)</td></tr>' + h('Tải chủ đạo ψ<sub>t,1</sub>', '0,5') + h('Các tải còn lại', '0,3')) +
        ghi('C<sub>m</sub> = γ<sub>n</sub>·(Σ γ<sub>f</sub>G<sub>k</sub> + Σ γ<sub>f</sub>ψ<sub>L</sub>Q<sub>k,L</sub> + Σ γ<sub>f</sub>ψ<sub>t</sub>Q<sub>k,t</sub>) — công thức (1). Giá trị tiêu chuẩn và giá trị tiêu chuẩn giảm của cùng một tải ngắn hạn không xét đồng thời.') +
        '<h4 class="tieu">Hệ số giảm tải theo diện chịu tải A (6.7, 6.8)</h4>' +
        bang(['Khu vực', 'Hệ số'],
          '<tr><td class="ten trai">A, B khi A &gt; A<sub>1</sub> = 9 m²</td><td class="num">φ<sub>1</sub> = 0,4 + 0,6/√(A/A<sub>1</sub>) ≥ 0,6</td></tr>' +
          '<tr><td class="ten trai">C, D khi A &gt; A<sub>2</sub> = 36 m²</td><td class="num">φ<sub>2</sub> = 0,5 + 0,5/√(A/A<sub>2</sub>) ≥ 0,6</td></tr>' +
          '<tr><td class="ten trai">A, B — từ n ≥ 2 sàn</td><td class="num">φ<sub>3</sub> = 0,4 + (φ<sub>1</sub> − 0,4)/√n ≥ 0,5</td></tr>' +
          '<tr><td class="ten trai">C, D — từ n ≥ 2 sàn</td><td class="num">φ<sub>4</sub> = 0,5 + (φ<sub>2</sub> − 0,5)/√n ≥ 0,5</td></tr>') +
        ghi('Chỉ dùng khi tính dầm, xà, tường, cột, móng — không dùng khi tính bản sàn. E1, E3, F, G, G1: φ = 1,0.') + '</div></div>';
    }

    function gioKq() {
      var G = T.gio, w0 = W0[G.vung] || 95, z = so(G.z), c = so(G.c), gf = so(G.gf), k = z > 0 ? kz(G.dh, z) : null;
      var W3 = 0.852 * w0, W = k != null && c != null && gf != null ? W3 * k * c * gf : null;
      return '<div class="kqo"><span>W<sub>3s,10</sub> = 0,852·W<sub>0</sub></span><b>' + f(W3, 2) + ' daN/m²</b><small>vùng ' + G.vung + ', W<sub>0</sub> = ' + w0 + '</small></div>' +
        '<div class="kqo"><span>k(z<sub>e</sub>) địa hình ' + G.dh + '</span><b>' + (k == null ? '—' : f(k, 3)) + '</b><small>công thức (12)</small></div>' +
        '<div class="kqo"><span>W<sub>k</sub> tiêu chuẩn</span><b>' + (W == null ? '—' : f(W, 1) + ' daN/m²') + '</b><small>' + (W == null ? '' : f(W / 100, 3) + ' kN/m²') + '</small></div>' +
        '<div class="kqo"><span>W tính toán (γ<sub>f</sub> = 2,1)</span><b>' + (W == null ? '—' : f(W * 2.1, 1) + ' daN/m²') + '</b><small>' + (W == null ? '' : f(W * 2.1 / 100, 3) + ' kN/m²') + '</small></div>';
    }
    function veGio() {
      var G = T.gio;
      var vung = Object.keys(W0).map(function (v) { return '<button class="chip' + (v === G.vung ? ' on' : '') + '" data-vung="' + v + '">Vùng ' + v + '</button>'; }).join('');
      var dh = ['A', 'B', 'C'].map(function (d) { return '<button class="chip' + (d === G.dh ? ' on' : '') + '" data-dh="' + d + '">Địa hình ' + d + '</button>'; }).join('');
      return '<div class="tt-2"><div>' +
        '<h4 class="tieu">Áp lực gió cơ sở W<sub>0</sub> (Bảng 7)</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Vùng</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>V</th></tr></thead><tbody>' +
        '<tr><td class="ten">W<sub>0</sub> daN/m²</td><td>65</td><td>95</td><td>125</td><td>155</td><td>185</td></tr></tbody></table></div>' +
        ghi('Gió 3 s, chu kỳ lặp 20 năm. Phân vùng theo địa danh hành chính hoặc bản đồ trong QCVN 02:2022/BXD. Địa hình phức tạp: W<sub>0</sub> = 0,0613·V<sub>0</sub>² theo số liệu cơ quan khí tượng.') +
        '<h4 class="tieu">Dạng địa hình (Bảng 8)</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Dạng</th><th>Mô tả</th><th>z<sub>g</sub> m</th><th>z<sub>min</sub> m</th><th>α</th></tr></thead><tbody>' +
        ['A', 'B', 'C'].map(function (d) { var x = DH[d]; return '<tr><td class="ten">' + d + '</td><td class="trai nho">' + x.mo + '</td><td>' + vn(x.zg) + '</td><td>' + vn(x.zmin) + '</td><td>' + vn(x.a) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' +
        '<h4 class="tieu">Hệ số k(z<sub>e</sub>) (Bảng 9)</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b kz"><thead><tr><th>z<sub>e</sub> (m)</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>' +
        KZ_Z.map(function (zz, i) { return '<tr><td class="ten">' + zz + '</td><td>' + vn(KZ.A[i].toFixed(2)) + '</td><td>' + vn(KZ.B[i].toFixed(2)) + '</td><td>' + vn(KZ.C[i].toFixed(2)) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + ghi('k(z<sub>e</sub>) = 2,01·(z<sub>e</sub>/z<sub>g</sub>)<sup>2/α</sup>, z<sub>e</sub> ≥ z<sub>min</sub>; không lớn hơn 1,99 / 1,97 / 1,98 (A / B / C). Độ cao tương đương z<sub>e</sub> của nhà theo 10.2.4.') +
        '</div><div><h4 class="tieu">Tính W<sub>k</sub> = W<sub>3s,10</sub>·k(z<sub>e</sub>)·c·G<sub>f</sub> — công thức (10)</h4>' +
        '<div class="chips">' + vung + '</div><div class="chips" style="margin-top:8px">' + dh + '</div>' +
        '<div class="nhap" style="margin-top:12px"><div class="o"><label for="ttZ">z<sub>e</sub> (m)</label><input id="ttZ" inputmode="decimal" value="' + esc(G.z) + '"></div>' +
        '<div class="o"><label for="ttC">Hệ số khí động c</label><input id="ttC" inputmode="decimal" value="' + esc(G.c) + '"></div>' +
        '<div class="o"><label for="ttGf">G<sub>f</sub></label><input id="ttGf" inputmode="decimal" value="' + esc(G.gf) + '"></div></div>' +
        '<div class="goi">c theo Phụ lục F (tường đứng nhà chữ nhật: Bảng F.4). G<sub>f</sub> = 0,85 cho kết cấu "cứng" T<sub>1</sub> ≤ 1 s (10.2.7.2); kết cấu "mềm" T<sub>1</sub> &gt; 1 s tính theo công thức (13).</div>' +
        '<div class="nl-kq" style="margin-top:12px" id="ttGioKq">' + gioKq() + '</div>' +
        ghi('W<sub>3s,10</sub>: áp lực gió 3 s chu kỳ lặp 10 năm, hệ số chuyển đổi 0,852 (10.2.2). γ<sub>f</sub> = 2,1 cho tải trọng gió chính (10.1.6).') + '</div></div>';
    }

    function veHQ() {
      return '<div class="tt-2"><div><h4 class="tieu">Hệ số tầm quan trọng γ<sub>n</sub> (Bảng H.1)</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Cấp hậu quả</th><th>Mức độ quan trọng</th><th>γ<sub>n</sub> tối thiểu</th></tr></thead><tbody>' +
        '<tr><td class="ten">C1</td><td>Thấp</td><td class="num"><b>0,87</b></td></tr>' +
        '<tr><td class="ten">C2</td><td>Trung bình</td><td class="num"><b>1,00</b></td></tr>' +
        '<tr><td class="ten">C3</td><td>Cao</td><td class="num"><b>1,15</b></td></tr></tbody></table></div>' +
        ghi('TCVN 2737:2023 Phụ lục H. γ<sub>n</sub> theo Bảng H.1 khi tính theo trạng thái giới hạn thứ nhất; = 1,0 khi tính theo trạng thái giới hạn thứ hai. Nhà cao trên 250 m, mái nhịp lớn hơn 120 m (không trụ giữa): γ<sub>n</sub> ≥ 1,2.') +
        '</div><div><h4 class="tieu">Phân cấp hậu quả (QCVN 03:2022/BXD Phụ lục A)</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Cấp</th><th>Công trình</th></tr></thead><tbody>' +
        '<tr><td class="ten">C3</td><td class="trai nho">Tập trung đông người: nhà ga hàng không chính; nhà hát, hội nghị, rạp, văn hoá &gt; 1 200 chỗ; trung tâm thương mại nhiều tầng sàn kinh doanh &gt; 30 000 m²; khán đài, nhà thi đấu &gt; 5 000 chỗ; bệnh viện ≥ 500 giường.<br>' +
        'Nguy cơ ô nhiễm, thiệt hại kinh tế: phóng xạ, vật liệu nổ, hoá chất độc hại; lọc hoá dầu, khí, kho xăng dầu, khí hoá lỏng; nhiệt điện ≥ 150 MW.<br>' +
        'Ý nghĩa chính trị – xã hội: Quốc hội, Phủ Chủ tịch, trụ sở Chính phủ, Trung ương Đảng; bảo tàng, thư viện, triển lãm cấp quốc gia.<br>' +
        'Quy mô kết cấu lớn: nhà cao &gt; 75 m; cột, trụ, tháp &gt; 75 m; bể, si lô cao &gt; 75 m hoặc &gt; 15 000 m³; nhịp ≥ 100 m; kết cấu ngầm đô thị sâu ≥ 18 m.<br>Công trình khác theo quyết định của chủ đầu tư.</td></tr>' +
        '<tr><td class="ten">C2</td><td class="trai nho">Các công trình khác ngoài C1 và C3 (phần lớn nhà ở, nhà công cộng, nhà xưởng thông thường).</td></tr>' +
        '<tr><td class="ten">C1</td><td class="trai nho">Nhà ở riêng lẻ 1 tầng vật liệu độ bền lâu thấp (gạch xỉ, đá ong, đất, tre, lá…); nhà 1 tầng sinh hoạt, sự kiện, sản xuất, kho tạm; nhà công ten nơ, nhà tháo lắp tạm; nhà bảo vệ, bãi để xe, lều trại, hàng rào tạm; công trình tạm khác.</td></tr>' +
        '</tbody></table></div>' + ghi('Cấp hậu quả xác định trong nhiệm vụ thiết kế (QCVN 03:2022 mục 2.1). Thời hạn sử dụng theo thiết kế: mức 3 (dân dụng, công nghiệp thông thường) không nhỏ hơn 50 năm.') + '</div></div>';
    }

    function ve() {
      [].forEach.call($('ttTab').children, function (c) { c.classList.toggle('on', c.dataset.t === T.tab); });
      var h = { vl: veVL, ht: veHT, hs: veHS, gio: veGio, hq: veHQ }[T.tab] || veVL;
      $('ttNoi').innerHTML = h();
      if (T.tab === 'vl') tinhLop();
      if (T.tab === 'ht') nutHT();
      A.bao(T.tab === 'ht' ? 'Bấm một dòng để chọn khu vực sử dụng.' : T.tab === 'vl' ? 'Chọn vật liệu, nhập chiều dày từng lớp để có tĩnh tải sàn.' : '');
    }
    $('ttNoi').addEventListener('input', function (e) {
      var el = e.target;
      if (el.tagName === 'INPUT' && el.value.indexOf(',') >= 0) el.value = el.value.replace(/,/g, '.');
      if (el.closest('.lop')) {
        var i = +el.closest('.lop').dataset.i; T.lop[i][el.dataset.k] = el.value; A.danhDau(el); A.luu(); tinhLop(); return;
      }
      var k = { ttZ: 'z', ttC: 'c', ttGf: 'gf' }[el.id];
      if (k) { T.gio[k] = el.value; A.luu(); A.danhDau(el); $('ttGioKq').innerHTML = gioKq(); }
    });
    $('ttNoi').addEventListener('change', function (e) {
      var el = e.target;
      if (el.tagName === 'SELECT' && el.closest('.lop')) {
        var i = +el.closest('.lop').dataset.i, x = TLR[+el.value];
        T.lop[i].vl = +el.value; T.lop[i].n = String(x[2]);
        var o = el.closest('.lop').querySelector('[data-k="n"]'); if (o) o.value = x[2];
        A.luu(); tinhLop();
      }
    });
    $('ttNoi').addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('#ttThemLop')) { T.lop.push({ vl: 7, d: '20', n: '1.3' }); A.luu(); ve(); return; }
      var x = t.closest('.xoa-lop'); if (x) { T.lop.splice(+x.closest('.lop').dataset.i, 1); A.luu(); ve(); return; }
      var v = t.closest('[data-vung]'); if (v) { T.gio.vung = v.dataset.vung; A.luu(); ve(); return; }
      var d = t.closest('[data-dh]'); if (d) { T.gio.dh = d.dataset.dh; A.luu(); ve(); return; }
      var r = t.closest('tr[data-ht]'); if (r) { T.ht = r.dataset.ht; A.luu(); ve(); return; }
      var r2 = t.closest('tr[data-vl]'); if (r2) { var m = TLR[+r2.dataset.vl]; A.chep(m[0] + ': γ = ' + vn(m[1]) + ' kN/m³, γf = ' + vn(m[2]), m[0]); }
    });
    ve();
    return { ve: ve };
  }

  window.TRA_TT = { dungGioiHan: dungGioiHan, dungTaiTrong: dungTaiTrong, kz: kz, vongTM: vongTM, HT: HT, TLR: TLR, W0: W0, KZ: KZ, KZ_Z: KZ_Z };
})();
