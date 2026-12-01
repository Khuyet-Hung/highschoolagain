# Sân trường — tài nguyên nền

## Bản hiện có

| Ảnh | Thông số | Trạng thái |
|---|---|---|
| [san-truong-panorama-v001.png](san-truong-panorama-v001.png) | 1983 × 793 px, PNG RGB, không alpha; 3.169.955 byte | `da-duyet`: nền sân trường không người cho SCN-EVT-003 |

- Tạo ngày 2026-12-01 bằng công cụ tích hợp `image_gen.imagegen`.
- Dùng cho [SCN-EVT-003](../../../docs/specs/scenes/SCN-EVT-003-school-courtyard.md), theo [kịch bản EVT-003](../../../story/events/EVT-003.md).
- Người dùng đã duyệt bố cục hai khung nhìn và cho phép tạo nền không người. Ngày 2026-12-01, sau khi xem ảnh v001, người dùng xác nhận “ổn”; ghi nhận duyệt hình ảnh nền v001. Đây là phiên bản nền được chọn cho SCN-EVT-003; xác nhận này không duyệt thông số ghép thử, tài nguyên nhân vật hoặc việc tích hợp vào game.
- Nguồn: ảnh mới sinh từ mô tả, không có ảnh tham chiếu đầu vào; mẫu nền cũ tại `art/mockups/huy-courtyard-v001/` không còn ở đường dẫn đã ghi trong hướng dẫn.
- Phong cách theo skill vn-game-art: manga màu nước, nét mảnh, ánh sáng ban ngày dịu, trường vùng quê Đông Nam Bộ.
- Đã xem ảnh: không có người, chữ hoặc UI; có sân rộng, dãy phòng học hai tầng màu kem, cây nhiệt đới và khoảng trống bên trái để ghép nhân vật.
- Đã xuất bản tối ưu vào thư mục tài nguyên game theo yêu cầu ngày 2026-12-01; chưa sửa mã nguồn hoặc tích hợp sự kiện.

## Bản xuất cho game

- Tệp: [panorama.webp](../../../game/assets/images/backgrounds/san-truong/panorama.webp).
- Nguồn: `san-truong-panorama-v001.png`, phiên bản đã duyệt.
- Tool: `tools/image-export/`, xuất WebP chất lượng 85 theo cấu hình mặc định; giới hạn 1920 × 1080, giữ tỷ lệ, không cắt.
- Lệnh: `npm.cmd run image:export -- --input art/backgrounds/san-truong/san-truong-panorama-v001.png --output backgrounds/san-truong/panorama`.
- Đã chạy nén thử bằng `--dry-run`, sau đó xuất thành công. Kích thước bản xuất: 1920 × 768 px, không alpha.
- Dung lượng: 3.169.955 → 351.044 byte, giảm 88,9%.
- Đã mở bản WebP kiểm tra: bố cục, tỷ lệ, màu và nét màu nước được giữ tốt ở mức xem toàn ảnh; không thấy lỗi nén rõ rệt. Ảnh gốc được giữ nguyên.
- Các tọa độ pixel thử bên dưới tính theo ảnh gốc; khi dùng bản xuất phải quy đổi theo kích thước mới hoặc dùng tọa độ chuẩn hóa.

## Bố cục hai khung nhìn

Phương án người dùng duyệt: góc nhìn thứ nhất ở tầm mắt Hưng; khung đầu hướng vào sân và dãy lớp; chuyển sang trái để hé lộ Phương Anh ở xa, vùng trên trái. Học sinh và Phương Anh là lớp tĩnh riêng, không vẽ vào nền. Vùng dưới dành cho hộp thoại cố định.

Thông số thử để kiểm tra trên ảnh v001, chưa phải tọa độ chính thức trong engine:

- Khung hiển thị 16:9; lấy đủ chiều cao 793 px thì chiều rộng vùng nhìn xấp xỉ 1410 px.
- Khung đầu dùng phần bên phải: x khoảng 573–1983 px.
- Khung đích dùng phần bên trái: x khoảng 0–1410 px.
- Vùng dự kiến đặt Phương Anh: toàn bộ dáng nằm trong x khoảng 220–380 px, chân khoảng y=400–430 px; chiều cao thử khoảng 130–160 px. Tọa độ tính từ góc trên trái ảnh nền gốc.
- Vị trí này nằm ngoài khung đầu và thuộc phần trên trái khung đích. Cần kiểm tra bằng ảnh nhân vật thật trước khi chốt tỷ lệ.
- Khi ghép, các lớp dùng cùng hệ tọa độ và cùng biến đổi khung nhìn. Không dịch Phương Anh riêng để giả chuyển camera.
- Chưa tạo bản ghép để kiểm chứng độ hòa hợp nét, ánh sáng, tỷ lệ nhân vật hoặc bố trí nhóm học sinh.

## Nguồn ảnh gốc

`C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-a0702cd6-8d6c-46c6-a176-0d84b6466469.png`

Đã sao chép nguyên bản vào kho dự án, giữ nguyên nguồn do công cụ cung cấp.

## Prompt cuối

```text
Use case: illustration-story.
Create ONE empty reusable background painting for the Vietnamese visual novel highschoolagain, scene EVT-003. Subject: a spacious ordinary rural southeastern Vietnamese public high-school courtyard viewed from a new student's standing eye level just inside the entrance, looking into the campus. No people anywhere.
Composition: wide horizontal panoramic source background, approximately 5:2 aspect ratio, designed for TWO overlapping 16:9 camera crops at the same eye height. The initial crop uses the right-hand portion, with a broad open courtyard in the center and modest classroom blocks in the distance. A later camera pans LEFT to reveal the left-hand part of this SAME continuous courtyard. Reserve an uncluttered distant standing area in the upper-left quadrant of that left-hand crop, around x=15% of the full panorama, ground contact around y=50%, where a small full-body schoolgirl can later be composited. Do NOT draw the girl, markers, or placeholders. Keep that area readable with a simple subdued backdrop and no tree trunks, benches, or columns crossing it. Ground perspective must be consistent across the panorama; horizontal, natural eye level, no fisheye, no aerial viewpoint. Broad quiet paved ground in the lower third leaves room for a separately rendered dialogue box. Architecture: restrained pale cream two-storey classroom blocks, shaded open corridors, simple railings and regular doors/windows, modest tile roofs, tropical leafy shade trees around the courtyard margins; believable everyday Vietnamese school, not a monumental luxury campus. The viewer is already inside the entrance; no gate frame obscuring the view.
Style: hand-drawn 2D manga watercolor background, delicate variable warm gray/brown linework, translucent watercolor pigment, gentle controlled washes, subtle paper texture within the painting. Soft natural daytime light, pale sky blue, muted foliage green and warm cream; quiet nostalgic everyday atmosphere. Distant details softened, foreground ground subtly textured without excessive noise. Full-bleed image to every edge.
Constraints: EMPTY BACKGROUND ONLY, no humans, no silhouettes, no animals, no foreground hands/body, no portraits or reflections, no character shadows. No dialogue box, no UI, no crop guides, no text, no lettering or school signs, no watermark, no paper border, no vignetting, no pink cherry blossoms, no Japanese school motifs, no photorealism, no 3D, no hard cel shading. One coherent panorama, NOT a diptych or two separate views.
```

