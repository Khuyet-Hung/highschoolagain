# Huy — bộ sprite đã làm sạch alpha

## Tệp sử dụng

Sáu PNG RGBA 1024 × 1536, giữ nguyên khung hình và màu từ nguồn đã duyệt:

| Biểu cảm | Tệp |
|---|---|
| Cơ bản | [huy-sprite-neutral-v001.png](huy-sprite-neutral-v001.png) |
| Vui | [huy-sprite-happy-v001.png](huy-sprite-happy-v001.png) |
| Cười, miệng nhỏ và hai hàm răng khép | [huy-sprite-laugh-v002.png](huy-sprite-laugh-v002.png) |
| Ngạc nhiên | [huy-sprite-surprised-v001.png](huy-sprite-surprised-v001.png) |
| Buồn | [huy-sprite-sad-v001.png](huy-sprite-sad-v001.png) |
| Khó chịu | [huy-sprite-annoyed-v001.png](huy-sprite-annoyed-v001.png) |

Các biểu cảm nguồn đã được người dùng duyệt. Người dùng cho phép làm sạch nền bằng script chỉ xử lý alpha, giữ nguyên màu và nét vẽ. Đây là các bản hậu kỳ kỹ thuật để dùng thay ảnh nguồn có quầng; nguồn lưu tại `../archive/sources/` và không bị ghi đè. Tại thời điểm xử lý alpha, bộ ảnh chưa được tích hợp hoặc kiểm tra trong engine game; tình trạng sử dụng hiện tại ghi ở phần cuối.

## Phương pháp

Script: `art/tools/clean-huy-alpha.ps1` tính từ gốc dự án, sử dụng PowerShell và System.Drawing, không gọi API hoặc tạo lại hình bằng AI.

Giữ nguyên RGB của mọi pixel và alpha của vùng có alpha từ 240 trở lên. Giữ alpha gốc của pixel thấp hơn nếu nằm sát vùng đó trong lân cận một pixel (8 hướng), nhằm duy trì mép khử răng cưa. Đặt alpha bằng 0 ở phần mờ khuếch tán còn lại. Không đổi khuôn mặt, tư thế, nếp áo, ánh sáng, kích thước hoặc vị trí. Phương pháp được chọn cho bộ sprite có thân gần như đặc và quầng alpha thấp này; không mặc định áp dụng cho tóc bán trong suốt, khói hoặc vật liệu trong suốt của tài nguyên khác.

## Kiểm tra

- Đọc lại từng PNG đã lưu và đối chiếu toàn bộ pixel: RGB không đổi, alpha vùng lõi không đổi, alpha xuất đúng kết quả xử lý.
- Kích thước của cả sáu ảnh giữ nguyên 1024 × 1536.
- Điểm nền góc (0, 0) và điểm trống giữa tay/thân (300, 1000) có alpha 0 ở cả sáu ảnh.
- Đối chiếu SHA256 xác nhận không thay đổi ảnh nguồn; số pixel được làm sạch và hash đầu ra trong [verification.json](verification.json).
- Đã xem [ảnh kiểm tra nền sáng/tối](../checks/preview-light-dark.png): sáu ảnh trên nền kem sáng và xanh xám tối, không còn quầng rộng thấy được. Preview được lưu trữ riêng, không phải sprite để tích hợp.

Sau khi sắp xếp thư mục, bộ hiện hành nằm trực tiếp trong `art/characters/huy/sprites/`; ảnh và hash kiểm tra không thay đổi. Sprite cơ bản đang dùng trong cảnh thử `src/dev/fixtures/sceneFixture.ts`; các kết quả kiểm tra alpha ở trên là kết quả đã lưu trước khi sắp xếp.

Script mặc định đọc ảnh từ `art/characters/huy/archive/sources/`, ghi bộ tái tạo vào `art/characters/huy/sprites/<OutputName>/` và ảnh kiểm tra vào `art/characters/huy/checks/`. Lệnh tái tạo từ gốc dự án (dùng tên thư mục đầu ra mới để tránh ghi đè):

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File art/tools/clean-huy-alpha.ps1 -OutputName alpha-clean-v002
```

ExecutionPolicy chỉ áp dụng cho tiến trình chạy script; không thay đổi cấu hình máy. Chưa chạy lệnh tạo v002.
