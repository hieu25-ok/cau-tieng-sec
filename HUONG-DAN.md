# Čau (tiếng Séc và tiếng Anh): bản cài trên iPhone

## 1. Đưa lên GitHub Pages (miễn phí, làm một lần)

Tạo repo mới, công khai, để trống, tên `cau-tieng-sec`. Rồi chạy trong thư mục này:

```bash
git init -b main
git add .
git commit -m "Čau tiếng Séc"
git remote add origin https://github.com/TEN-CUA-BAN/cau-tieng-sec.git
git push -u origin main
```

Trên GitHub: Settings > Pages > Source: Deploy from a branch > `main`, `/ (root)` > Save.
Sau một hai phút, app có ở `https://TEN-CUA-BAN.github.io/cau-tieng-sec/`

## 2. Cài lên iPhone

1. Mở địa chỉ đó bằng Safari.
2. Bấm nút Chia sẻ (ô vuông có mũi tên lên), chọn "Thêm vào MH chính", bấm Thêm.
3. Mở app từ biểu tượng tàu điện, giữ mạng đến khi thấy "Đã tải xong" (khoảng 25 MB cho cả hai khoá, nên dùng wifi).

Hãy cài trước rồi mới học: Safari và app trên màn hình chính lưu tiến độ riêng.

## Tệp chính

- `index.html`, `app.js`, `core.js`, `scenes.js`: giao diện và logic
- `courses.js`: phần khác nhau giữa hai khoá
- `data/`: nội dung tiếng Séc, `data/en/`: nội dung tiếng Anh (JSON)
- `audio/`: âm thanh, mỗi gói nối nhiều câu, vị trí từng câu nằm trong `audio.json` của từng khoá
- `sw.js`: lưu app để chạy ngoại tuyến. Sửa bất kỳ tệp nào thì đổi mã ở dòng `const V`, nếu không iPhone vẫn dùng bản cũ.
