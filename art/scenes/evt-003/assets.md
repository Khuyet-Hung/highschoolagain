# EVT-003 — bản xem bố cục

## Bản thử bằng code

- Ngày 2026-12-01 người dùng đồng ý dựng bản chạy bằng lớp riêng. [Dữ liệu cảnh](../../../src/content/events/evt-003/evt-003.scene.ts) dùng WebP của nền, Phương Anh và cả tám nhóm đã duyệt, không dùng ảnh ghép AI làm nền.
- [Màn thử](../../../src/dev/previews/Evt003Preview.tsx) mở bằng `/?scene=evt003`. Có chế độ chạy Ink, căn hai khung nhìn, chỉnh x/vị trí chân/chiều cao và hiện/ẩn từng lớp, tải bố cục JSON.
- Phương Anh được thu nhỏ trong bố cục code theo góp ý trước đó; các con số trong code là đề xuất thử, chưa phải kết quả duyệt cuối. Chưa sửa các ảnh nguồn.

## Tài nguyên nguồn đã duyệt

- Nền: [panorama v001](../../backgrounds/san-truong/san-truong-panorama-v001.png); [danh mục nền](../../backgrounds/san-truong/assets.md).
- Nhân vật: [Phương Anh toàn thân v001](../../characters/phuong-anh/sprites/phuong-anh-sprite-courtyard-fullbody-v001.png); [ghi chú nhân vật](../../characters/phuong-anh/sprites/phuong-anh-sprite-courtyard-fullbody-v001.md).
- Hai nguồn giữ riêng, không ghi đè. Bản game của mỗi nguồn đã được xuất; ảnh ghép dưới đây chỉ dùng xem bố cục, không thay nền trong game.

## Học sinh nền đã duyệt

- [Tấm ba nhóm học sinh v001](../../characters/hoc-sinh-nen/sprites/hoc-sinh-nen-ba-nhom-v001.png), bảy người, nền trong suốt; `da-duyet`, người dùng xác nhận “ok” ngày 2026-12-01. Theo yêu cầu tiếp theo đã cắt riêng thành nhóm 01–03 và xuất `src/assets/images/characters/hoc-sinh-nen/nhom-01.webp` đến `nhom-03.webp`, kiểm tra alpha; bản game gộp `ba-nhom.webp` đã xóa. Tấm PNG nguồn vẫn giữ.
- Nguồn, prompt và kiểm tra alpha tại [danh mục học sinh nền](../../characters/hoc-sinh-nen/assets.md).

## Bản xem có học sinh nền

- Đã chuẩn bị thêm năm nhóm riêng (04–08), 16 người, theo yêu cầu tăng mật độ sân trường; tất cả đã được người dùng duyệt ngày 2026-12-01 và xuất WebP cho game. Xem [danh mục học sinh nền](../../characters/hoc-sinh-nen/assets.md). Chưa cập nhật ảnh ghép dưới đây bằng năm nhóm mới.

- [evt-003-courtyard-students-preview-v001.png](evt-003-courtyard-students-preview-v001.png): `chua-duyet`, ngày 2026-12-01. Đã ghép ba nhóm vào sân trường, giữ Phương Anh đứng riêng theo bố cục v002.
- Tám người tổng cộng; nhóm ba ở mép trái, hai nữ gần lối đi giữa, hai nam phía phải; không che Phương Anh, chừa sân dưới cho UI.
- [Ghi chú và prompt](evt-003-courtyard-students-preview-v001.md) lưu nguồn, vị trí xấp xỉ, kiểm tra và giới hạn của ảnh ghép AI. Đây là bản xem, không thay các tài nguyên nguồn riêng trong game.

## Bản xem ngày 2026-12-01

| Bản | Trạng thái | Nhận xét |
|---|---|---|
| [v001](evt-003-phuong-anh-preview-v001.png) | `chua-duyet`, bản đối chiếu | Phương Anh hơi lớn và thấp trong khung so với bố cục dự kiến |
| [v002](evt-003-phuong-anh-preview-v002.png) | `da-duyet`: vị trí và độ lớn của Phương Anh | Thu nhỏ và đưa nhân vật xa hơn về phía dãy lớp; vẫn nhìn sang phải, sân thoáng phía trước |

- Người dùng xác nhận “ok” ngày 2026-12-01 khi được hỏi về vị trí và độ lớn của Phương Anh trong v002. Dùng bố cục thực tế của v002 làm mốc cho bước ghép tiếp theo; chưa duyệt học sinh nền hoặc cấu hình camera trong engine.

