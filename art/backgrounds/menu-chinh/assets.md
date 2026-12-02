# Menu chính — nền sạch v001

- Ảnh nguồn: [menu-chinh-background-v001.png](menu-chinh-background-v001.png), PNG RGB 1672 × 941 px.
- Ngày tạo: 2026-12-01. Người dùng chọn lại [menu concept v001](../../scenes/main-menu/main-menu-concept-v001.png) và yêu cầu làm menu game trước. Nền này là biến thể kỹ thuật bỏ chữ/nút để triển khai mẫu đã chọn; chưa có lượt duyệt hình riêng cho nền sạch.
- Công cụ: `image_gen.imagegen`; tham chiếu thực là concept v001. Giữ nền sân trường và lớp giấy kem trái, bỏ toàn bộ UI trong ảnh.
- Đã xem đầu ra nguồn và WebP: không còn chữ/nút/icon; kiến trúc và lớp màu nước phù hợp mẫu. AI có thể vẽ lại tiểu tiết, không khẳng định pixel nền trùng với concept.
- Bản dùng trong game: [background.webp](../../../game/assets/images/backgrounds/menu-chinh/background.webp), 1672 × 941, WebP chất lượng 85, không alpha.
- Tool xuất: `tools/image-export/`, đã chạy dry-run rồi xuất; 2.781.888 → 292.604 byte, giảm 89,5%.
- Lệnh: `npm.cmd run image:export -- --input art/backgrounds/menu-chinh/menu-chinh-background-v001.png --output backgrounds/menu-chinh/background`.
- Đã mở kiểm tra bản xuất và xem trong màn menu chạy trên Edge; giữ ảnh gốc.
- Nguồn công cụ: `C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-b2e29e3f-2dd9-439d-9b01-1710641ab0c6.png`.

## Prompt cuối

```text
Edit this approved main-menu mockup into a CLEAN BACKGROUND-ONLY asset for the same game interface.
Preserve the exact same full-bleed 16:9 composition, Vietnamese school courtyard, classroom blocks, tropical trees, sky, shadows, watercolor texture, warm colors, and the soft warm ivory paper wash on the LEFT side. Keep the pale leafy decorative silhouettes along the far left edge and the upper-left overhanging foliage.
REMOVE ALL interface content: the entire title HIGH SCHOOL AGAIN, the orange brush underline, every menu label, the green pill button, the small dark leaf pointer beside the button, and both bottom-right sound/fullscreen icons. Restore clean pale ivory watercolor wash underneath the removed left-side UI, and restore matching ground under the removed bottom-right icons. No text, no letters, no symbols, no icons, no buttons, no outlines or placeholders. Do not add people or change the architecture. The left 38% remains softly washed with ivory for future HTML text; do not remove that wash and do not change its natural gradient into the courtyard. Same painting, only the UI removed, not a new school design. Output ONE opaque clean background image.
```

