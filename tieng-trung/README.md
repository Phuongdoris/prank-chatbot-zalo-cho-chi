# Ada Kids tiếng Trung

App học tiếng Trung cho 3–5, 6–10 và 11–18 tuổi. Web tĩnh, không cần máy chủ: tải cả thư mục này lên Cloudflare Pages là chạy.

## Mở bán
1. Mở `cap-ma.html`, chép **khóa công khai** vào `khoaCongKhai` trong `config.js`. Sao lưu **khóa bí mật** ở nơi riêng tư, không đưa lên GitHub.
2. Điền ngân hàng và số Zalo trong `config.js`. Chuyển thử số tiền nhỏ bằng mã QR trước khi bán.
3. Phụ huynh chuyển khoản, gửi biên lai qua Zalo; bạn tạo mã trong `cap-ma.html` và gửi lại.

Giới hạn: tiền vào không tự mở khóa, một mã dùng được trên nhiều máy, tiến độ lưu trên từng máy. Nội dung khóa vẫn nằm trong file tải về nên người rành kỹ thuật có thể xem được.

## Thêm bài
Sửa `tools/noi_dung.py`, rồi chạy `build.py`, `thu_am.py`, `chon_ban.py`, `xuat.py` (cách dùng ghi ở đầu mỗi file). Thêm vào cuối danh sách để không lệch tiến độ của bé. Đổi tên `KHO` trong `sw.js` để máy cũ tải âm thanh mới.

Tranh vẽ (gấu Bông, nhân vật, phông cảnh, bản đồ) nằm trong `tranh.js`.

## Giấy phép tài nguyên
- Giọng đọc từ (`audio/`): Audio-CMN (CC BY-SA 4.0, 2015), Yue Tan, Chen Wang, Nicolas Vion, Hugo Pierre Lopez, https://github.com/hugolpz/audio-cmn. Đã cắt khoảng lặng, ghép vài từ, chỉnh âm lượng; bản cho lứa 3–10 tuổi được nâng thành giọng trẻ em. `tools/goc/` là bản thu trước khi nâng giọng.
- Câu và một số từ: MeloTTS (MIT), Kokoro (Apache-2.0). Lời tiếng Việt: Piper, VAIS-1000 (CC BY 4.0).
- Hình: Microsoft Fluent Emoji (MIT). Hanzi Writer (MIT); nét chữ: Make Me a Hanzi (`vendor/ARPHICPL.TXT`). QR: qrcode-generator (MIT).
