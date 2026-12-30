# Trần Ngọc An · Lionel Tran

Portfolio React + Vite với chân dung tương tác, giao diện sáng và tối, cùng nội dung tiếng Việt và tiếng Anh. Trình duyệt chọn ngôn ngữ ban đầu. Âm thanh mặc định tắt.

## Chạy thử

Dùng Node.js 22.12+ hoặc 24 và npm.

```sh
npm ci
npm run dev -- --port 3000
```

Mở http://localhost:3000/. Sửa giới thiệu và điều hướng trong `main.jsx`, kinh nghiệm, dự án và bài viết trong `data.js`, bố cục trong `style.css`.

## Tương tác

- Di chuột hoặc kéo ngang trên ảnh để đổi hướng nhìn. Giữ yên trên ảnh hơn 330 ms để An nhìn thẳng. Khi thả, ánh mắt tiếp tục theo chuột.
- Chạm vào từng mắt để An nháy mắt tương ứng. Chạm các vị trí khác để An cười. Có thể nhấn Tab để chọn chân dung rồi dùng ←, →, Enter hoặc Space.
- Khi trang mở, An mỉm cười. Khi để yên, chân dung chớp mắt sau khoảng 3,6–4,7 giây và cười vào mỗi lần thứ ba. Hiệu ứng tự dừng khi cuộn qua ảnh hoặc chuyển tab.
- Với tùy chọn giảm chuyển động, chân dung chỉ thay đổi biểu cảm khi được bấm.

### Chỉnh chân dung

Trang phát 61 khung WebP trong suốt 720 × 720, có thể chạy khi tắt WebGL. Các khung nháy mắt chỉ tải khi cần. Chỉnh độ nhạy, thời gian và vùng chạm mắt trong `portrait/sequence.js`. Trạng thái chuột, bàn phím, cảm ứng và hẹn giờ nằm trong `portrait/Portrait.jsx`.

Thay trực tiếp các ảnh trong `portrait/frames/` bằng ảnh cùng kích thước và vị trí khuôn mặt, giữ nguyên tên ba chữ số. Ảnh 000 là tư thế nghỉ, 153 là nụ cười, 204 và 214 là hai bên nháy mắt.

Mã dựng trước các khung bằng Three.js ở `portrait/render/`. Nếu muốn dựng lại, cung cấp ảnh nguồn riêng `portrait/render/expressions.png`, kích thước 1774 × 887, nửa trái mỉm môi và nửa phải cười, chỉnh các mốc khuôn mặt trong `model.js` rồi chạy `npm run frames`. Thao tác này ghi đè bộ WebP. Ảnh nguồn được loại khỏi Git. Build thường dùng thẳng các khung đã có.

## Cấu hình liên hệ và CV

Mặc định trên GitHub, nút thứ hai dẫn đến kinh nghiệm. Phần liên hệ và liên kết tải CV chỉ xuất hiện khi đã có dữ liệu. Các tên biến sau là tùy chọn.

| Biến | Mục đích |
| --- | --- |
| VITE_CONTACT_EMAIL | Hiện liên hệ và mở thư nháp qua mailto |
| VITE_FACEBOOK_URL, VITE_ZALO_URL | Liên kết trong mục liên hệ |
| VITE_CV_VI, VITE_CV_EN | URL của từng bản CV |

Dùng `.env.development.local` khi chạy máy cá nhân hoặc `.env.offline.local` cho bản HTML độc lập. Mọi giá trị VITE_ đều có thể đọc được trong mã gửi tới trình duyệt. Chỉ đặt giá trị được phép công khai khi cấu hình trên Vercel. Không đưa token vào biến VITE_.

## Đóng gói

- `npm run build` tạo `dist/`. Vercel dùng `vercel.json` để phục vụ các tệp tĩnh và chuyển đường dẫn lạ về trang 404 của React. Bản thử nghiệm có chỉ thị noindex. Bất kỳ ai có link vẫn có thể xem nếu không bật bảo vệ truy cập.
- `npm run offline` tạo `../An-Interactive.html` với mã, phông chữ và ảnh. Đặt tên khác bằng `npm run offline -- ./An.html`. Bản này nhúng cả `private/Tran-Ngoc-An-VI.pdf` và `private/Tran-Ngoc-An-EN.pdf` nếu có. Kiểm tra dữ liệu cá nhân trước khi chia sẻ.
- `npm run assets` khi máy chủ ở cổng 3000 sẽ tạo lại hai CV trong `private/` và ảnh xem trước `public/cover.jpg`.

## Kiểm thử

Dùng Chromium hệ thống qua `CHROMIUM_PATH` hoặc cài bằng `npx playwright install chromium`. Chạy `npm test` để kiểm tra bản độc lập khi chặn mạng, WebGL và localStorage. Chạy `npm run test:portrait` cho máy chủ ở cổng 3000. Có thể chỉ định địa chỉ khác bằng biến `TEST_URL` có dấu / ở cuối.
