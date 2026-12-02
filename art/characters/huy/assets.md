# Huy — danh mục tài nguyên mỹ thuật

Các liên kết bên dưới tính từ thư mục này. Đây là danh mục ảnh nguồn và tham chiếu; trạng thái duyệt giữ nguyên từ hồ sơ mỹ thuật hiện có, không phải lượt duyệt mới.

## Mẫu và phiên bản hiện hành

| Mục đích | Ảnh | Kích thước | Trạng thái và phạm vi |
|---|---|---|---|
| Concept nhận diện | [huy-concept-v002.png](concepts/huy-concept-v002.png) | 1536 × 1024, không alpha | `da-duyet`: tạo hình, tóc ngắn và phong cách Huy |
| Ba góc mặt | [huy-face-views-v001.png](references/huy-face-views-v001.png) | 2172 × 724, không alpha | `da-duyet`: chính diện, ba phần tư, nghiêng; bổ sung concept |
| Sprite cơ bản | [huy-sprite-neutral-v001.png](sprites/huy-sprite-neutral-v001.png) | 1024 × 1536, RGBA | `da-duyet`: tư thế và tạo hình cơ bản; đã hậu kỳ alpha |
| Vui | [huy-sprite-happy-v001.png](sprites/huy-sprite-happy-v001.png) | 1024 × 1536, RGBA | `da-duyet`: biểu cảm; đã hậu kỳ alpha |
| Cười | [huy-sprite-laugh-v002.png](sprites/huy-sprite-laugh-v002.png) | 1024 × 1536, RGBA | `da-duyet`: miệng nhỏ, hai hàm răng khép; thay v001; đã hậu kỳ alpha |
| Ngạc nhiên | [huy-sprite-surprised-v001.png](sprites/huy-sprite-surprised-v001.png) | 1024 × 1536, RGBA | `da-duyet`: biểu cảm; đã hậu kỳ alpha |
| Buồn | [huy-sprite-sad-v001.png](sprites/huy-sprite-sad-v001.png) | 1024 × 1536, RGBA | `da-duyet`: biểu cảm; đã hậu kỳ alpha |
| Khó chịu | [huy-sprite-annoyed-v001.png](sprites/huy-sprite-annoyed-v001.png) | 1024 × 1536, RGBA | `da-duyet`: biểu cảm; đã hậu kỳ alpha |

Nguồn xác nhận và giới hạn tạo hình: [tham chiếu Huy trong skill](../../../.agents/skills/vn-game-art/references/huy.md). Khi tạo biến thể, dùng ảnh hiện hành đúng mục đích; không dùng bản có quầng hoặc cười v001 làm mẫu.

## Công cụ, nguồn và prompt

- Concept v002 được tạo bằng image_gen tích hợp. Prompt cuối và các ảnh tham chiếu hội thoại ban đầu chưa có bản lưu cục bộ; không tự dựng lại prompt như dữ liệu lịch sử.
- Bộ góc mặt dùng concept v002 làm nguồn nhận diện. Công cụ, prompt cuối và phạm vi duyệt: [huy-face-views-v001.md](references/huy-face-views-v001.md).
- Sprite cơ bản dùng concept và bộ góc mặt. Công cụ image_gen, prompt cuối và nguồn: [huy-sprite-neutral-v001.md](sprites/huy-sprite-neutral-v001.md).
- Vui, ngạc nhiên, buồn, khó chịu và lịch sử cười v001 dùng sprite cơ bản, đối chiếu góc mặt. Công cụ image_gen và prompt từng biểu cảm: [huy-expressions-v001.md](sprites/huy-expressions-v001.md).
- Cười v002 chỉnh miệng từ cười v001 bằng image_gen: [huy-sprite-laugh-v002.md](sprites/huy-sprite-laugh-v002.md).
- Sáu sprite hiện hành là đầu ra hậu kỳ alpha từ đúng sáu ảnh nguồn bên dưới. Phương pháp PowerShell/System.Drawing, quyền xử lý và kiểm tra: [processing.md](sprites/processing.md); hash nguồn/đích và kết quả từng ảnh: [verification.json](sprites/verification.json).

## Nguồn và bản bị loại

Các ảnh trong `archive/sources/` là bản đã duyệt trước hậu kỳ, còn quầng alpha; giữ để đối chiếu và tái tạo, không dùng thay bộ sạch khi hiển thị.

| Ảnh lưu trữ | Trạng thái | Bản sử dụng / ghi chú |
|---|---|---|
| [Cơ bản v001](archive/sources/huy-sprite-neutral-v001.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-neutral-v001.png` |
| [Vui v001](archive/sources/huy-sprite-happy-v001.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-happy-v001.png` |
| [Cười v002](archive/sources/huy-sprite-laugh-v002.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-laugh-v002.png` |
| [Ngạc nhiên v001](archive/sources/huy-sprite-surprised-v001.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-surprised-v001.png` |
| [Buồn v001](archive/sources/huy-sprite-sad-v001.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-sad-v001.png` |
| [Khó chịu v001](archive/sources/huy-sprite-annoyed-v001.png) | `da-duyet` trước hậu kỳ | `sprites/huy-sprite-annoyed-v001.png` |
| [Cười v001](archive/rejected/huy-sprite-laugh-v001.png) | `bi-loai` | Miệng quá to; giữ lịch sử, không dùng làm mẫu |

## Kiểm tra và cảnh tham chiếu

- [Ảnh kiểm tra nền sáng/tối](checks/preview-light-dark.png), 1536 × 832: ảnh ghép kỹ thuật của sáu sprite, không phải tài nguyên nhân vật để chạy game.
- Theo kết quả alpha đã lưu, RGB và alpha lõi được giữ nguyên; góc nền và khoảng trống giữa tay/thân có alpha 0. Vân/màu áo còn khác nhẹ giữa các biểu cảm, có thể nhấp nháy khi chuyển; chưa xử lý bằng thân dùng chung.
- Cảnh hội thoại đã duyệt nằm tại [mockup sân trường](../../mockups/huy-courtyard-v001/mockup.md). Cảnh và background giữ vị trí hiện tại vì đợt này chỉ sắp xếp tài nguyên nhân vật Huy.

## Sử dụng trong game

Sprite cơ bản hiện được import trong [cảnh thử](../../../src/dev/fixtures/sceneFixture.ts). Lần sắp xếp này chỉ đổi đường dẫn tham chiếu, không nén hoặc sửa pixel ảnh, không xuất bản mới vào `src/assets/images/`.

Khi có yêu cầu xuất cho game, lấy nguồn trong `sprites/` và chạy [tool xuất ảnh](../../../tools/image-export/README.md). Ghi thêm nguồn, đường dẫn bản xuất, thông số và kết quả kiểm tra tại đây. Giữ tên ổn định cho bản game; lịch sử phiên bản tiếp tục nằm trong kho này.
