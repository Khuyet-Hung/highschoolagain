# Lưu ảnh nguồn và xuất ảnh cho game

## Hai nơi lưu

- `art/`: kho ảnh gốc, mẫu tham chiếu, bản thử và lịch sử phiên bản cho AI và người dùng.
- `game/assets/images/`: bản đã tối ưu để chạy game. Chỉ xuất ảnh được chọn dùng; không sao chép toàn bộ kho `art/` sang đây.

Yêu cầu tạo/chỉnh ảnh của dự án bao gồm lưu kết quả vào kho nguồn và ghi thông tin tương ứng. Ảnh mới mặc định chưa duyệt.

## Tự xuất khi người dùng duyệt

Theo yêu cầu ngày 2026-12-01, khi người dùng duyệt một ảnh hoặc bộ ảnh dùng cho game (kể cả xác nhận ngắn như “ổn”, “ok” trong ngữ cảnh duyệt ảnh), ghi nhận đúng phiên bản rồi tự chạy `tools/image-export/` và lưu bản tối ưu vào `game/assets/images/` ngay trong lượt đó, không hỏi lại quyền nén hoặc lưu. Giữ ảnh gốc trong `art/`, mở kiểm tra bản xuất và cập nhật `assets.md` với nguồn/đích, thông số, dung lượng trước/sau và kết quả kiểm tra theo quy trình bên dưới.

Chỉ duyệt bố cục, ý tưởng hoặc một phần tạo hình chưa đồng nghĩa duyệt toàn bộ ảnh để dùng trong game. Concept, bộ góc mặt và ảnh chỉ dùng tham chiếu tiếp tục lưu trong `art/`; chỉ xuất khi được chọn dùng trong game. Nếu người dùng yêu cầu chỉ xem, chưa xuất hoặc không lưu, làm theo yêu cầu đó. Không tự xuất lại toàn bộ kho ảnh đã duyệt từ trước.

Nếu bản game đã tồn tại và danh mục xác định đó là bản xuất của cùng tài nguyên đang được duyệt phiên bản mới, quyền duyệt phiên bản mới bao gồm cập nhật đúng bản xuất đó bằng `--overwrite`; giữ lịch sử nguồn trong `art/`. Nếu không xác định được quan hệ này, chọn tên biến thể riêng để tránh ghi đè nhầm. Nếu bản xuất hiện có đã khớp nguồn và thông số, kiểm tra rồi dùng lại, không nén lặp.

Quyền tự xuất ảnh đã duyệt không bao gồm sửa import, cấu hình build hoặc tích hợp sự kiện vào mã game. Nếu tool lỗi hoặc ảnh xuất không đạt, báo rõ phần chưa hoàn tất; không ghi nhận đã xuất thành công.

## Thư mục cố định cho ảnh mới

```text
art/
├── characters/<nhan-vat>/
│   ├── references/          # Bộ góc mặt, ảnh tham chiếu riêng
│   ├── concepts/            # Các phương án tạo hình
│   ├── sprites/             # Tư thế, trang phục, biểu cảm
│   └── assets.md            # Danh mục ảnh và mẫu được chọn
├── objects/<vat-the>/
│   └── assets.md
├── backgrounds/<dia-diem>/
│   └── assets.md
└── scenes/<ma-canh>/
    └── assets.md            # CG, bản xem ghép và thông tin bố cục
```

Ảnh vật thể và background đặt trực tiếp trong thư mục chủ thể, cạnh `assets.md`. CG và bản xem ghép đặt trong thư mục cảnh. Background, sprite và vật thể tái sử dụng vẫn nằm ở thư mục loại tương ứng; danh mục cảnh ghi liên kết tới chúng.

Đặt ảnh vào thư mục theo chức năng, không theo trạng thái duyệt. Concept được duyệt vẫn ở `concepts/`; ghi đường dẫn làm mẫu trong danh mục, không tạo thêm bản sao chỉ để đặt vào `references/`.

Ảnh kiểm tra sáng/tối và bản bị loại vẫn thuộc chủ thể; nếu cần tách, dùng `checks/` và `archive/` bên trong thư mục chủ thể. Không phát sinh các thư mục song song ở gốc `art/` cho từng lượt thử.

Quy tắc này áp dụng cho đầu ra mới. Ảnh cũ tại `art/references/`, `art/mockups/`, `alpha-clean-v001/`... vẫn có thể được tham chiếu đúng đường dẫn hiện có; không tự di chuyển, đổi tên hoặc xóa ảnh cũ. Khi tạo biến thể mới từ ảnh cũ, lưu biến thể theo cấu trúc mới và ghi nguồn cũ trong danh mục.

## Tên và thông tin ảnh

