# thangnct — Góc Làm Việc Thời Bao Cấp (2.5D SVG)

Website cá nhân tương tác của **thangnct**: một căn phòng khu tập thể Hà Nội thời bao cấp, **vẽ hoàn toàn bằng code (SVG + CSS)** với hiệu ứng chiều sâu 2.5D, ánh sáng động theo thời tiết & thời gian trong ngày, cùng hiệu ứng phóng cận cảnh như game phiêu lưu point-and-click.

## Các món đồ tương tác trong phòng 204
- **Tivi đen trắng Neptun:** Phóng cận cảnh vào màn hình CRT đơn sắc, vặn núm xoay kênh (kèm nhiễu tuyết tĩnh điện & âm thanh) để duyệt các sản phẩm + thả tim.
- **Sổ tay giấy ô ly & lọ mực Cửu Long:** Mở trang sách lật 3D đọc lý lịch trích ngang, triết lý làm nghề, kỹ năng & quá trình công tác.
- **Đài đèn gỗ Rigonda:** Bấm phím cơ màu ngà bật nhạc Lofi 3 kênh + tiếng mưa rả rích (Web Audio API, không cần file MP3 ngoài), mắt thần xanh lục nhấp nháy & phiếu phát thanh mục **Now**.
- **Điện thoại quay số Bakelite đen:** Quay số trực tiếp trên đĩa quay cơ học để nối máy tới **Facebook, Instagram, TikTok, GitHub, X** và copy **Email**.
- **Phích Rạng Đông & bộ trà Bát Tràng:** Rót trà nóng (+1 kèm tiếng rót nước) và gửi phiếu lưu bút (hỗ trợ realtime Firebase / tự động lưu cục bộ).
- **Lịch bloc đỏ treo tường:** Hiển thị giờ thực tế, Dương lịch + **Âm lịch Việt Nam (Can Chi)**, bấm xé tờ lịch rơi theo trọng lực.
- **Cửa sổ chớp xanh & song sắt:** Bảng phấn xanh khí tượng lấy dữ liệu thời tiết thật (Open-Meteo) cho Hà Nội, TP.HCM, Đà Nẵng, Huế + đổi buổi *Hoàng hôn / Mưa phùn / Đêm*.
- **Đèn bàn chụp sắt tráng men xanh & Đồng hồ quả lắc:** Bấm công tắc bật/tắt ánh sáng vàng ấm phủ mặt bàn; bấm đồng hồ nghe 2 tiếng chuông đồng điểm giờ.

## Tùy chỉnh thông tin & sản phẩm
Chỉnh trực tiếp trong file duy nhất `src/data/content.ts` (tên, giới thiệu, danh sách sản phẩm `PRODUCTS`, liên kết mạng xã hội `SOCIAL_LINKS`).

## Chạy thử ở máy (Local)
```bash
npm install
npm run dev
```

## Đẩy lên Firebase Hosting
1. Tạo project tại [Firebase Console](https://console.firebase.google.com/).
2. Cập nhật project ID trong `.firebaserc` (và tùy chọn tạo `.env` từ `.env.example` để bật Firebase Realtime Database cho tim & lưu bút).
3. Build và deploy:
```bash
npm run build
npx firebase-tools login
npx firebase-tools deploy --only hosting
```
