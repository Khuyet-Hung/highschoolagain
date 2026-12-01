# Học sinh nền — danh mục tài nguyên

## Năm nhóm bổ sung ngày 2026-12-01

Người dùng yêu cầu tạo ít nhất năm nhóm nữa trước khi cắt tấm ba nhóm cũ. Đã tạo thêm đúng năm nhóm, mỗi nhóm một PNG nền trong suốt. Tổng cộng có tám nhóm, 23 học sinh nền; chưa bao gồm Phương Anh. Người dùng xác nhận “đồng ý” cho cả năm nhóm 04–08 ngày 2026-12-01: `da-duyet`, đã tự xuất cho game; chưa ghép thêm vào sân trường.

| Nhóm | Nội dung | PNG RGBA | Ảnh và prompt |
|---|---|---|---|
| 04 | Một nam, hai nữ; đứng thành nhóm trò chuyện | 1339 × 1174 | [Ảnh](sprites/hoc-sinh-nen-nhom-04-v001.png), [ghi chú/prompt](sprites/hoc-sinh-nen-nhom-04-v001.md) |
| 05 | Ba nam, một nữ; chủ yếu góc nghiêng và sau lưng | 1312 × 1199 | [Ảnh](sprites/hoc-sinh-nen-nhom-05-v001.png), [ghi chú/prompt](sprites/hoc-sinh-nen-nhom-05-v001.md) |
| 06 | Một nam cầm vở, một nữ; nhìn về nhau | 1536 × 1024 | [Ảnh](sprites/hoc-sinh-nen-nhom-06-v001.png), [ghi chú/prompt](sprites/hoc-sinh-nen-nhom-06-v001.md) |
| 07 | Ba nữ; tóc tết, tóc ngắn, một bạn mang túi | 1262 × 1246 | [Ảnh](sprites/hoc-sinh-nen-nhom-07-v001.png), [ghi chú/prompt](sprites/hoc-sinh-nen-nhom-07-v001.md) |
| 08 | Hai nam, hai nữ; đứng thành nhóm nhìn vào trong | 1312 × 1199 | [Ảnh](sprites/hoc-sinh-nen-nhom-08-v001.png), [ghi chú/prompt](sprites/hoc-sinh-nen-nhom-08-v001.md) |

- Đã kiểm tra cả năm PNG có alpha và xem từng ảnh trên nền kem trong `checks/nhom-XX-nen-kem-v001.png`; không thấy lỗi viền rõ ở mức xem toàn ảnh. Ảnh kiểm tra tạo bằng sharp.flatten, không sửa nguồn.
- Các nhóm mặc đồng phục và dùng chất màu nước theo bộ đã duyệt. Một số nét mặt/tóc vẫn tương đồng giữa học sinh nền; chưa kiểm tra nhận diện và tỷ lệ khi thu nhỏ trên sân.
- Số người, hướng đứng và phụ kiện là nội dung của tài nguyên nền đề xuất, không bổ sung nhân vật chính hoặc tình tiết truyện.
- Đã xuất cả năm nhóm bằng `tools/image-export/`, WebP chất lượng 85, giữ kích thước và alpha; chạy nén thử trước khi lưu. Tấm ba nhóm cũ đã được cắt riêng thành nhóm 01–03 theo yêu cầu tiếp theo bên dưới.

### Bản game của năm nhóm bổ sung

| Nhóm | Bản game | Nguồn → xuất (byte) | Giảm |
|---|---|---|---|
| 04 | [nhom-04.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-04.webp) | 1229925 → 186480 | 84,8% |
| 05 | [nhom-05.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-05.webp) | 1661072 → 261964 | 84,2% |
| 06 | [nhom-06.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-06.webp) | 1420113 → 83778 | 94,1% |
| 07 | [nhom-07.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-07.webp) | 1290157 → 178572 | 86,2% |
| 08 | [nhom-08.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-08.webp) | 1512702 → 215446 | 85,8% |