- Công cụ: `image_gen.imagegen`, ghép/chỉnh bằng ảnh nguồn tham chiếu thật; không phải bản render ghép pixel chính xác từ engine.
- Đầu ra: khung ngang xấp xỉ 16:9, nền kín, không UI. Chưa thêm nhóm học sinh nền trong bước thử này.
- Thứ tự lớp dự kiến khi dựng game: nền → học sinh nền (chưa tạo) → Phương Anh và bóng nếu cần → giao diện cố định.
- Yêu cầu ban đầu: lấy vùng trái khoảng 71,1% chiều rộng panorama và đủ chiều cao; Phương Anh nhỏ ở vùng trái khung đích, không nằm trong khung đầu dùng phía phải panorama.
- Mục tiêu chỉnh v002: tâm ngang 23%, chân 56%, chiều cao dáng 18% khung đích. Quan sát thực tế v002: tâm ngang khoảng 24%, chân khoảng 61%, chiều cao khoảng 18%; công cụ chưa giữ đúng toàn bộ tọa độ yêu cầu.
- Tỷ lệ phần trăm trên tính theo khung preview. Vị trí và độ lớn thực tế ở v002 đã được duyệt; các con số quan sát là xấp xỉ, không phải cấu hình camera/lớp chính thức. Cần dựng từ nguồn riêng để kiểm tra tọa độ chính xác và liên tục giữa hai khung.
- Đã xem kết quả: có một nhân vật toàn thân bên trái, không thấy quầng màu rõ, chân có tiếp xúc mặt sân. Vì AI tạo bản ghép có thể vẽ lại chi tiết, không dùng ảnh ghép làm mẫu nhận diện hoặc thay nguồn đã duyệt.
- Preview chỉ dùng duyệt bố cục nên giữ trong `art/` theo quy tắc lưu ảnh; nền và nhân vật nguồn đã có bản tối ưu riêng trong game. Chưa sửa source hoặc tích hợp sự kiện.

## Prompt v001

```text
Use case: compositing. Make a layout-preview image ONLY using the two approved assets supplied.
Image 1: approved watercolor empty courtyard panorama, preserve its architecture, trees, paving, colors and lighting. Image 2: approved Phuong Anh full-body transparent sprite, preserve exactly her face, hair, pose looking image-right, clothing, anatomy and shoes. Do not redesign either asset.
Output ONE 16:9 landscape preview of the SECOND camera view for a visual novel. Use the LEFTMOST 71.1 percent of image 1's panoramic width, keeping full height (i.e. crop from its x=0 to roughly x=1410 of 1983, all y=0..793); do not mirror or reimagine the background. Composite image 2 small in the distant upper-left courtyard: center of the figure at approximately x=21% of the output width, feet at y=54% of output height, visible figure height approximately 19% of output height. The entire girl head to shoes must be visible and correctly grounded in the empty paved area, ahead of the left classroom block and left of the middle tree. Match existing soft daylight without drawing an aura. Her eyes keep looking image-right, unaware of the viewer. Keep figure crisp enough to read but convincingly distant; never enlarge her to foreground dialogue-sprite size. Retain broad empty courtyard below her. Ground her shoes with only a subtle tiny contact shadow if needed.
This is a preview of two separate layers, not a new CG design. Preserve the approved watercolor drawing without stylistic embellishment. No other students yet, no Hưng, no dialogue box, no UI, no labels, no text, no borders, no crop marks, no split panels. Fully opaque full-bleed landscape.
```

## Prompt chỉnh v002

```text
Edit image 1, the composition preview. Images 2 and 3 are the approved original courtyard and approved Phuong Anh sprite as immutable supporting references.
Make ONE targeted change: reposition the girl farther back in the courtyard. Keep her horizontal center at 23% of image width. Her feet must now land at 56% of image height, immediately in front of the distant left-side flowerbeds on the paved ground, without intersecting any flowerbed. Her complete visible figure must be about 18% of image height, top of hair at 38%, soles at 56%. This is a smaller more distant figure in the upper-left region of the view. Preserve her exact identity, turned head and gaze toward image-right, pose, shirt, trousers, shoes and soft watercolor style from image 3. Keep the rest of image 1 exactly as-is, architecture, tree positions, perspective, light, colors and 16:9 crop. Remove the old lower figure and its old shadow, restore that small ground patch seamlessly, add a subtle contact shadow at new feet only. No duplicate girls, no new people, no UI, no text, no borders. Background is image 1 unchanged, do not generate a different campus. Output one opaque 16:9 landscape preview.
```

