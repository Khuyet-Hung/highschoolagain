# Phương Anh — danh mục tài nguyên mỹ thuật

Các liên kết bên dưới tính từ thư mục này. Trạng thái và phạm vi duyệt được giữ từ các ghi chú gốc; sắp xếp thư mục không phải lượt duyệt mới. Hồ sơ truyện: [CHR-010](../../../story/characters/CHR-010.md).

## Mẫu và phiên bản hiện hành

| Mục đích | Ảnh | Kích thước | Trạng thái và phạm vi |
|---|---|---|---|
| Concept nhận diện | [phuong-anh-concept-v001.png](concepts/phuong-anh-concept-v001.png) | 1024 × 1536, không alpha | `da-duyet`: tạo hình, tóc, trang phục và phong cách; nền giấy, không phải sprite |
| Ba góc mặt | [phuong-anh-face-views-v001.png](references/phuong-anh-face-views-v001.png) | 1774 × 887, không alpha | `da-duyet`: nhận diện chính diện, ba phần tư, nghiêng |
| Sprite cơ bản | [phuong-anh-sprite-neutral-v002.png](sprites/phuong-anh-sprite-neutral-v002.png) | 1024 × 1536, RGBA | `da-duyet`: tư thế và tạo hình, ảnh gốc cho biểu cảm |
| Vui | [phuong-anh-sprite-happy-v001.png](sprites/phuong-anh-sprite-happy-v001.png) | 1024 × 1536, RGBA | `da-duyet`: phần biểu cảm khuôn mặt |
| Cười | [phuong-anh-sprite-laugh-v001.png](sprites/phuong-anh-sprite-laugh-v001.png) | 1024 × 1536, RGBA | `da-duyet`: phần biểu cảm khuôn mặt |
| Ngạc nhiên | [phuong-anh-sprite-surprised-v001.png](sprites/phuong-anh-sprite-surprised-v001.png) | 1024 × 1536, RGBA | `da-duyet`: phần biểu cảm khuôn mặt |
| Buồn | [phuong-anh-sprite-sad-v001.png](sprites/phuong-anh-sprite-sad-v001.png) | 1024 × 1536, RGBA | `da-duyet`: phần biểu cảm khuôn mặt |
| Khó chịu nhẹ | [phuong-anh-sprite-annoyed-v001.png](sprites/phuong-anh-sprite-annoyed-v001.png) | 1024 × 1536, RGBA | `da-duyet`: phần biểu cảm khuôn mặt |

Duyệt khuôn mặt không đồng nghĩa đã hoàn thiện độ ổn định phần thân hoặc hậu kỳ alpha. Bộ biểu cảm còn khác vân áo, đường viền và alpha so với sprite cơ bản. Không dùng bản thử ghép dưới đây làm mẫu đã duyệt.

## Công cụ, nguồn và prompt

### Ảnh toàn thân cho EVT-003

- [phuong-anh-sprite-courtyard-fullbody-v001.png](sprites/phuong-anh-sprite-courtyard-fullbody-v001.png), PNG RGBA 1024 × 1536; `da-duyet`, người dùng xác nhận “đồng ý” ngày 2026-12-01.
- Đứng hơi nghiêng, mặt và mắt nhìn sang phải, hai tay thả; dùng làm lớp nhân vật đứng xa trên nền sân trường đã duyệt. Giày tối màu được duyệt cùng ảnh.
- Đã tự xuất bằng `tools/image-export/`: [courtyard-fullbody.webp](../../../game/assets/images/characters/phuong-anh/courtyard-fullbody.webp), 1024 × 1536, WebP chất lượng 85, giữ alpha; 1.524.615 → 92.954 byte, giảm 93,9%.
- Công cụ, prompt cuối, tham chiếu và kiểm tra bản xuất tại [ghi chú v001](sprites/phuong-anh-sprite-courtyard-fullbody-v001.md). Đã kiểm tra trên nền kem và đối chiếu alpha không đổi; chưa ghép vào sân trường.

