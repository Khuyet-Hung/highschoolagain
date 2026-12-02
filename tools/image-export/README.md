# Xuất ảnh cho game

Tool đọc ảnh trong `art/`, thu nhỏ và nén trước khi lưu vào `src/assets/images/`.
Không sửa ảnh gốc. Chỉ xuất những ảnh được chỉ định; việc xuất không tự đánh dấu ảnh đã duyệt.

## Chạy

Sau khi cài dependency bằng `npm.cmd ci`, chạy từ gốc dự án:

```powershell
npm.cmd run image:export -- --input art/characters/huy/sprites/huy-sprite-neutral-v001.png --output characters/huy/dong-phuc-neutral --dry-run
```

`--dry-run` thực hiện nén thử, báo kích thước và dung lượng nhưng không lưu tệp.
Bỏ cờ này để lưu `src/assets/images/characters/huy/dong-phuc-neutral.webp`.
Ảnh đầu vào có thể là PNG, JPEG, WebP hoặc AVIF tĩnh.

```powershell
npm.cmd run image:export -- --input art/mockups/huy-courtyard-v001/courtyard-background-v001.png --output backgrounds/san-truong/buoi-sang
```

Các tùy chọn:

- `--width 1600 --height 900`: giới hạn kích thước; giữ tỷ lệ, không cắt và không phóng lớn.
- `--quality 90`: chất lượng WebP từ 1 đến 100. Chất lượng cao thường làm tăng dung lượng.
- `--lossless`: WebP không mất dữ liệu sau bước thu nhỏ. Bước thu nhỏ vẫn thay đổi pixel.
- `--format png`: xuất PNG nén không mất dữ liệu sau bước thu nhỏ; có thể nặng hơn WebP. `--quality` và `--lossless` không điều chỉnh PNG.
- `--overwrite`: cho phép thay ảnh đích đã tồn tại. Mặc định tool báo lỗi và giữ bản cũ.
- `--help`: xem cách dùng.

Tên đích tương đối với thư mục xuất, bắt đầu bằng `characters/`, `objects/`, `backgrounds/` hoặc `scenes/`.
Có thể bỏ đuôi tệp; nếu ghi đuôi thì phải khớp `--format`.
Các đường dẫn tương đối được tính từ gốc dự án.
Đường dẫn có khoảng trắng cần đặt trong dấu nháy kép.

## Cấu hình

Sửa [config.json](config.json) trong thư mục tool để đổi thư mục nguồn/đích, định dạng, chất lượng và giới hạn theo loại ảnh. Đường dẫn nguồn/đích trong cấu hình vẫn tính từ gốc dự án.
Các kích thước hiện tại chỉ là mặc định của tool, chưa phải quy chuẩn mỹ thuật đã duyệt của game.
Tool giữ nền trong suốt, tự áp dụng hướng EXIF và bỏ metadata không cần thiết.
WebP mặc định có mất dữ liệu màu; kiểm tra nét mặt, nét vẽ và viền alpha trước khi chọn dùng.
Tool báo dung lượng trước/sau; ảnh vốn nhỏ có thể tăng dung lượng khi chuyển định dạng.

## Dùng trong Vite

Ảnh xuất nằm ngoài `public/`. Import ảnh từ source để Vite đưa ảnh được tham chiếu vào bản build:

```ts
// Ví dụ từ src/dev/fixtures/sceneFixture.ts
import huy from '../../assets/images/characters/huy/dong-phuc-neutral.webp'
```

Không dùng chuỗi URL `/src/assets/images/...` trực tiếp vì Vite không phục vụ thư mục này như `public/`.
Không import lại ảnh gốc trong `art/` nếu muốn bản build dùng ảnh tối ưu.
Tool chỉ xuất ảnh; chưa tự đổi import của cảnh hiện có, chưa chuyển hoặc xóa kho ảnh cũ.

Kiểm tra tool: `npm.cmd run test:images`.

Thư viện xử lý: [sharp resize](https://sharp.pixelplumbing.com/api-resize/), [sharp output](https://sharp.pixelplumbing.com/api-output/).