- Tổng: 7.113.969 → 926.240 byte, giảm khoảng 87%. Giữ nguyên năm PNG nguồn trong `art/`.
- Đã so sánh alpha từng pixel của cả năm bản xuất: không có pixel alpha thay đổi. Đã mở từng bản kiểm tra WebP trên nền kem; không thấy lỗi nén hoặc viền rõ ở mức xem toàn ảnh. Ghi chú từng nhóm lưu lệnh và liên kết ảnh kiểm tra.

## Tài nguyên

- [hoc-sinh-nen-ba-nhom-v001.png](sprites/hoc-sinh-nen-ba-nhom-v001.png): PNG RGBA 1983 × 793 px, ba nhóm tách khoảng trống trên cùng một tấm ảnh.
- Trạng thái: `da-duyet`, tạo ngày 2026-12-01 cho EVT-003; người dùng xác nhận “ok” khi được hỏi duyệt bộ ba nhóm. Đã xuất cho game theo quy định tự xuất khi duyệt. Việc duyệt bộ hình chưa chốt vị trí các nhóm trên sân trường.
- Nhóm trái: hai nam, một nữ. Nhóm giữa: hai nữ. Nhóm phải: hai nam. Tổng cộng bảy học sinh vô danh, không phải nhân vật chính.
- Đồng phục: sơ mi trắng tay ngắn, quần dài xanh đậm, giày tối; tư thế đứng tĩnh hướng về bạn cùng nhóm. Không có lời thoại, hoạt ảnh hoặc âm thanh.
- Đây là tấm tài nguyên để duyệt hình; khoảng cách giữa các nhóm trên tấm ảnh không phải vị trí trên sân trường. Khi ghép cần bố trí rải rác, giữ khoảng trống quanh Phương Anh theo bố cục v002 đã duyệt.
- Công cụ: `image_gen.imagegen`, `transparent_background: true`. Nguồn gốc công cụ: `C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-1d06597e-e90d-4b1b-8ca9-874c0b6d13d6.png`; đã sao chép nguyên bản.
- Ảnh tham chiếu thật: [sân trường v001](../../backgrounds/san-truong/san-truong-panorama-v001.png) cho nét/màu/ánh sáng; [Phương Anh toàn thân v001](../phuong-anh/sprites/phuong-anh-sprite-courtyard-fullbody-v001.png) chỉ cho đồng phục và kỹ thuật vẽ, không dùng làm nhận diện học sinh nền.
- Kiểm tra: có kênh alpha; đã xem trên [nền kem](checks/ba-nhom-nen-kem-v001.png), đủ đầu đến giày cả bảy người, ba cụm tách biệt, không thấy quầng màu hoặc lỗi viền rõ ở mức xem toàn ảnh. Một số nam sinh có nét tương tự nhau; đây là học sinh nền, chưa có nhận diện riêng. Chưa kiểm tra khi thu nhỏ/ghép trên sân trường.
- Ảnh nền kem là bản kiểm tra tạo bằng sharp.flatten, không thay ảnh nguồn trong suốt.
- Chưa sửa source hoặc tích hợp cảnh.

## Bản xuất cho game

- Theo yêu cầu ngày 2026-12-01, đã cắt từ PNG gốc thành ba PNG riêng rồi nén từng ảnh bằng `tools/image-export/`; đã xóa bản game gộp `ba-nhom.webp`. Tấm PNG nguồn và ảnh kiểm tra cũ vẫn giữ để đối chiếu.

| Nhóm | Nguồn đã cắt | Bản game | Kích thước | PNG → WebP (byte) |
|---|---|---|---|---|
| 01: hai nam, một nữ | [PNG](sprites/hoc-sinh-nen-nhom-01-v001.png), [vùng cắt](sprites/hoc-sinh-nen-nhom-01-v001.md) | [nhom-01.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-01.webp) | 750 × 793 | 639591 → 108826 |
| 02: hai nữ | [PNG](sprites/hoc-sinh-nen-nhom-02-v001.png), [vùng cắt](sprites/hoc-sinh-nen-nhom-02-v001.md) | [nhom-02.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-02.webp) | 600 × 793 | 420356 → 66248 |
| 03: hai nam | [PNG](sprites/hoc-sinh-nen-nhom-03-v001.png), [vùng cắt](sprites/hoc-sinh-nen-nhom-03-v001.md) | [nhom-03.webp](../../../game/assets/images/characters/hoc-sinh-nen/nhom-03.webp) | 633 × 793 | 471868 → 77348 |

