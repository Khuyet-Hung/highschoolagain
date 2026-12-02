# Huy — tham chiếu mỹ thuật

## Bộ tài nguyên hiện hành

Mọi đường dẫn dưới đây tính từ gốc dự án.

- Hồ sơ truyện: `story/characters/CHR-003.md`.
- Danh mục và nguồn từng phiên bản: `art/characters/huy/assets.md`.
- Concept nhận diện: `art/characters/huy/concepts/huy-concept-v002.png`.
- Bộ chính diện, ba phần tư và nghiêng: `art/characters/huy/references/huy-face-views-v001.png`.
- **Sprite sử dụng:** `art/characters/huy/sprites/`; sáu PNG RGBA 1024 × 1536 bên dưới đã làm sạch alpha từ các ảnh được duyệt.

| Biểu cảm | Tên tệp trong bộ sprite hiện hành |
|---|---|
| Cơ bản | `huy-sprite-neutral-v001.png` |
| Vui | `huy-sprite-happy-v001.png` |
| Cười | `huy-sprite-laugh-v002.png` |
| Ngạc nhiên | `huy-sprite-surprised-v001.png` |
| Buồn | `huy-sprite-sad-v001.png` |
| Khó chịu | `huy-sprite-annoyed-v001.png` |

Khi được yêu cầu tạo biểu cảm mới, dùng sprite cơ bản **trong bộ sạch** làm ảnh đích gốc; chỉ chỉnh biểu cảm, giữ khung hình, vị trí đầu, cơ thể, tóc, trang phục, ánh sáng và alpha. Đối chiếu bộ góc mặt để giữ nhận diện.

## Đặc điểm phải giữ

Tóc đen rất ngắn, hai bên cắt sát, phần trên ngắn dựng nhẹ, không mái dài rủ. Da ngăm nhẹ, mắt nâu sẫm, lông mày rõ, khuôn mặt trẻ hơi góc cạnh. Trang phục học sinh hiện có là sơ mi trắng tay ngắn và quần xanh đậm, không mặc định cho mọi tình huống. Biểu cảm cười được chọn có mắt nhắm vui, miệng nhỏ, hai hàm răng khép chạm nhau; không dùng bản cười miệng mở lớn v001.

Giữ tỷ lệ mặt, hàm/cằm, dáng và khoảng cách mắt, lông mày, mũi, miệng, tai, đường chân tóc, màu da/tóc/mắt và độ tuổi thể hiện. Biểu cảm, góc đầu và ánh sáng có thể thay đổi theo cảnh. Ảnh chụp người thật từng được gửi chỉ tham chiếu kiểu tóc, không phải nguồn khuôn mặt, tuổi trưởng thành, râu hoặc khuyên tai.

Huy hoạt bát, nói nhiều và dễ gần. Ở đầu game không tự thêm vẻ u uất, nụ cười nham hiểm hoặc dấu hiệu giả tạo để tiết lộ nội tâm chưa được kể. Hồ sơ truyện là nguồn cho tính cách và quan hệ.

## Bố cục đã duyệt và giới hạn

Bản hội thoại: `art/mockups/huy-courtyard-v001/index.html`; thông số và kiểm tra ở `art/mockups/huy-courtyard-v001/mockup.md`. Cảnh sân trường, bố cục 16:9, vị trí/kích thước Huy, khung thoại kem và bảng tên xanh được duyệt làm tham chiếu; không suy ra mọi quy cách kỹ thuật toàn game hoặc tình tiết truyện.

Alpha đã được làm sạch và kiểm tra; sprite cơ bản đang được import trong cảnh thử `src/dev/fixtures/sceneFixture.ts`, chưa phải cảnh truyện chính thức. Vân/màu áo vẫn khác nhẹ giữa các biểu cảm nguồn, có thể rung khi chuyển nhanh; chưa sửa bằng cách dùng chung thân nhân vật. Chi tiết xử lý và kết quả kiểm tra: `art/characters/huy/sprites/processing.md`.

## Nguồn và lịch sử duyệt

- Concept tóc ngắn v002: người dùng xác nhận “tôi thấy ảnh đó ok r, có thể dùng ảnh đó cho nhân vật huy”.
- Ba góc mặt: xác nhận “đã đúng”.
- Sprite cơ bản: trả lời “ok” khi được hỏi duyệt tư thế và tạo hình.
- Cười v002: “ok, giữ bản này”; bốn biểu cảm khác: “Các biểu cảm khác cũng chốt luôn”.
- Đã đồng ý xử lý alpha bằng script giữ nguyên RGB; nguồn trước hậu kỳ lưu ở `art/characters/huy/archive/sources/`.
- Bản cười v001 bị loại lưu ở `art/characters/huy/archive/rejected/`, không dùng làm mẫu.
- Bối cảnh/bố cục hội thoại: “kết quả ok”.
- Prompt và lịch sử tạo: `art/characters/huy/sprites/huy-expressions-v001.md`, `huy-sprite-neutral-v001.md`, `huy-sprite-laugh-v002.md` cùng thư mục; prompt góc mặt ở tệp `.md` cạnh ảnh tham chiếu.

Ảnh mới chỉ bổ sung thành mẫu chính thức khi được người dùng duyệt. Giữ nguồn nhận diện đã chốt, không dùng bản lỗi làm mẫu cho lần sau.
