---
name: dung-video
description: Dựng video hoàn chỉnh từ footage thô hoặc từ ý tưởng - cắt khoảng lặng, phụ đề tiếng Việt, nhạc nền, motion graphic, xuất MP4 cho TikTok/Reels/Shorts. Dùng khi người dùng muốn dựng, cắt, sửa video, thêm phụ đề, phân tích video tham chiếu, hoặc nói "dựng video", "làm reel", "edit clip".
---

# Dựng video

Trả lời bằng tiếng Việt, lời thường. Người dùng không cần biết lệnh.

## Thư mục

Tạo khi cần, ở gốc dự án (đã có trong `.gitignore`, không commit media):

- `AI Video Editor/Raw Footage/` footage gốc, không bao giờ ghi đè
- `AI Video Editor/References/` video tham chiếu
- `AI Video Editor/Exports/` thành phẩm
- `AI Video Editor/brand-sheet.md` gu của người dùng (file này nên commit)

Phiên cloud là tạm thời: gửi file thành phẩm cho người dùng ngay khi xong.

## Công cụ

| Việc | Công cụ |
| --- | --- |
| Cắt lặng, phụ đề, nhạc, chuẩn âm lượng | `scripts/dung.py` (dùng FFmpeg, auto-editor, faster-whisper) |
| Motion graphic bằng HTML | `hyperframes` (skill `hyperframes` nếu có) |
| Video bằng React, nhiều cảnh, theo dữ liệu | Remotion: `npx create-video@latest --yes --blank --no-tailwind <tên>` |
| Tải video tham chiếu | `yt-dlp` |
| Mổ xẻ video mẫu từng cảnh: quay thật, AI hay code, nhịp cắt, âm thanh | skill `rea-video` |
| Chép lại chuyển động của web, GIF, 3D thành code | skill `reanimate` |
| Làm trọn gói từ một câu ý tưởng | OpenMontage ở `/opt/OpenMontage`: đọc `AGENT_GUIDE.md` rồi làm trong thư mục đó, chép thành phẩm về `Exports` |

Thiếu công cụ thì chạy `bash .claude/skills/dung-video/scripts/setup.sh`.
OpenMontage có nhiều nguồn trả phí cần API key: mặc định chỉ dùng nguồn miễn phí, hỏi trước khi dùng thứ tốn tiền.
Render Remotion trên cloud: thêm `--browser-executable=/opt/pw-browsers/chromium_headless_shell`.

## Bước 1: Học gu

Xin 3-5 link video người dùng thích. Với mỗi video: tải về `References`, lấy lời thoại
(phụ đề sẵn có hoặc `dung.py --chi-phu-de`), trích khung hình bằng FFmpeg rồi **xem** khung hình.
Ghi vào `brand-sheet.md`: màu, font, kiểu phụ đề, nhịp cắt, kiểu mở đầu 3 giây, nhạc, bố cục.
**Lấy cảm hứng, không sao chép**: không dùng lại hình, nhạc, câu chữ, logo hay nhân vật của họ.

## Bước 2: Dựng

```bash
/opt/video-tools/bin/python .claude/skills/dung-video/scripts/dung.py \
  "AI Video Editor/Raw Footage/clip.mp4" "AI Video Editor/Exports/clip.mp4" \
  --nhac nhac.mp3 --mau 3B6FE0
```

`--doc` ép khung 9:16, `--giu-lang` không cắt lặng, `--srt file.srt` dùng phụ đề đã sửa tay,
`--model small` nhanh hơn nhưng kém chính xác hơn mặc định `large-v3-turbo`.

Script để lại file `.srt` cạnh thành phẩm. **Đọc lại và sửa** tên riêng, số tiền, thuật ngữ
(Whisper hay nghe sai "Claude" thành "close"), rồi chạy lại với `--srt` và `--giu-lang`
trên bản đã cắt `*.cat.mp4`.

Chỉ dùng nhạc người dùng đưa hoặc nhạc có giấy phép rõ ràng.

## Bước 3: Kiểm tra trước khi giao

Trích vài khung hình và xem: chữ có dấu đúng, không tràn mép, không che mặt.
Dùng `ffprobe` xem thời lượng, kích thước, có tiếng. Rồi mới gửi file.

## Bước 4: Sửa theo lời thường

"Hook to hơn", "nhanh hơn" thì sửa đúng chỗ đó và xuất lại. Gu mới thì ghi vào `brand-sheet.md`.