- Cắt bằng `sharp.extract`, giữ đầy đủ pixel RGBA của từng vùng nguồn; không vẽ lại. Ba nhóm kế thừa duyệt hình ảnh của bộ gốc.
- Tool xuất: WebP chất lượng 85, giới hạn nhân vật 2048 × 2048; giữ kích thước và alpha. Đã nén thử rồi xuất thành công cho từng nhóm.
- Mẫu lệnh thực tế: `npm.cmd run image:export -- --input art/characters/hoc-sinh-nen/sprites/hoc-sinh-nen-nhom-01-v001.png --output characters/hoc-sinh-nen/nhom-01`; tương tự cho 02 và 03.
- Đã so sánh từng pixel alpha PNG cắt và WebP của cả ba nhóm: 0 pixel thay đổi. Đã mở từng `checks/nhom-XX-webp-nen-kem-v001.png`: đủ người, không bị cắt đầu/chân, màu và viền giữ tốt ở mức xem toàn ảnh. Chưa kiểm tra bố cục thu nhỏ trong cảnh.
- Thư mục game hiện dùng tám tệp riêng `nhom-01.webp` đến `nhom-08.webp`, thuận tiện điều chỉnh vị trí và tỷ lệ từng nhóm bằng code.

## Prompt cuối

```text
Create an isolated transparent sprite sheet of THREE SEPARATE SMALL GROUPS of ordinary Vietnamese high-school students for the visual novel highschoolagain, EVT-003. One landscape canvas approximately 2.5:1. Image 1 is the APPROVED courtyard: lighting, linework and watercolor style reference only; do not include its scenery. Image 2 is Phuong Anh's approved sprite: reference for uniform and painting technique ONLY, do NOT copy her identity or include her in any group. These are anonymous background extras, no main characters.
Arrange three compact clusters LEFT / CENTER / RIGHT in ONE horizontal row, with generous completely transparent gaps separating the clusters and transparent margins around every silhouette. Groups must be clearly separated and non-overlapping so they can later be placed independently. All seven students visible FULL BODY with complete hair, hands and shoes, each around 65-75 percent of the canvas height, all feet on the same invisible baseline. Natural standing eye-level camera, no high angle, no low angle.
Left cluster: THREE students, two boys and one girl, casually facing each other. Boy 1 short neat black hair in three-quarter view facing right, boy 2 back/three-quarter rear view slightly facing left, girl shoulder-length dark hair in side view facing them. Center cluster: TWO girls quietly standing facing each other, one with a simple low ponytail and one with a short straight bob; neither resembles Phuong Anh. Right cluster: TWO boys in relaxed side/rear three-quarter views facing each other, varied ordinary short dark hairstyles, no copied protagonist faces. Modest relaxed posture, arms down or a restrained natural conversational hand gesture, no walking, no dramatic action, no exaggerated laughter. Nobody looks at the viewer. Keep silhouettes legible and hands anatomically natural, no accidental hand-holding or tangled limbs.
Uniform for everyone: modest plain WHITE short-sleeve collared school shirt with a chest pocket, tucked into relaxed full-length DARK NAVY trousers, simple dark closed-toe school shoes. Delicate pale lavender watercolor shadows in white fabric, no badges, neckties, skirts or sailor uniforms. Vietnamese teen appearance, varied youthful ordinary faces, natural body proportions, no glamor or makeup.
Style: hand-drawn 2D manga watercolor matching the attached images, delicate thin warm gray-brown linework, translucent muted pigments, subtle controlled texture within clothing; background extras somewhat less detailed and lower contrast than the named girl. Gentle natural daytime light from upper left, compatible with the courtyard. Opaque skin and clothes, not ghostly translucent bodies.
REAL RGBA transparent background everywhere outside the figures, including gaps within and between groups. NO courtyard, floor, ground shadow, white/paper rectangle, diffuse color halo, glow, painted checkerboard, dividers, labels, text, border, UI or watermark. Output only the seven students as three distinct separated clusters, one pose per person.
```

