# Menu chính — danh mục và thiết kế được chọn

## Mẫu được chọn để triển khai

- Ngày 2026-12-01 người dùng gửi lại ảnh v001, xác nhận “thôi dùng ảnh này” và yêu cầu làm menu game trước: `da-duyet` cho hướng menu v001, gồm chữ serif, màu xanh/kem và bố cục sân trường. V002 không được chọn.
- Đã dựng menu tương tác bằng React/CSS trong [GameApp](../../../src/app/GameApp.tsx) và [menu.css](../../../src/features/menu/menu.css); chữ/nút là HTML thật, lá và gạch trang trí là SVG.
- Dùng [nền sạch tách từ mẫu](../../backgrounds/menu-chinh/menu-chinh-background-v001.png) và [danh mục/nén](../../backgrounds/menu-chinh/assets.md); không import ảnh concept có chữ vào game.
- Trang gốc mở menu; Bắt đầu chạy nội dung EVT-003 hiện có, Cài đặt lưu tốc độ chữ và lựa chọn âm thanh, Giới thiệu mở hộp thoại, icon toàn màn hình dùng API trình duyệt. Tải game hiện báo chưa có bản lưu cho phần truyện này, Tiếp tục bị khóa. Chưa nối lưu/tải tiến trình truyện hoặc nhạc nền.
- Màn phát triển được tách sang `/dev` trong Vite dev; bản build không đóng gói các màn thử và ảnh Huy chỉ dùng thử.
- Đã xem ảnh chụp màn menu thực tế ở kích thước 1672 × 941 để đối chiếu mẫu v001. Font dùng Georgia cho tiêu đề và Times New Roman cho nhãn tiếng Việt; không khẳng định là font chính xác của ảnh AI.
- Kiểm tra triển khai: build thành công, 135 kiểm thử logic đạt; 15 ca Edge cho menu và các màn liên quan đạt, hai ca production offline đạt. Ảnh chụp kiểm tra trong `test-results/main-menu-desktop.png`, `main-menu-landscape.png`; không đưa ảnh kiểm tra tự động vào bản game.

## Bản chỉnh v002

- [main-menu-concept-v002.png](main-menu-concept-v002.png), `chua-duyet`: sửa font và nút theo góp ý người dùng; chữ sans-serif gọn, nút chữ nhật bo nhẹ, bỏ serif nghiêng, gạch cam và lá chỉ mục.
- [Thông tin/prompt v002](main-menu-concept-v002.md). Tạo bằng imagegen từ v001, chưa triển khai code. V001 giữ để đối chiếu; người dùng nhận xét font và nút lỗi thời, chưa duyệt.

- Ảnh: [main-menu-concept-v001.png](main-menu-concept-v001.png).
- Ngày tạo: 2026-12-01; trạng thái: `da-duyet` về hướng thiết kế theo xác nhận chọn lại v001. Ảnh này là concept đối chiếu; màn menu tương tác dùng code và nền sạch riêng.
- Người dùng yêu cầu tưởng tượng menu game và tạo một ảnh thử; chỉ tạo/lưu ảnh và thông tin, không sửa mã game.
- Công cụ: `image_gen.imagegen`, nền kín.
- Tham chiếu thật: [nền sân trường v001 đã duyệt](../../backgrounds/san-truong/san-truong-panorama-v001.png), dùng kiến trúc, màu và chất liệu; menu/title là đề xuất mới.
- Bố cục: tiêu đề HIGH SCHOOL AGAIN phía trên trái, nền giấy kem chuyển mềm sang sân trường; menu dọc xanh lá đậm, Bắt đầu được chọn; biểu tượng âm thanh/toàn màn hình phía dưới phải.
- Các mục đề xuất: Bắt đầu, Tiếp tục, Tải game, Cài đặt, Giới thiệu. Đây là thiết kế hình ảnh, không xác nhận các chức năng đã có.
- Đã xem kết quả: menu dễ đọc, chữ tiếng Việt đủ dấu ở mức xem toàn ảnh, không thấy nhân vật hoặc nhãn kỹ thuật.
- Nếu triển khai, tách UI thành chữ/nút bằng code trên ảnh nền riêng; không dùng ảnh concept có chữ làm toàn bộ giao diện tương tác.
- Nguồn: `C:/Users/phiph/.codex/generated_images/01a2308a-7d5b-74d2-9ab3-247be7249d76/exec-5d421c7f-f94d-482f-a93f-35e2ed2ef498.png`. Đã sao chép nguyên bản, giữ nguồn.

## Prompt cuối

```text
Use case: ui-mockup. Create ONE polished main-menu concept image for the Vietnamese visual novel "HIGH SCHOOL AGAIN". A single 16:9 landscape full-screen game interface, not a browser window or a device mockup.
INPUT IMAGE ROLE: the approved empty watercolor courtyard background of this game's Vietnamese rural high school. Use it as the actual menu backdrop, preserving the recognizable cream classroom blocks, red tile roofs, lush tropical shade trees and soft watercolor style; reframe to 16:9 naturally. Do not add characters or new narrative elements.
Art direction: tender, nostalgic, unhurried schooldays, understated hand-painted manga watercolor. Airy pale sky, soft leaf greens and warm cream, delicate paper grain and dappled daylight. Professional indie visual novel title screen, evocative but legible. The courtyard remains visible especially on the RIGHT 60% of the screen.
UI composition: on the LEFT 38-40% a graceful softly feathered warm ivory translucent wash, fading into the courtyard without a hard rectangular edge, just enough contrast for text. This is not a dashboard or a stack of cards. Generous quiet margins, balanced typography. At upper-left, around x9% y18%, large elegant dark forest-green title on two lines, exact text:
"HIGH SCHOOL"
"AGAIN"
Use a refined editorial serif for HIGH SCHOOL and a slightly larger gently expressive italic serif for AGAIN, readable with intentional spacing; tiny warm terracotta brush underline accent under AGAIN. No extra tagline or invented subtitle.
Below the title, around x11% starting y46%, a restrained vertical menu with five clearly readable Vietnamese choices, exact diacritics and exact text, one per row:
"Bắt đầu"
"Tiếp tục"
"Tải game"
"Cài đặt"
"Giới thiệu"
"Bắt đầu" is selected: modest muted deep-green rounded horizontal highlight, warm ivory lettering, a very small simple leaf pointer at its left. Other choices are plain deep-green text without chunky containers, neat consistent spacing, understated hover-ready feel. The menu is compact and easy to scan, ample room around it. Fonts support Vietnamese accents properly. No game code, no technical/debug controls or sample labels.
At the bottom-right, two very small tasteful outline icons for sound and fullscreen, aligned on one baseline with ample edge inset. No platform logos, no fake copyright, no version number, no advertisements, no counters, no exit button, no screenshot framing. No visible dialogue box, no characters, no photographic textures, no glossy 3D, no neon, no thick borders. Full-bleed finished CONCEPT SCREEN including the UI, one single image.
```