- Concept tạo bằng image_gen tích hợp, dùng [concept Huy](../huy/concepts/huy-concept-v002.png) chỉ để tham chiếu phong cách. Prompt cuối, nguồn ảnh sinh và phạm vi duyệt: [phuong-anh-concept-v001.md](concepts/phuong-anh-concept-v001.md).
- Bộ góc mặt dùng concept Phương Anh làm nguồn nhận diện. Công cụ image_gen và prompt: [phuong-anh-face-views-v001.md](references/phuong-anh-face-views-v001.md).
- Sprite cơ bản v002 là lượt chỉnh nền từ v001, tham chiếu concept và góc mặt. Công cụ image_gen, prompt tạo/sửa, nguồn duyệt và kết quả lấy mẫu alpha: [phuong-anh-sprite-neutral-v002.md](sprites/phuong-anh-sprite-neutral-v002.md).
- Năm biểu cảm chỉnh riêng từ sprite cơ bản v002, không nối tiếp từ biểu cảm khác. Công cụ image_gen, prompt cuối từng ảnh, phạm vi duyệt và kiểm tra sai lệch thân: [phuong-anh-expressions-v001.md](sprites/phuong-anh-expressions-v001.md).

## Nguồn cũ và bản thử

| Nhóm | Tài nguyên | Trạng thái / vai trò |
|---|---|---|
| Sprite cơ bản v001 | [Nguồn v001](archive/sources/phuong-anh-sprite-neutral-v001.png) | `chua-duyet`: không có xác nhận riêng trong ghi chú hiện có; được thay bằng v002, giữ làm nguồn lịch sử |
| Thử ổn định v001 | [Cơ bản](archive/stable-trial-v001/phuong-anh-sprite-neutral-trial-v001.png), [cười](archive/stable-trial-v001/phuong-anh-sprite-laugh-trial-v001.png) | `bi-loai` về kỹ thuật: bước xử lý alpha làm đứt tóc tơ; không dùng làm mẫu |
| Thử ổn định v002 | [Cơ bản đối chiếu](sprites/stable-trial-v002/phuong-anh-sprite-neutral-trial-v002.png), [cười ghép](sprites/stable-trial-v002/phuong-anh-sprite-laugh-trial-v002.png) | `chua-duyet`: giữ alpha nguồn, ghép RGB trong vùng mặt; chờ đánh giá kết quả, chưa áp dụng cho cả bộ |

Các bản thử đều có kích thước 1024 × 1536. Phương pháp PowerShell/System.Drawing, nguồn cơ bản v002 và cười v001, đa giác vùng mặt, giới hạn và kết quả v002: [processing.md](sprites/stable-trial-v002/processing.md). Đây là hậu kỳ kỹ thuật, không có prompt tạo ảnh mới. Script tái tạo: `art/tools/trial-phuong-anh-stable.ps1` tính từ gốc dự án; chưa chạy lại trong lần sắp xếp này.

Kết quả kiểm chứng gốc: [v001](archive/stable-trial-v001/verification.json) và [v002](sprites/stable-trial-v002/verification.json). Hash hai ảnh nguồn được giữ nguyên. Kết quả v001 khớp với bản cơ bản đã xử lý alpha của lượt thử đó, không chứng minh tóc và alpha nguồn được bảo toàn.

## Ảnh kiểm tra và giới hạn

- [Preview v001](checks/preview-stable-trial-v001.png): lưu để đối chiếu bản thử đã loại.
- [Preview v002](checks/preview-stable-trial-v002.png), 1152 × 1216: so sánh cơ bản nguồn, cười nguồn và cười sau ghép trên nền sáng/tối. Ghi chú kiểm tra hiện có chưa thấy đường ghép nổi bật ở kích thước xem này; không thay thế việc người dùng duyệt kết quả.
- Các kết quả trên là lịch sử kiểm tra đã lưu. Lần sắp xếp chỉ chuyển tệp, không xử lý lại alpha, ghép mặt hoặc thay đổi pixel.

## Xuất cho game

Đã xuất ảnh toàn thân sân trường v001 như mục trên; các sprite khác giữ trạng thái xuất đã có, không tự xuất lại toàn bộ kho. Khi duyệt tài nguyên dùng cho game, tự dùng [tool xuất ảnh](../../../tools/image-export/README.md) theo skill vn-game-art và ghi nguồn/đích, thông số cùng kết quả kiểm tra. Bản thử chỉ được xuất thử khi người dùng chỉ định, không tự nâng thành mẫu chính thức.
