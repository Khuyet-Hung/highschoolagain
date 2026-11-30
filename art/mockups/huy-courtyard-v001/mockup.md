# Huy ở sân trường — bản thử bố cục 01

- Trạng thái: **đã được người dùng duyệt kết quả bối cảnh và bố cục** với xác nhận “kết quả ok”. Dùng làm mẫu tham chiếu cho các cảnh hội thoại tiếp theo; chưa tích hợp vào engine hoặc mặc định chốt mọi quy cách kỹ thuật toàn game.
- Mở [index.html](index.html) trực tiếp bằng trình duyệt. Không cần máy chủ, thư viện tải về hoặc tài khoản. Giữ nguyên cấu trúc thư mục để các PNG liên kết tương đối tải đúng.
- [Ảnh khung hình 1600 × 900](preview-scene.png). Ảnh kiểm tra phụ lưu riêng: [bảng điều khiển](archive/checks/preview-controls.png), [màn hình hẹp](archive/checks/preview-mobile.png); đây là ảnh chụp lịch sử, có thể tạo lại, không phải tài nguyên game.
- Bố cục được duyệt: tỷ lệ 16:9, Huy ở giữa, chiều cao PNG 108% chiều cao cảnh, đáy PNG thấp hơn mép cảnh 12%. Khung thoại rộng 90%, cao 19%, cách đáy 4%; nền kem và bảng tên xanh. Đây là mẫu tham chiếu đã duyệt, có thể điều chỉnh khi cảnh hoặc yêu cầu cụ thể cần.
- Góc nhìn qua Hưng: không có mặt, cơ thể hoặc ảnh phản chiếu Hưng. Văn bản mặc định `...` và ô nhập lời thoại chỉ dùng kiểm tra bố cục, không tạo sự kiện hoặc lời thoại chính thức.

## Tài nguyên

Bối cảnh [courtyard-background-v001.png](courtyard-background-v001.png) được tạo bằng image_gen tích hợp, tham chiếu `art/references/characters/huy/huy-concept-v002.png` tính từ gốc dự án. Người dùng đã duyệt kết quả cảnh sân trường trong bản này; dùng làm tham chiếu hình ảnh khi tái hiện cùng góc sân. Không suy ra từ đó tên trường, sơ đồ toàn trường, thời kỳ hoặc tình tiết truyện chưa được chốt.

Sáu PNG nhân vật dùng nguyên bản từ `art/characters/huy/alpha-clean-v001/`: neutral v001, happy v001, laugh **v002**, surprised v001, sad v001 và annoyed v001. HTML/CSS chỉ hiển thị và ghép lớp, không gọi AI vẽ lại Huy, không thay đổi PNG nguồn. Các PNG được tải và giải mã trước khi bật tự chuyển; không thêm hiệu ứng crossfade để không che giấu khác biệt.

## Kiểm tra và giới hạn

Kiểm tra bằng trình duyệt Edge chạy nền với profile tạm riêng, không dùng profile người dùng. `node verify-preview.cjs` tái tạo ảnh cảnh, ảnh kiểm tra phụ trong `archive/checks/` và [verification.json](verification.json); không cần cài package. Trình kiểm tra dùng `--no-sandbox` cho tiến trình headless trong môi trường này, không thay cấu hình hệ thống; chỉ mở tệp cục bộ. Không chạy công cụ đó trên nội dung web không tin cậy.

- Bảy ảnh (nền và sáu sprite) tải thành công.
- Sáu nút chọn đúng biểu cảm, chỉ một sprite hiện tại một thời điểm; tọa độ và kích thước phần tử ảnh giống nhau ở cả sáu biểu cảm.
- Ô nhập tiếng Việt hiển thị bằng text, không diễn giải HTML; nút ẩn thoại, hai thanh điều chỉnh, đặt lại và tự chuyển hoạt động.
- Bản hẹp 390 px không tràn ngang. Đây là bản xem bố cục co theo tỷ lệ, chưa phải thiết kế UI chơi game trên điện thoại.
- Đã xem ảnh chụp cảnh, bảng điều khiển và màn hình hẹp: mặt Huy không bị khung thoại che, sprite hòa vào chất liệu nền; khung thoại che phần thân dưới và tay. Có thể ẩn thoại hoặc đổi vị trí/kích thước để so sánh.
- **Khác biệt nguồn cần lưu ý:** cùng vị trí canvas không đồng nghĩa thân nhân vật trùng pixel. So sánh mẫu pixel vùng dưới mặt (y từ 450, bước 5, chỉ vùng alpha ≥240 ở cả hai ảnh) với neutral cho sai khác RGB trung bình 5,09–9,01/255 mỗi kênh; ảnh cười v002 khác nhiều nhất. Màu và vân áo có thể rung nhẹ khi chuyển nhanh. Bản này giữ nguyên ảnh đã duyệt để bộc lộ vấn đề, chưa ghép lại phần thân từ một ảnh gốc. Không tuyên bố bộ sprite đã hoàn toàn hết nhấp nháy.

## Prompt tạo bối cảnh

Edit this approved watercolor illustration to create a BACKGROUND ONLY for a visual novel conversation mockup. Remove the boy entirely and reconstruct the school courtyard that was behind him. Preserve the setting and existing visual language: rural southeastern Vietnamese high school, one-story yellow plaster classrooms with teal windows and doors, red clay roof, shaded corridor to left, warm sunlit paved courtyard, leafy tropical tree canopy top left, distant coconut palms, bougainvillea pots and small round planting bed to right. Extend naturally into a wide 16:9 landscape, eye-level human first-person view. Do not depict Hung or any person at all. Keep plausible continuous architecture and ground perspective, ample clear central courtyard for later overlaying an existing character sprite. Match delicate colored ink lines, luminous transparent watercolor washes, pastel cream, sky blue, muted green, pale violet shadows, subtle paper grain. Keep the gentle neutral warm daylight of original, avoid strong theatrical directional rim light. Fill the complete rectangle, no paper border, no vignette, no faded edges, no text, signs, UI, watermark or character silhouettes. This is an exploratory school background based on the existing concept, not a finalized canonical location.

