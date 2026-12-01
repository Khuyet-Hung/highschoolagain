# EVT-003 — xem ghép học sinh nền v001

- Ảnh: [evt-003-courtyard-students-preview-v001.png](evt-003-courtyard-students-preview-v001.png).
- Ngày tạo: 2026-12-01; `chua-duyet`, dùng duyệt bố cục ghép lớp, không phải CG hoặc ảnh nền mới cho game.
- Công cụ: `image_gen.imagegen`, không bật nền trong suốt cho bản xem.
- Ảnh đầu vào thực: [bố cục Phương Anh v002](evt-003-phuong-anh-preview-v002.png) đã duyệt vị trí/độ lớn; [ba nhóm học sinh nền v001](../../characters/hoc-sinh-nen/sprites/hoc-sinh-nen-ba-nhom-v001.png) đã duyệt.
- Đã xem kết quả: đủ tám người gồm Phương Anh và bảy học sinh nền chia ba nhóm; các nhóm không che cô. Phương Anh đứng riêng bên trái, giữ hướng nhìn sang phải. Sân phía dưới còn thoáng, không có UI hoặc lời thoại.
- Quan sát vị trí xấp xỉ tính theo khung preview: Phương Anh tâm x24%, chân y61%, dáng cao 18%; nhóm ba bên trái tâm x10,5%, chân y63%, dáng cao 17%; nhóm hai nữ ở giữa tâm x41,5%, chân y61%, dáng cao 14%; nhóm hai nam bên phải tâm x81%, chân y67%, dáng cao 21%. Đây là ước lượng từ bản xem, chưa phải tọa độ engine.
- Thứ tự lớp triển khai dự kiến: nền → nhóm học sinh nền → Phương Anh → UI cố định. Ảnh nguồn riêng vẫn giữ nguyên và đã có bản WebP cho game.
- Giới hạn: ảnh ghép bằng AI có thể vẽ lại chi tiết; không đảm bảo giữ pixel hay crop chính xác của nền/nhân vật, không dùng làm mẫu nhận diện. Chưa kiểm chứng chuyển camera giữa khung đầu và khung đích bằng lớp nguồn.
- Bản này chỉ để kiểm tra/duyệt nên lưu trong `art/`, chưa xuất cho game hoặc tích hợp mã nguồn.
- Nguồn công cụ: `C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-bfcb0007-4e07-4d2a-a8e4-d7491d3b58d8.png`; sao chép nguyên bản.

## Prompt cuối

```text
Use case: compositing. EDIT image 1, the approved scene-layout preview of the Vietnamese watercolor school courtyard with Phuong Anh standing alone on the left. Image 2 supplies THREE APPROVED GROUPS of background student sprites, seven people total, on a transparent canvas.
Keep image 1's composition and architecture intact: same trees, classroom blocks, sky, paving, lighting, camera crop, watercolor style. MOST IMPORTANT: keep Phuong Anh EXACTLY in her existing location and size, near x24% of width with feet at y61% of height; do not change her face, clothes, pose or rightward gaze. She remains separate and unaware of the others. No one approaches or looks at her.
Only add the seven students from image 2 as three compact groups scattered in the school courtyard:
- LEFT group of three (two boys one girl from the left of image 2): place small and distant near the extreme left of the courtyard, centered approximately x8%, feet at y60%, figure heights approximately 16%. Fully visible, no overlap with Phuong Anh.
- CENTER group of two girls from image 2: place beyond the open central courtyard near the covered walkway, centered approximately x41%, feet at y59%, figure heights approximately 15%. Do not overlap Phuong Anh, the central tree trunk or each other.
- RIGHT group of two boys from image 2: place centered around x80%, feet at y65%, figure heights approximately 18%, in front of the right classroom area, with clear readable silhouettes.
Use the exact approved clothing and poses of the supplied extras, all full-length navy trousers and white short-sleeve shirts. Scale and light the groups naturally for their ground positions. Preserve natural proportions and soft watercolor detail; do not make extras more detailed, saturated or contrasty than Phuong Anh. Transparent pixels in the supplied sprite sheet are NOT scenery: discard them entirely. Add only subtle consistent ground-contact shadows for the students. Leave clear visual breathing room around Phuong Anh (especially x17-32% of image width), and retain broad empty ground in the lower quarter for a separately rendered dialogue box. Eight people total including the existing Phuong Anh. No new named characters, no Hưng, no foreground body, no UI, no dialogue box, no text or watermark. One opaque full-bleed landscape preview, same 16:9 composition as image 1, not a sprite sheet or divided panels.
```

