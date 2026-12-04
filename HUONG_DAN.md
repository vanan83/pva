# Trang PVA SOFTWARE — hướng dẫn

Trang tĩnh, không thư viện, cả trang ~60 KB (trang Google Sites cũ ~20 MB ảnh).

| Tệp | Vai trò |
|---|---|
| `index.html` | Nội dung trang (được tạo tự động từ `build.py`) |
| `styles.css` | Giao diện xanh nước biển, banner vẽ bằng CSS |
| `app.js` | Chuyển tab, tìm kiếm / lọc nhóm, trình xem PDF |
| `logo.svg` | Logo PVA (vector, dùng được cho phần mềm, danh thiếp…) |
| `favicon.png` | Biểu tượng trang (bản ảnh của logo) |
| `build.py` | Dữ liệu phần mềm + TCVN → dựng lại `index.html` |
| `logos/` | Logo từng phần mềm (`pm1.webp`, `f1.webp`… 256px) |
| `apps-script/Code.gs` | Máy chủ quản trị TCVN (Google Sheet + Apps Script) – **không** cần đưa lên GitHub |

## Đưa lên GitHub Pages
1. github.com › **New repository** › tên `pva` › Public › Create.
2. **Add file › Upload files** › kéo 5 tệp `index.html`, `styles.css`, `app.js`, `logo.svg`, `favicon.png` và cả thư mục `logos` (logo từng phần mềm, `pm1.webp`…) › Commit.
3. **Settings › Pages** › Source: *Deploy from a branch* › Branch `main` / `(root)` › Save.
4. Vài phút sau trang chạy ở `https://vanan83.github.io/pva/`.

## Tên miền pva.edu.vn (đã cài 30/11/2026)
- Trang chạy ở `https://pva.edu.vn`; `www.pva.edu.vn` và `vanan83.github.io/pva` tự chuyển về đó.
- DNS ở Mắt Bão: `@` loại **A** = 185.199.108.153 / .109.153 / .110.153 / .111.153 (một bản ghi, 4 giá trị — dùng "Thêm giá trị vào bản ghi này"); `www` loại **CNAME** = `vanan83.github.io`. Giữ nguyên 2 bản ghi `diemdanh` (app Điểm danh) và NS. Không dùng lại kiểu FRAME/chuyển hướng URL.
- Repo `pva` › Settings › Pages: Custom domain `pva.edu.vn`, tick **Enforce HTTPS**.
- **Không xoá tệp `CNAME`** trong repo (khi tải tệp mới lên chỉ cần ghi đè các tệp web, tệp CNAME để yên). Mất tệp này là tên miền ngừng chạy.

## Thêm / sửa phần mềm
Mở `build.py`, sửa danh sách `SOFT` (mã, tên, nhóm, mô tả, link video, link Drive) hoặc `TCVN` (số hiệu, tên, ID file Drive), rồi chạy:
```
python build.py . . 2026.11.11
```
(số cuối = ngày cập nhật, hiện ở chân trang) › tải lại `index.html` lên GitHub.
File PDF tiêu chuẩn trên Drive phải để chia sẻ **"Bất kỳ ai có đường liên kết"** thì mới đọc online / tải được.

## Quản trị danh sách TCVN ngay trên trang (không cần sửa code)
Danh sách tiêu chuẩn nằm trong Google Sheet; trang web tự đọc mỗi lần mở. Thêm / sửa / xoá ở `…/pva/#quan-tri`
(hoặc bấm chữ **Quản trị** nhỏ cuối khung Liên hệ). Danh sách `TCVN` trong `build.py` chỉ còn là bản dự phòng khi máy chủ lỗi.

**Cài một lần:**
1. Google Drive › Mới › **Google Trang tính** › đặt tên vd `PVA - Quản trị TCVN`.
2. Trong trang tính: **Tiện ích mở rộng › Apps Script** › xoá hết mã mẫu › dán toàn bộ `apps-script/Code.gs` › Lưu.
3. Chọn hàm **setupPVA** › **Chạy** › cấp quyền: chọn đúng tài khoản sở hữu Sheet › màn hình "Google chưa xác minh ứng dụng này" bấm **Nâng cao › Đi tới … (không an toàn)** › tick **Chọn tất cả** › Tiếp tục. Sheet `TCVN` được tạo sẵn 3 tiêu chuẩn hiện có.
   Báo "Access is denied": trình duyệt đang đăng nhập nhiều tài khoản Google – mở **cửa sổ ẩn danh**, chỉ đăng nhập tài khoản sở hữu Sheet rồi làm lại.
4. **Triển khai › Tùy chọn triển khai mới › Ứng dụng web** › Thực thi với tư cách: **Tôi** › Người có quyền truy cập: **Bất kỳ ai** › Triển khai › chép link `…/exec`.
5. Mở link `…/exec` trên trình duyệt: thấy `{"ok":true,"app":"PVA SOFTWARE",…}` là được.
6. Mở `app.js`, dán link vào dòng `const API = '';` (giữa 2 dấu nháy) › tải `app.js` lên GitHub.
7. Vào `…/pva/#quan-tri` › đăng nhập **admin / 123456** › app bắt đổi mật khẩu ngay lần đầu.

**Thêm tiêu chuẩn:** dán link file PDF trên Drive, nhập Số hiệu (dòng 1) và Tên / mô tả (dòng 2), chọn biểu tượng › **Thêm vào trang**.
Nếu file chưa chia sẻ công khai, app vẫn lưu nhưng báo ⚠ để bạn vào Drive đổi chia sẻ.

**Quên mật khẩu:** mở Apps Script › chọn hàm **resetAdminPassword** › Chạy › mật khẩu về `123456` (đăng nhập lại sẽ bắt đổi).
**Sửa `Code.gs` sau này:** Triển khai › Quản lý các lượt triển khai › ✏️ › Phiên bản mới (giữ nguyên link `/exec`).

## Nhận xét phụ huynh (trang Lớp toán)
- Quản trị: **https://pva.edu.vn/lop-toan/0848355888** › đăng nhập tài khoản quản trị TCVN (admin / mật khẩu đã đổi) › Thêm / Sửa / Ẩn / Xoá / ↑↓.
- Dải "Phụ huynh nói về lớp" nằm ngay dưới hàng nút đầu trang, hiện các nhận xét đang bật theo đúng thứ tự; không còn nhận xét nào bật thì dải tự ẩn. Sửa xong khoảng 1 phút web cập nhật (máy chủ giữ bản đệm tối đa 10 phút nếu sửa thẳng trong Sheet).
- Dữ liệu ở sheet `NhanXet` của Google Sheet quản trị (tự tạo lần đầu, kèm 2 đánh giá Google đầu tiên).
- Cần `apps-script/Code.gs` bản 2026.12.04 trở lên (dán đè › Triển khai › Quản lý › ✏️ › Phiên bản mới).
