# Phương Anh — thử ổn định biểu cảm cười v002

- Trạng thái: bản thử một biểu cảm, chờ người dùng đánh giá; chưa áp dụng cho cả bộ.
- Ảnh: `phuong-anh-sprite-laugh-trial-v002.png`; bản cơ bản đối chiếu `phuong-anh-sprite-neutral-trial-v002.png`.
- Nguồn: `../phuong-anh-sprite-neutral-v002.png` (thân/tóc/alpha) và `../phuong-anh-sprite-laugh-v001.png` (biểu cảm mặt), đều đã duyệt phần tương ứng.
- Phương pháp: PowerShell/System.Drawing, không tạo lại bằng AI. Script: `art/tools/trial-phuong-anh-stable.ps1`. Chỉ trộn RGB bên trong đa giác vùng mặt; mép chuyển tiếp smoothstep 12 pixel nằm trong đa giác. Không đổi vị trí, kích thước hoặc alpha. Không áp dụng cân màu tự động.
- Đa giác theo tọa độ nguồn 1024 × 1536: (432,199), (570,198), (609,221), (611,305), (580,365), (484,369), (422,333), (405,273).
- Kiểm tra đọc lại PNG: mọi pixel ngoài vùng mặt giống tuyệt đối sprite cơ bản ở cả bốn kênh; alpha toàn ảnh giống sprite cơ bản. 28054 pixel RGB trong mặt thay đổi. SHA256 xác nhận nguồn không đổi, chi tiết tại `verification.json`.
- Đã xem [ảnh kiểm tra nền sáng/tối](../../checks/preview-stable-trial-v002.png): trái là cơ bản nguồn, giữa là cười nguồn, phải là cười sau ghép. Hàng trên nền sáng, hàng dưới nền tối. Ở kích thước xem này không thấy đường ghép nổi bật hoặc quầng rộng; tóc và nếp áo được giữ từ cơ bản. Người dùng cần duyệt kết quả ghép; chưa thử trong engine.
- Thử trước tại [archive/stable-trial-v001/](../../archive/stable-trial-v001/) đã loại về kỹ thuật: ngưỡng alpha 240 với mép 2 pixel làm đứt tóc tơ. V002 bỏ hoàn toàn bước xóa alpha, bảo toàn tóc nguồn. Không dùng v001 làm tài nguyên chính thức.
- Không có nhu cầu xóa quầng rộng trên nguồn sau khi kiểm tra composite thật. Quầng trong ảnh hiển thị trước đây không chứng minh có nền màu trong alpha.
- Lệnh chạy dùng ExecutionPolicy Bypass chỉ cho tiến trình PowerShell đó, không đổi cấu hình máy. Script dừng nếu thư mục đầu ra đã tồn tại để tránh ghi đè.