- Dùng tên chữ thường không dấu, phân tách bằng dấu gạch ngang; giữ tên chủ thể nhất quán với hồ sơ hiện có.
- Ảnh nguồn dùng mẫu `<chu-the>-<loai-hoac-bien-the>-vNNN.<duoi>`, ví dụ `huy-sprite-dong-phuc-vui-v001.png`, `xe-dap-nghieng-v001.png`, `san-truong-buoi-sang-v001.png`.
- Kiểm tra phiên bản đã tồn tại trước khi lưu; tăng phiên bản, không ghi đè ảnh nguồn. Giữ bản gốc do công cụ cung cấp; sprite có alpha ưu tiên PNG.
- Tạo/cập nhật `assets.md` của chủ thể với đường dẫn ảnh, phiên bản, trạng thái (`chua-duyet`, `da-duyet`, `bi-loai`), phạm vi duyệt, ảnh nguồn/tham chiếu, công cụ và prompt cuối. Ghi thông số kích thước/alpha và lỗi còn thấy nếu đã kiểm tra. Danh mục chỉ rõ mẫu nhận diện hiện hành và phiên bản được chọn cho từng mục đích.
- Khi người dùng duyệt một ảnh đã có, cập nhật đúng mục; không suy ra các ảnh khác cũng được duyệt. Liên kết hồ sơ mỹ thuật hiện có tới danh mục khi cần, không sửa dữ kiện cốt truyện.

## Xuất bản dùng trong game

Đọc [hướng dẫn tool](../../../../tools/image-export/README.md) và cấu hình `tools/image-export/config.json` trước khi xuất. Cấu hình là nơi lấy thư mục nguồn/đích, định dạng, chất lượng và giới hạn kích thước; không tự tạo thêm cấu hình ở gốc dự án hoặc sửa mặc định chỉ để xử lý một ảnh.

1. Chọn đúng phiên bản đã duyệt hoặc được người dùng chỉ định xuất thử. Lấy ảnh gốc trong `art/`, không nén lặp từ bản đã tối ưu trong game.
2. Chọn đích trong `characters/`, `objects/`, `backgrounds/` hoặc `scenes/`, kèm chủ thể và biến thể. Bản game dùng tên ổn định, ví dụ `characters/huy/dong-phuc-vui.webp`; lịch sử phiên bản nằm trong kho nguồn.
3. Chạy tool từ gốc dự án; dùng các cờ kích thước/chất lượng nếu yêu cầu hiện tại cần khác mặc định. Ví dụ dưới đây là mẫu lệnh, thay bằng đường dẫn thực tế và chỉ chạy khi đã có ảnh:

   ```powershell
   npm.cmd run image:export -- --input art/characters/huy/sprites/huy-sprite-dong-phuc-vui-v001.png --output characters/huy/dong-phuc-vui --dry-run
   ```

4. Xem kích thước và dung lượng báo về; bỏ `--dry-run` để lưu bản xuất. Chỉ thêm `--overwrite` khi yêu cầu hiện tại cho phép thay ảnh tương ứng trong game; không thay các ảnh khác. Không chép ảnh gốc thẳng vào thư mục game để bỏ qua bước tối ưu.
5. Mở bản xuất để kiểm tra nét mặt, nét vẽ, màu, tỷ lệ và viền alpha. Với bộ biểu cảm, dùng cùng thông số xuất để giữ khung và kiểm tra chuyển ảnh. Nếu lỗi, điều chỉnh có mục tiêu; không báo đạt chỉ vì lệnh chạy thành công. Nếu dung lượng tăng, báo rõ hoặc điều chỉnh phù hợp yêu cầu, không khẳng định luôn giảm.
6. Ghi đường dẫn nguồn/đích, thông số xuất và kết quả kiểm tra trong danh mục. Bàn giao đường dẫn cùng dung lượng trước/sau và trạng thái duyệt. Xuất thử không tự nâng ảnh thành mẫu đã duyệt.

Tool dùng sharp cho bước thu nhỏ/nén kỹ thuật, giữ tỷ lệ và alpha, không cắt hoặc phóng lớn. Không dùng bước này để thay đổi tạo hình hoặc làm sạch ảnh thay cho quy trình tạo/chỉnh ảnh. Kích thước mặc định của tool chưa phải quy chuẩn mỹ thuật toàn game.

Khi được yêu cầu tích hợp vào dự án Vite, import bản trong `game/assets/images/` từ source để Vite đóng gói; không dùng URL trực tiếp `/game/assets/images/...`. Ảnh gốc được import từ `art/` vẫn sẽ đi vào build, nên phải thay đúng tham chiếu khi thực hiện tích hợp. Không tự di chuyển kho ảnh, sửa source hoặc cấu hình build trong yêu cầu chỉ tạo/xuất ảnh.

Mã tool, cấu hình, kiểm tra và hướng dẫn ở chung trong `tools/image-export/`. Tool mới cho dự án cũng phải có thư mục riêng trong `tools/`, không rải các tệp hỗ trợ ra gốc dự án.
