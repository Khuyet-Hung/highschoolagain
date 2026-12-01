# Phương Anh — toàn thân ở sân trường v001

- Ảnh: [phuong-anh-sprite-courtyard-fullbody-v001.png](phuong-anh-sprite-courtyard-fullbody-v001.png).
- Ngày tạo: 2026-12-01. Trạng thái: `da-duyet`; người dùng xác nhận “đồng ý” sau khi xem v001, duyệt ảnh toàn thân gồm tư thế, hướng nhìn và giày tối màu. Đã xuất cho game theo quy định tự xuất khi duyệt.
- Mục đích: lớp nhân vật tĩnh đứng xa trong SCN-EVT-003; góc ba phần tư nhìn về bên phải ảnh, không nhìn Hưng. Giữ ảnh gốc sprite hội thoại, không thay mẫu nhận diện.
- Tạo bằng công cụ tích hợp `image_gen.imagegen`, bật `transparent_background: true`.
- Tham chiếu thực đã đưa vào công cụ: [sprite cơ bản v002](phuong-anh-sprite-neutral-v002.png) cho nhận diện/trang phục; [bộ góc mặt](../references/phuong-anh-face-views-v001.png) cho hướng mặt; [nền sân trường](../../../backgrounds/san-truong/san-truong-panorama-v001.png) chỉ cho ánh sáng/phong cách.
- Quần dài được mở rộng từ mẫu cắt giữa đùi; giày tối màu bít mũi đế thấp được duyệt cùng ảnh v001.
- Đã xem kết quả: đủ tóc đến hai giày, tư thế đứng tự nhiên, hai tay thả, mặt và mắt nhìn sang phải. Không có cảnh nền hoặc UI.
- PNG 1024 × 1536, RGBA. Lấy mẫu alpha bằng System.Drawing: (0,0), (100,700), (250,700), (300,700), (900,700) = 0; điểm trong áo (512,500) = 253; sát đáy (512,1535) = 3. Có alpha thật; lấy mẫu không chứng minh toàn bộ viền sạch. Cần kiểm tra khi ghép trên sân trường, đặc biệt viền tóc và vùng sát chân; chưa tuyên bố đã hòa ảnh hoàn chỉnh.
- Chưa ghép vào cảnh hoặc xác nhận tỷ lệ khi thu nhỏ; không tự sửa mã nguồn.
- Nguồn công cụ: `C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-2a668d7e-592d-446d-b85a-ab36f4bfb90f.png`. Đã sao chép nguyên bản vào kho dự án.

## Bản xuất cho game

- Đích: [courtyard-fullbody.webp](../../../../game/assets/images/characters/phuong-anh/courtyard-fullbody.webp).
- Tool: `tools/image-export/`, WebP chất lượng 85, giới hạn nhân vật 2048 × 2048; bản xuất giữ kích thước 1024 × 1536 và alpha.
- Lệnh: `npm.cmd run image:export -- --input art/characters/phuong-anh/sprites/phuong-anh-sprite-courtyard-fullbody-v001.png --output characters/phuong-anh/courtyard-fullbody`.
- Nén thử rồi xuất thành công: 1.524.615 → 92.954 byte, giảm 93,9%. Giữ nguyên ảnh nguồn.
- Đã mở bản xuất và [ảnh kiểm tra trên nền kem](../checks/courtyard-fullbody-webp-check-v001.png): nét mặt, màu, tỷ lệ được giữ tốt, không thấy quầng màu rõ trên nền kiểm tra. So sánh từng pixel alpha giữa PNG nguồn và WebP: 0 pixel thay đổi. Chưa kiểm chứng hòa ảnh trên sân trường.

## Prompt cuối

```text
Use case: identity-preserve character sprite edit.
Create ONE full-body scene-specific variant of Phương Anh for highschoolagain EVT-003, by extending and changing the pose of reference image 1.
INPUT ROLES: Image 1 is the approved baseline character sprite: lock her identity, age, hair, body proportions, short-sleeve white collared school shirt with chest pocket and soft lavender watercolor shading, tucked into relaxed navy trousers. Image 2 is the approved facial turnaround: use its three-quarter view facing image-right for the face and gaze. Image 3 is the approved courtyard BACKGROUND LIGHTING AND PAINT STYLE reference ONLY; do not include any scenery in the output.
Single ordinary Vietnamese teenage schoolgirl, same soft oval face, rounded tapered chin, natural dark brown eyes and long straight dark hair with the same side part and cheek wisps. FULL BODY head to both complete shoes, generous transparent margins all around, upright natural proportions, standing calmly on level ground. Torso gently angled toward image-right; head turned farther toward image-right, natural three-quarter face, both pupils looking into the distance to the right, clearly NOT at the viewer. Quiet relaxed closed-mouth expression; she is unaware of the viewer and not flirting. Both arms resting loosely at her sides, empty natural hands. No dramatic action, no hair blowing. Complete long navy trousers and simple understated dark closed-toe flat school shoes (a proposed practical completion of the previously cropped outfit), no accessories, no bag.
Camera: standing student eye level with natural horizontal viewpoint, no overhead or low angle, no forced perspective. This cutout will later be composited small and far away in the upper-left courtyard: render the character clearly and large on the source canvas so it can be downscaled, do not draw a tiny character surrounded by huge empty space.
Style: faithfully match references 1 and 2, delicate warm gray-brown variable linework, translucent watercolor colors, subtle restrained texture inside the figure. Soft daylight harmonized with reference 3, skin and shirt opaque. Preserve her identity, not a redesigned generic anime girl.
Output isolated RGBA cutout with REAL transparent background, transparency outside actual silhouette including between arms and body and between legs. No colored halo, no diffuse glow, no aura, no checkerboard painted into the image, no paper background, no ground plane, no ground shadow, no buildings, no other people, no Hưng, no UI/text/watermark. Entire head, hair, hands, trousers, and both shoes fully inside the canvas. Do not reuse or copy the diffuse halo visible around reference 1. ONE character, ONE pose, no panels.
```

