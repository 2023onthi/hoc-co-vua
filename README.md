# Phiêu lưu cờ vua

Ứng dụng học cờ vua cho gia đình: bài học từng bước có giọng đọc tiếng Việt, câu đố theo chủ đề, đánh với máy có tính điểm Elo. Chạy hoàn toàn trên trình duyệt, không có máy chủ, không thu thập dữ liệu. Tiến độ lưu trên từng máy; chuyển máy bằng mã sao lưu trong phần "Dành cho người lớn".

Mở bằng Chrome trên điện thoại, chọn menu ba chấm, "Thêm vào Màn hình chính" để dùng như một ứng dụng.

## Giấy phép

Toàn bộ ứng dụng phát hành theo GPL-3.0 (file LICENSE), vì có kèm máy đánh cờ Stockfish theo GPL-3.0.

Thành phần bên thứ ba:

- Stockfish.js 17.1, bản lite một luồng (máy đánh cờ): GPL-3.0. Xem engine/COPYING-stockfish.txt. Mã nguồn: github.com/nmrugg/stockfish.js và github.com/official-stockfish/Stockfish.
- chess.js (luật cờ): BSD-2-Clause. Xem vendor/LICENSE-chess.js.txt.
- Hình quân cờ bộ "cburnett" của Colin M.L. Burnett (qua gói Chessground của Lichess): GPLv2 trở lên.

Nội dung bài học do tác giả ứng dụng tự soạn. Câu đố do ứng dụng tự tạo bằng chương trình và kiểm tra lời giải bằng Stockfish; không lấy từ sách hay cơ sở dữ liệu câu đố nào.
