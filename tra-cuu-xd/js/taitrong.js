/* PVA Tra cứu Xây dựng — bảng tra Tải trọng & tác động + giới hạn độ võng, khe nứt.
   Nguồn ghi ngay dưới từng bảng. Số liệu tiêu chuẩn: đối chiếu bản gốc trước khi dùng cho hồ sơ. */
(function () {
  'use strict';
  function f(x, n) { return x == null || !isFinite(x) ? '—' : String(+(+x).toFixed(n)); }
  var $ = function (id) { return document.getElementById(id); };

  /* ---------------- trọng lượng riêng (kN/m³) — giá trị thường dùng; γf theo TCVN 2737 */
  var TLR = [
    ['Bê tông cốt thép', 25, 1.1], ['Bê tông nặng không cốt thép', 22, 1.1], ['Thép', 78.5, 1.05], ['Nhôm', 27, 1.05],
    ['Khối xây gạch đặc', 18, 1.1], ['Khối xây gạch rỗng', 15, 1.1], ['Gạch ceramic / granite nhân tạo lát', 20, 1.1],
    ['Đá ốp lát tự nhiên (granite)', 27, 1.1], ['Vữa xi măng – cát (lót, trát)', 18, 1.3], ['Vữa vôi', 16, 1.3],
    ['Cát khô', 15, 1.3], ['Đất đắp', 18, 1.15], ['Nước', 10, 1.1], ['Kính', 25, 1.1], ['Gỗ xẻ khô', 7, 1.1]
  ];
  /* ---------------- hoạt tải tiêu chuẩn TCVN 2737:1995 Bảng 3 (daN/m²): [mục, toàn phần, dài hạn] */
  var HT = [
    ['Phòng ngủ', [['Khách sạn, bệnh viện, trại giam', 200, 70], ['Nhà ở kiểu căn hộ, nhà trẻ, mẫu giáo, trường nội trú, nhà nghỉ, nhà hưu trí, điều dưỡng', 150, 30]]],
    ['Phòng ăn, phòng khách, vệ sinh, phòng tắm, bida', [['Nhà ở kiểu căn hộ', 150, 30], ['Nhà trẻ, mẫu giáo, trường học, nhà nghỉ, khách sạn, bệnh viện, trụ sở, nhà máy', 200, 70]]],
    ['Bếp, phòng giặt', [['Nhà ở kiểu căn hộ', 150, 130], ['Nhà trẻ, mẫu giáo, trường học, nhà nghỉ, khách sạn, bệnh viện, trụ sở, nhà máy', 300, 100]]],
    ['Văn phòng, phòng thí nghiệm', [['Trụ sở, trường học, bệnh viện, ngân hàng, cơ sở nghiên cứu', 200, 100]]],
    ['Phòng nồi hơi, động cơ, quạt (kể cả khối lượng máy)', [['Không nhỏ hơn', 750, 750]]],
    ['Phòng đọc sách', [['Có đặt giá sách', 400, 140], ['Không đặt giá sách', 200, 70]]],
    ['Nhà hàng', [['Ăn uống, giải khát', 300, 100], ['Triển lãm, trưng bày, cửa hàng', 400, 140]]],
    ['Hội họp, khiêu vũ, phòng đợi, khán giả, hoà nhạc, thể thao, khán đài', [['Có ghế gắn cố định', 400, 140], ['Không có ghế gắn cố định', 500, 180]]],
    ['Sân khấu', [['', 750, 270]]],
    ['Phòng học', [['Trường học', 200, 70]]],
    ['Ban công, lôgia', [['Dải rộng 0,8 m dọc lan can', 400, 140], ['Phân bố đều toàn bộ diện tích (khi bất lợi hơn)', 200, 70]]],
    ['Sảnh, giải lao, cầu thang, hành lang thông với', [['Phòng ngủ, văn phòng, thí nghiệm, bếp, giặt, vệ sinh, kỹ thuật', 300, 100], ['Phòng đọc, nhà hàng, hội họp, khiêu vũ, phòng đợi, khán giả, thể thao, kho, ban công', 400, 140], ['Sân khấu', 500, 180]]],
    ['Phòng áp mái', [['', 70, 0]]],
    ['Gác lửng', [['', 75, 0]]],
    ['Mái bằng có sử dụng', [['Phần mái tập trung đông người', 400, 140], ['Phần mái dùng nghỉ ngơi', 150, 50], ['Các phần khác', 50, 0]]],
    ['Mái không sử dụng', [['Mái ngói, fibrô xi măng, tôn… (chỉ người sửa chữa)', 30, 0], ['Mái bằng, mái dốc BTCT, máng nước, ô văng (chỉ người sửa chữa)', 75, 0]]],
    ['Sàn nhà ga, bến tàu điện ngầm', [['', 400, 140]]],
    ['Gara ô tô (xe ≤ 2500 kg): đường xe chạy, dốc', [['', 500, 180]]]
  ];
  /* ---------------- gió TCVN 2737:1995: W0 (daN/m²) theo vùng; k(z) Bảng 5 */
  var W0 = { 'I-A': 55, 'I-B': 65, 'II-A': 83, 'II-B': 95, 'III-A': 110, 'III-B': 125, 'IV-B': 155, 'V-B': 185 };
  var KZ_Z = [3, 5, 10, 15, 20, 30, 40, 50, 60, 80, 100];
  var KZ = {
    A: [1.00, 1.07, 1.18, 1.24, 1.29, 1.37, 1.43, 1.47, 1.51, 1.57, 1.62],
    B: [0.80, 0.88, 1.00, 1.08, 1.13, 1.22, 1.28, 1.34, 1.38, 1.45, 1.51],
    C: [0.47, 0.54, 0.66, 0.74, 0.80, 0.89, 0.97, 1.03, 1.08, 1.18, 1.25]
  };
  var DIA_HINH = { A: 'Trống trải: bờ biển, hồ lớn, đồng bằng không vật cản cao > 1,5 m', B: 'Tương đối trống trải: ít vật cản cao ≤ 10 m (ngoại ô, làng mạc, rừng thưa)', C: 'Bị che chắn mạnh: nhiều vật cản sát nhau cao ≥ 10 m (trong thành phố, rừng rậm)' };
  function kz(dh, z) {
    var a = KZ[dh] || KZ.B;
    if (z <= KZ_Z[0]) return a[0];
    for (var i = 0; i < KZ_Z.length - 1; i++) if (z <= KZ_Z[i + 1]) return a[i] + (a[i + 1] - a[i]) * (z - KZ_Z[i]) / (KZ_Z[i + 1] - KZ_Z[i]);
    return a[a.length - 1];
  }

  /* ---------------- độ võng giới hạn */
  // yêu cầu thẩm mỹ – tâm lý (TCVN 2737:2023 / SP 20.13330): [nhịp m, mẫu số l/n]; số trong ngoặc khi chiều cao phòng ≤ 6 m
  var VONG_TM = [[1, 120], [3, 150], [6, 200], [24, 250], [36, 300]], VONG_TM_THAP = [[1, 120], [3, 150], [6, 200], [12, 250], [24, 300]];
  function vongTM(L, thap) {
    var b = thap ? VONG_TM_THAP : VONG_TM;
    if (L <= b[0][0]) return b[0][1];
    for (var i = 0; i < b.length - 1; i++) if (L <= b[i + 1][0]) return b[i][1] + (b[i + 1][1] - b[i][1]) * (L - b[i][0]) / (b[i + 1][0] - b[i][0]);
    return b[b.length - 1][1];
  }
  // TCVN 5574:2012 Bảng 4 (vẫn dùng phổ biến)
  function vong2012(L) {
    var a = L < 6 ? L * 1000 / 200 : L <= 7.5 ? 30 : L * 1000 / 250;
    var b = L < 5 ? L * 1000 / 200 : L <= 10 ? 25 : L * 1000 / 400;
    return { tran: a, tranCT: L < 6 ? 'l/200' : L <= 7.5 ? '3 cm' : 'l/250', suon: b, suonCT: L < 5 ? 'l/200' : L <= 10 ? '2,5 cm' : 'l/400' };
  }

  function ghi(t) { return '<div class="nguon">' + t + '</div>'; }

  /* ================================================================ GIỚI HẠN ĐỘ VÕNG + KHE NỨT (trang Vật liệu) */
  function dungGioiHan(A) {
    var S = A.S;
    A.noi('ghL', S.gh, 'L', ve);
    $('ghThap').checked = !!S.gh.thap;
    $('ghThap').onchange = function () { S.gh.thap = this.checked; A.luu(); ve(); };
    function ve() {
      var L = A.so(S.gh.L);
      var co = L > 0, v = co ? vong2012(L) : null, n = co ? vongTM(L, S.gh.thap) : null;
      $('ghKq').innerHTML = co ? '<div class="nl-kq">' +
        '<div class="kqo"><span>Thẩm mỹ – tâm lý (dầm, sàn, mái)</span><b>l/' + f(n, 0) + ' = ' + f(L * 1000 / n, 1) + ' mm</b><small>TCVN 2737:2023 · nội suy theo l</small></div>' +
        '<div class="kqo"><span>Sàn trần phẳng, cấu kiện mái</span><b>' + v.tranCT + ' = ' + f(v.tran, 1) + ' mm</b><small>TCVN 5574:2012 Bảng 4</small></div>' +
        '<div class="kqo"><span>Sàn có sườn, bản thang</span><b>' + v.suonCT + ' = ' + f(v.suon, 1) + ' mm</b><small>TCVN 5574:2012 Bảng 4</small></div>' +
        '</div>' : '<div class="trong">Nhập nhịp l (m) để tính độ võng giới hạn.</div>';
    }
    var b1 = '<table class="bang tra gh"><thead><tr><th>Nhịp l (m)</th><th>≤ 1</th><th>3</th><th>6</th><th>24 (12)</th><th>≥ 36 (24)</th></tr></thead><tbody>' +
      '<tr><td class="ten">f<sub>u</sub></td><td>l/120</td><td>l/150</td><td>l/200</td><td>l/250</td><td>l/300</td></tr></tbody></table>';
    var b2 = '<table class="bang tra gh"><thead><tr><th>Cấu kiện</th><th>Nhịp l</th><th>f<sub>u</sub></th></tr></thead><tbody>' +
      '<tr><td class="ten" rowspan="2">Dầm cầu trục</td><td>quay tay</td><td>l/500</td></tr><tr><td>chạy điện</td><td>l/600</td></tr>' +
      '<tr><td class="ten" rowspan="3">Sàn trần phẳng, cấu kiện mái, tấm tường treo</td><td>l &lt; 6 m</td><td>l/200</td></tr><tr><td>6 ≤ l ≤ 7,5 m</td><td>3 cm</td></tr><tr><td>l &gt; 7,5 m</td><td>l/250</td></tr>' +
      '<tr><td class="ten" rowspan="3">Sàn có sườn, bản cầu thang</td><td>l &lt; 5 m</td><td>l/200</td></tr><tr><td>5 ≤ l ≤ 10 m</td><td>2,5 cm</td></tr><tr><td>l &gt; 10 m</td><td>l/400</td></tr></tbody></table>';
    var b3 = '<table class="bang tra gh"><thead><tr><th>Yêu cầu</th><th>Dài hạn</th><th>Ngắn hạn</th></tr></thead><tbody>' +
      '<tr><td class="ten">Bảo toàn cốt thép (độ bền lâu)</td><td>0,3 mm</td><td>0,4 mm</td></tr>' +
      '<tr><td class="ten">Hạn chế thấm (bể nước, tầng hầm…)</td><td>0,2 mm</td><td>0,3 mm</td></tr></tbody></table>';
    $('ghBang').innerHTML =
      '<h4 class="tieu">Độ võng giới hạn theo yêu cầu thẩm mỹ – tâm lý</h4><div class="khung-bang" style="max-height:none">' + b1 + '</div>' +
      ghi('TCVN 2737:2023 (theo SP 20.13330): dầm, dàn, sàn, mái. Số trong ngoặc khi chiều cao phòng ≤ 6 m; nhịp trung gian nội suy tuyến tính. Công xôn lấy l = 2 lần độ vươn.') +
      '<h4 class="tieu">Độ võng giới hạn theo TCVN 5574:2012 (Bảng 4)</h4><div class="khung-bang" style="max-height:none">' + b2 + '</div>' +
      ghi('Bảng của tiêu chuẩn cũ, vẫn được dùng phổ biến để kiểm tra nhanh.') +
      '<h4 class="tieu">Bề rộng vết nứt giới hạn a<sub>crc,ult</sub></h4><div class="khung-bang" style="max-height:none">' + b3 + '</div>' +
      ghi('TCVN 5574:2018 mục 8.2.2 — cấu kiện bê tông cốt thép thường. Dài hạn: tải thường xuyên + tạm thời dài hạn; ngắn hạn: toàn bộ tải.');
    ve();
    return { ve: ve };
  }

  /* ================================================================ TRANG TẢI TRỌNG & TÁC ĐỘNG */
  var TAB = [['vl', 'Trọng lượng vật liệu'], ['ht', 'Hoạt tải'], ['hs', 'Hệ số tin cậy'], ['gio', 'Tải trọng gió'], ['hq', 'Cấp hậu quả']];
  function dungTaiTrong(A) {
    var S = A.S, T = S.tt, esc = A.esc, so = A.so;
    $('ttTab').innerHTML = TAB.map(function (t) { return '<button class="chip" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('');
    $('ttTab').onclick = function (e) { var c = e.target.closest('[data-t]'); if (!c) return; T.tab = c.dataset.t; A.luu(); ve(); };

    function veVL() {
      var bang = '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Vật liệu</th><th>γ<br><small>kN/m³</small></th><th>γ<br><small>kG/m³</small></th><th>γ<sub>f</sub></th></tr></thead><tbody>' +
        TLR.map(function (x, i) { return '<tr data-vl="' + i + '"><td class="ten trai">' + x[0] + '</td><td class="num">' + x[1] + '</td><td class="num">' + Math.round(x[1] * 100) + '</td><td class="num">' + x[2] + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + ghi('Trọng lượng riêng: giá trị thường dùng (tham khảo), lấy theo hồ sơ vật liệu thực tế nếu có. γ<sub>f</sub> theo TCVN 2737: vữa, lớp hoàn thiện làm tại công trường lấy 1,3 (làm sẵn ở nhà máy 1,2). 1 kN = 100 kG (lấy g ≈ 10).');
      var lop = T.lop.map(function (l, i) {
        return '<div class="lop" data-i="' + i + '"><select data-k="vl">' + TLR.map(function (x, j) { return '<option value="' + j + '"' + (j === +l.vl ? ' selected' : '') + '>' + x[0] + '</option>'; }).join('') + '</select>' +
          '<div class="o"><label>Dày (mm)</label><input data-k="d" inputmode="decimal" value="' + esc(l.d) + '"></div>' +
          '<div class="o"><label>γ<sub>f</sub></label><input data-k="n" inputmode="decimal" value="' + esc(l.n) + '"></div>' +
          '<div class="lop-kq" data-kq="' + i + '"></div><button class="btn nhe xoa-lop" title="Xoá lớp">' + A.ic('err') + '</button></div>';
      }).join('');
      return '<div class="tt-2"><div><h4 class="tieu">Trọng lượng riêng</h4>' + bang + '</div>' +
        '<div><h4 class="tieu">Tính tải các lớp sàn</h4><div id="ttLop">' + lop + '</div>' +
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
      T.gtt = gt;
    }

    function veHT() {
      var dong = '', k = 0;
      HT.forEach(function (m, i) {
        m[1].forEach(function (x, j) {
          var p = x[1], gf = p < 200 ? 1.3 : 1.2, id = i + '.' + j;
          if (j === 0) dong += '<tr class="nhom-ht"><td colspan="6">' + (++k) + '. ' + m[0] + '</td></tr>';
          dong += '<tr data-ht="' + id + '"' + (T.ht === id ? ' class="sel"' : '') + '>' +
            '<td class="trai nho">' + (x[0] || '<i>chung</i>') + '</td><td class="num">' + p + '</td><td class="num">' + (x[2] || '—') + '</td><td class="num">' + f(p / 100, 2) + '</td><td class="num">' + gf + '</td><td class="num"><b>' + f(p * gf / 100, 2) + '</b></td></tr>';
        });
      });
      return '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b ht"><thead><tr><th>Loại phòng · công trình</th><th>p<sup>tc</sup><br><small>daN/m²</small></th><th>Dài hạn<br><small>daN/m²</small></th><th>p<sup>tc</sup><br><small>kN/m²</small></th><th>γ<sub>f</sub></th><th>p<sup>tt</sup><br><small>kN/m²</small></th></tr></thead><tbody>' + dong + '</tbody></table></div>' +
        ghi('TCVN 2737:1995 Bảng 3 (giá trị tiêu chuẩn). γ<sub>f</sub> = 1,3 khi p<sup>tc</sup> &lt; 200 daN/m², = 1,2 khi ≥ 200 daN/m². Kho: tính theo thực tế. Bấm một dòng để chọn, rồi đưa p<sup>tt</sup> sang Tính thép sàn.') +
        '<div class="hang-nut" id="ttHtNut"></div>';
    }
    function nutHT() {
      var el = $('ttHtNut'); if (!el) return;
      if (!T.ht) { el.innerHTML = ''; return; }
      var a = T.ht.split('.'), x = HT[+a[0]][1][+a[1]], pt = x[1] * (x[1] < 200 ? 1.3 : 1.2) / 100;
      el.innerHTML = '<button class="btn pri" id="ttGuiP">Dùng pᵗᵗ = ' + f(pt, 2) + ' kN/m² cho Tính thép sàn</button>';
      $('ttGuiP').onclick = function () { S.ts.p = f(pt, 3); A.luu(); A.toast('Đã đặt pᵗᵗ = ' + f(pt, 3) + ' kN/m²'); A.moTrang('tinhsan'); };
    }

    function veHS() {
      return '<h4 class="tieu">Hệ số độ tin cậy về tải trọng γ<sub>f</sub></h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Tải trọng</th><th>γ<sub>f</sub></th></tr></thead><tbody>' +
        [['Kết cấu thép', '1,05'], ['Bê tông khối lượng thể tích > 1600 kg/m³, bê tông cốt thép, gạch đá, gỗ', '1,1'],
          ['Bê tông ≤ 1600 kg/m³, vật liệu ngăn cách, lớp trát, hoàn thiện — làm sẵn ở nhà máy', '1,2'], ['Như trên — làm tại công trường', '1,3'],
          ['Đất nguyên thổ', '1,1'], ['Đất đắp', '1,15'], ['Hoạt tải phân bố đều trên sàn, p<sup>tc</sup> &lt; 200 daN/m²', '1,3'], ['Hoạt tải phân bố đều trên sàn, p<sup>tc</sup> ≥ 200 daN/m²', '1,2'], ['Tải trọng gió', '1,2']
        ].map(function (x) { return '<tr><td class="ten trai">' + x[0] + '</td><td class="num"><b>' + x[1] + '</b></td></tr>'; }).join('') + '</tbody></table></div>' +
        ghi('TCVN 2737:1995 (mục 3.2, 4.3.3, 6.3). Khi khối lượng kết cấu làm giảm nguy hiểm (kiểm tra lật, trượt…) lấy γ<sub>f</sub> = 0,9.') +
        '<h4 class="tieu">Hệ số tổ hợp</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Tổ hợp</th><th>Hệ số cho tải tạm thời</th></tr></thead><tbody>' +
        '<tr><td class="ten trai">Tổ hợp cơ bản 1: thường xuyên + 1 tải tạm thời</td><td class="num"><b>1,0</b></td></tr>' +
        '<tr><td class="ten trai">Tổ hợp cơ bản 2: thường xuyên + ≥ 2 tải tạm thời</td><td class="num"><b>0,9</b></td></tr>' +
        '<tr><td class="ten trai">Tổ hợp đặc biệt: thường xuyên + tạm thời + 1 tải đặc biệt</td><td class="num"><b>0,8</b> (dài hạn 0,95)</td></tr></tbody></table></div>' +
        ghi('TCVN 2737:1995 mục 2.4.');
    }

    function gioKq() {
      var G = T.gio, w0 = W0[G.vung] || 95, z = so(G.z), c = so(G.c), k = z > 0 ? kz(G.dh, z) : null;
      var W = k != null && c != null ? w0 * k * c : null;
      return '<div class="kqo"><span>W<sub>0</sub> vùng ' + G.vung + '</span><b>' + w0 + ' daN/m²</b><small>' + f(w0 / 100, 2) + ' kN/m²</small></div>' +
        '<div class="kqo"><span>k(z) địa hình ' + G.dh + '</span><b>' + (k == null ? '—' : f(k, 3)) + '</b><small>nội suy theo z</small></div>' +
        '<div class="kqo"><span>W tiêu chuẩn</span><b>' + (W == null ? '—' : f(W, 1) + ' daN/m²') + '</b><small>' + (W == null ? '' : f(W / 100, 3) + ' kN/m²') + '</small></div>' +
        '<div class="kqo"><span>W tính toán (γ<sub>f</sub> = 1,2)</span><b>' + (W == null ? '—' : f(W * 1.2, 1) + ' daN/m²') + '</b><small>' + (W == null ? '' : f(W * 1.2 / 100, 3) + ' kN/m²') + '</small></div>';
    }
    function veGio() {
      var G = T.gio;
      var vung = Object.keys(W0).map(function (v) { return '<button class="chip' + (v === G.vung ? ' on' : '') + '" data-vung="' + v + '">' + v + '</button>'; }).join('');
      var dh = ['A', 'B', 'C'].map(function (d) { return '<button class="chip' + (d === G.dh ? ' on' : '') + '" data-dh="' + d + '">Địa hình ' + d + '</button>'; }).join('');
      return '<div class="tt-2"><div>' +
        '<h4 class="tieu">Áp lực gió W<sub>0</sub> theo vùng</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Vùng</th><th>I</th><th>II</th><th>III</th><th>IV</th><th>V</th></tr></thead><tbody>' +
        '<tr><td class="ten">W<sub>0</sub> daN/m²</td><td>65</td><td>95</td><td>125</td><td>155</td><td>185</td></tr>' +
        '<tr><td class="ten">Vùng A</td><td>55</td><td>83</td><td>110</td><td>—</td><td>—</td></tr></tbody></table></div>' +
        ghi('TCVN 2737:1995 Bảng 4. Vùng chịu ảnh hưởng gió bão yếu (A) lấy giảm. Phân vùng theo địa danh: QCVN 02:2022/BXD.') +
        '<h4 class="tieu">Hệ số k(z) theo độ cao và dạng địa hình</h4><div class="khung-bang" style="max-height:none"><table class="bang tra tt-b kz"><thead><tr><th>z (m)</th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>' +
        KZ_Z.map(function (zz, i) { return '<tr><td class="ten">' + zz + '</td><td>' + KZ.A[i].toFixed(2) + '</td><td>' + KZ.B[i].toFixed(2) + '</td><td>' + KZ.C[i].toFixed(2) + '</td></tr>'; }).join('') +
        '</tbody></table></div>' + ghi('TCVN 2737:1995 Bảng 5 (trích). ' + ['A', 'B', 'C'].map(function (d) { return '<b>' + d + '</b>: ' + DIA_HINH[d]; }).join(' · ')) +
        '</div><div><h4 class="tieu">Tính nhanh thành phần tĩnh W = W<sub>0</sub>·k(z)·c</h4>' +
        '<div class="chips" id="ttVung">' + vung + '</div><div class="chips" id="ttDh" style="margin-top:8px">' + dh + '</div>' +
        '<div class="nhap" style="margin-top:12px"><div class="o"><label for="ttZ">Độ cao z (m)</label><input id="ttZ" inputmode="decimal" value="' + esc(G.z) + '"></div>' +
        '<div class="o"><label for="ttC">Hệ số khí động c</label><input id="ttC" inputmode="decimal" value="' + esc(G.c) + '"></div></div>' +
        '<div class="goi">c = +0,8 mặt đón gió, −0,6 mặt hút gió (nhà chữ nhật thông thường).</div>' +
        '<div class="nl-kq" style="margin-top:12px" id="ttGioKq">' + gioKq() + '</div>' + ghi('Chỉ thành phần tĩnh. Nhà cao trên 40 m hoặc kết cấu mềm cần thêm thành phần động.') + '</div></div>';
    }

    function veHQ() {
      return '<div class="khung-bang" style="max-height:none"><table class="bang tra tt-b"><thead><tr><th>Cấp hậu quả</th><th>Mô tả</th><th>γ<sub>n</sub> tối thiểu</th></tr></thead><tbody>' +
        '<tr><td class="ten">Cao (KS-3)</td><td class="trai">Công trình có ý nghĩa đặc biệt, hư hỏng gây hậu quả rất nghiêm trọng về người, kinh tế, xã hội, môi trường</td><td class="num"><b>1,1</b></td></tr>' +
        '<tr><td class="ten">Bình thường (KS-2)</td><td class="trai">Các công trình còn lại (nhà ở, công trình công cộng, công nghiệp thông thường)</td><td class="num"><b>1,0</b></td></tr>' +
        '<tr><td class="ten">Thấp (KS-1)</td><td class="trai">Công trình tạm, phụ trợ, hư hỏng gây hậu quả nhỏ</td><td class="num"><b>0,8</b></td></tr></tbody></table></div>' +
        ghi('Theo nguyên tắc GOST 27751 / SP 20.13330 mà TCVN 2737:2023 tham chiếu: hiệu ứng tải trọng nhân với γ<sub>n</sub>. Xác định cấp hậu quả theo quy định hiện hành cho từng công trình.') +
        '<div class="ghi canh"><b>Lưu ý:</b> mục này là bảng tóm tắt để tra nhanh — khi lập hồ sơ cần đối chiếu đúng điều khoản của tiêu chuẩn đang áp dụng (TCVN 2737:2023 / QCVN).</div>';
    }

    function ve() {
      [].forEach.call($('ttTab').children, function (c) { c.classList.toggle('on', c.dataset.t === T.tab); });
      var h = { vl: veVL, ht: veHT, hs: veHS, gio: veGio, hq: veHQ }[T.tab] || veVL;
      $('ttNoi').innerHTML = h();
      if (T.tab === 'vl') tinhLop();
      if (T.tab === 'ht') nutHT();
      A.bao(T.tab === 'ht' ? 'Bấm một dòng để chọn hoạt tải.' : T.tab === 'vl' ? 'Chọn vật liệu, nhập chiều dày từng lớp để có tĩnh tải sàn.' : '');
    }
    // sự kiện (uỷ quyền trên #ttNoi, vẽ lại không mất)
    $('ttNoi').addEventListener('input', function (e) {
      var el = e.target;
      if (el.closest('.lop')) {
        if (el.value.indexOf(',') >= 0) el.value = el.value.replace(/,/g, '.');
        var i = +el.closest('.lop').dataset.i; T.lop[i][el.dataset.k] = el.value; A.danhDau(el); A.luu(); tinhLop(); return;
      }
      if (el.id === 'ttZ' || el.id === 'ttC') {
        if (el.value.indexOf(',') >= 0) el.value = el.value.replace(/,/g, '.');
        T.gio[el.id === 'ttZ' ? 'z' : 'c'] = el.value; A.luu();
        A.danhDau(el); $('ttGioKq').innerHTML = gioKq();
      }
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
      if (t.closest('#ttThemLop')) { T.lop.push({ vl: 8, d: '20', n: '1.3' }); A.luu(); ve(); return; }
      var x = t.closest('.xoa-lop'); if (x) { T.lop.splice(+x.closest('.lop').dataset.i, 1); A.luu(); ve(); return; }
      var v = t.closest('[data-vung]'); if (v) { T.gio.vung = v.dataset.vung; A.luu(); ve(); return; }
      var d = t.closest('[data-dh]'); if (d) { T.gio.dh = d.dataset.dh; A.luu(); ve(); return; }
      var r = t.closest('tr[data-ht]'); if (r) { T.ht = r.dataset.ht; A.luu(); ve(); return; }
      var r2 = t.closest('tr[data-vl]'); if (r2) { var m = TLR[+r2.dataset.vl]; A.chep(m[0] + ': γ = ' + m[1] + ' kN/m³, γf = ' + m[2], m[0]); }
    });
    ve();
    return { ve: ve };
  }

  window.TRA_TT = { dungGioiHan: dungGioiHan, dungTaiTrong: dungTaiTrong, kz: kz, vongTM: vongTM, vong2012: vong2012, HT: HT, TLR: TLR, W0: W0 };
})();
