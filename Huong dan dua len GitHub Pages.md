# Đưa tool học cờ vua lên GitHub Pages

Làm trên máy tính riêng, trình duyệt Chrome hoặc Edge (điện thoại không tải được cả thư mục lên GitHub). Mất khoảng 10 phút.

## Trước khi làm, anh lưu ý

- Kho và trang GitHub Pages ở gói miễn phí là công khai: ai có link đều mở được tool và xem mã nguồn. Tên tài khoản GitHub của anh nằm trong link.
- Trong tool không có dữ liệu cá nhân nào. Tiến độ, hồ sơ, mã khóa chỉ lưu trên từng máy, không gửi lên GitHub.
- Mã khóa người lớn chỉ để bé không vào được phần cài đặt, không phải bảo mật.
- Kho công khai đã kèm mã nguồn và giấy phép GPL-3.0, đúng yêu cầu của Stockfish.

## Bước 1: tạo kho

1. Đăng nhập github.com, bấm dấu **+** ở góc trên bên phải, chọn **New repository**.
2. Ô Repository name gõ: `hoc-co-vua` (chữ thường, không dấu).
3. Chọn **Public**. Không tick thêm gì. Bấm **Create repository**.

## Bước 2: tải file lên

1. Tải file "Tool hoc co vua - ban GitHub Pages.zip" về máy và giải nén.
2. Trên trang kho vừa tạo, bấm dòng chữ **uploading an existing file**.
3. Mở thư mục "Ban GitHub Pages" vừa giải nén, bấm Ctrl+A để chọn hết, rồi kéo thả vào trang GitHub.
4. Chờ trang hiện đủ 41 file (file máy đánh cờ 7 MB lâu hơn các file khác), rồi bấm **Commit changes**.
5. Kiểm tra: ở trang kho, file `index.html` phải nằm ngay ngoài cùng, không nằm trong thư mục con. Nếu nằm trong thư mục con, xóa kho và làm lại, lần này kéo các file bên trong thư mục chứ không kéo cả thư mục.

Giới hạn của GitHub khi tải qua trình duyệt là 25 MB một file và 100 file một lần, bộ này nằm trong giới hạn.

## Bước 3: bật GitHub Pages

1. Trong kho, bấm **Settings**, rồi **Pages** ở cột bên trái.
2. Mục Build and deployment: Source chọn **Deploy from a branch**, Branch chọn **main** và **/ (root)**, bấm **Save**.
3. Chờ 1 đến 2 phút rồi tải lại trang Settings > Pages. Link hiện ở đầu trang, dạng `https://tên-tài-khoản.github.io/hoc-co-vua/`.

## Bước 4: cài lên điện thoại

1. Mở Chrome trên điện thoại, gõ link ở bước 3.
2. Bấm menu ba chấm, chọn **Thêm vào Màn hình chính** (hoặc **Cài đặt ứng dụng**).
3. Mở từ biểu tượng mới, vào hồ sơ người lớn, chọn **Kiểm tra máy** để thử giọng đọc và máy đánh cờ.

Sau lần mở đầu có mạng, tool vẫn mở được khi mất mạng.

## Bước 5: mang tiến độ cũ sang

1. Trên máy đang dùng trang Claude, vào **Dành cho người lớn**, mục Sao lưu và chuyển máy, bấm **Sao chép mã sao lưu**.
2. Gửi mã đó sang điện thoại mới (ví dụ nhắn cho chính mình).
3. Trên bản GitHub ở điện thoại mới, vào **Dành cho người lớn**, dán mã, bấm **Khôi phục từ mã**.

Khôi phục sẽ đưa mã khóa người lớn về mã lúc sao lưu. Mỗi máy lưu riêng: bé học trên máy nào thì tiến độ ở máy đó, muốn chuyển thì sao lưu và khôi phục lại như trên.

## Khi có bản mới

Em gửi bộ file mới, anh vào kho, bấm **Add file** > **Upload files**, kéo các file mới vào để ghi đè, bấm **Commit changes**. Điện thoại tự nhận bản mới ở lần mở thứ hai sau khi cập nhật.
