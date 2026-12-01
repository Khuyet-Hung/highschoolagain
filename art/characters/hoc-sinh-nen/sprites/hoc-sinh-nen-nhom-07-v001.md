# Học sinh nền — nhóm 07 v001

- Ảnh: [hoc-sinh-nen-nhom-07-v001.png](hoc-sinh-nen-nhom-07-v001.png), PNG RGBA 1262 × 1246 px.
- Ngày tạo: 2026-12-01; trạng thái: `da-duyet`. Người dùng xác nhận “đồng ý” cho cả năm nhóm 04–08; một nhóm riêng mỗi file. Thông tin xuất cho game ghi bên dưới.
- Công cụ: `image_gen.imagegen`, `transparent_background: true`.
- Tham chiếu: [bộ ba nhóm đã duyệt trên nền kem](../checks/ba-nhom-nen-kem-v001.png), chỉ cho phong cách/đồng phục, không sao chép nền kem.
- Nguồn công cụ: `C:\Users\phiph\.codex\generated_images\01a2308a-7d5b-74d2-9ab3-247be7249d76\exec-50a1dda1-f40f-4d49-b2ae-8c99a9e0566e.png`; đã sao chép nguyên bản vào kho dự án.
- Có alpha; đã xem [kiểm tra nền kem](../checks/nhom-07-nen-kem-v001.png): đủ toàn thân, không thấy quầng màu rõ khi xem toàn ảnh. Chưa ghép lên sân trường hoặc xác nhận tỷ lệ hiển thị.
- Giữ nguyên ba nhóm cũ, chưa cắt ảnh cũ, chưa sửa mã nguồn hoặc tích hợp cảnh.

## Bản xuất cho game

- Tệp: [nhom-07.webp](../../../../game/assets/images/characters/hoc-sinh-nen/nhom-07.webp).
- Đã chạy nén thử rồi xuất bằng `tools/image-export/`, WebP chất lượng 85, giới hạn nhân vật 2048 × 2048; giữ kích thước nguồn và alpha.
- Lệnh: `npm.cmd run image:export -- --input art/characters/hoc-sinh-nen/sprites/hoc-sinh-nen-nhom-07-v001.png --output characters/hoc-sinh-nen/nhom-07`.
- Dung lượng: 1290157 → 178572 byte, giảm 86,2%. Giữ nguyên PNG nguồn.
- So sánh từng pixel alpha nguồn và WebP: 0 pixel thay đổi. Đã mở [bản kiểm tra trên nền kem](../checks/nhom-07-webp-nen-kem-v001.png): màu, tỷ lệ, nét và viền giữ tốt ở mức xem toàn ảnh. Chưa kiểm tra khi thu nhỏ và ghép vào sân.

## Prompt cuối

```text
Use case: illustration-story, anonymous background character group asset. Create ONE isolated group of Vietnamese high-school teenagers for highschoolagain EVT-003. The reference image is the existing approved extra-student sheet: STYLE, UNIFORM, SCALE OF ANATOMY and COLOR REFERENCE ONLY. Do not copy its group arrangement or repeat its faces. Do not include the cream background. This is additional group 07, not a sprite sheet of many separate groups.
GROUP CONTENT: THREE girls: one with a shoulder-length bob seen in rear three-quarter view, one with a low braided ponytail seen in side profile, one with chin-length straight hair with tucked ear seen in three-quarter view. A casual inward-facing cluster. One holds a simple dark navy schoolbag hanging from one shoulder, others empty-handed. Natural closed-mouth expressions and relaxed hands, no exaggerated gestures.
All wear plain modest WHITE short-sleeve collared school shirts with chest pocket, tucked into full-length relaxed DARK NAVY trousers; simple dark closed-toe flat school shoes. Gentle pale lavender watercolor shadows on white fabric. No skirts, neckties, logos or badges. Vietnamese teenage appearance, ordinary varied faces, natural slim-to-average proportions, no makeup or glamor, no main characters Phuong Anh/Hung/Huy.
Full-body head-to-complete-shoes for EVERY student, all figures inside canvas with generous transparent margins, ground contact on a common invisible level plane, natural standing eye-level camera. One compact coherent cluster centered in landscape or square framing appropriate to the group, use canvas efficiently without cutting hair, elbows or shoes. No walking, no motion, no dramatic action, nobody looks toward viewer. Natural hands, distinct limbs, avoid merging arms or floating fingers.
Hand-painted 2D manga watercolor exactly compatible with reference: delicate variable warm gray-brown linework, translucent muted watercolor pigments, restrained paper grain inside silhouettes, soft natural daylight from upper left. Background extras have restrained detail and contrast, no hard cel shading, no 3D or photorealism. OPAQUE skin and clothing.
Output REAL RGBA TRANSPARENT BACKGROUND outside the figures and in all open gaps. No white/cream paper rectangle, no scenery, no ground plane or shadows, no halo/glow, no painted checkerboard, no labels, no text, no UI, no borders. ONE group only.
```

