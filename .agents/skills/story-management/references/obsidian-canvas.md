# Sơ đồ Obsidian Canvas

## Nguồn nội dung

Ghi chú Markdown lưu nội dung và quan hệ. Canvas lưu góc nhìn, vị trí, kích thước, nhóm và các cạnh biểu diễn quan hệ đã có trong ghi chú. Thẻ sự kiện liên kết tới file thay vì chép lại kịch bản. Thẻ chữ chỉ dùng cho chú giải hoặc ghi rõ là câu hỏi/đề xuất.

Graph view mặc định của Obsidian giúp duyệt liên kết, nhưng không tự diễn giải `relations` hay logic AND/OR. Không hứa rằng một vault Markdown tự có sơ đồ nhân quả có nhãn hoặc bộ kiểm tra logic.

## Chọn góc nhìn

- Tổng quan: tuyến và mốc chương; lược chi tiết có chủ đích.
- Theo tuyến hoặc chương: các sự kiện cùng điều kiện giao tuyến liên quan.
- Theo nhân vật: những cảnh và thay đổi nhận thức của người đó.
- Vùng ảnh hưởng: sự kiện được sửa cùng nguyên nhân, hậu quả trực tiếp; mở rộng nơi ảnh hưởng lan tiếp.

Ghi phạm vi và những phần lược bỏ trong chú giải. Nút bị ẩn không có nghĩa quan hệ không tồn tại. Với nhiều cạnh phụ thuộc, thể hiện rõ nhóm “tất cả” hoặc “ít nhất một”; không dùng bố cục để ngầm quyết định logic.

## Tạo hoặc cập nhật file

Canvas dùng JSON theo đặc tả mở [JSON Canvas](https://jsoncanvas.org/spec/1.0/); hướng dẫn [Obsidian Canvas](https://obsidian.md/help/Plugins/Canvas). Khi cần tính năng định dạng chưa rõ, đọc đặc tả thay vì đoán.

- Dùng thẻ loại `file` để tham chiếu ghi chú; đường dẫn tính từ gốc vault Obsidian, không từ thư mục chứa Canvas. Xác định gốc vault trước khi ghi.
- Ánh xạ ID thực thể thành ID thẻ ổn định; ID cạnh cũng ổn định và duy nhất trong Canvas. Tham chiếu `fromNode`/`toNode` phải tồn tại.
- Gắn nhãn quan hệ tiếng Việt, giữ hướng đúng theo schema. Các quan hệ tham khảo không được trình bày như nhân quả. Với nhánh có điều kiện, ghi điều kiện ở nhãn cạnh hoặc chú giải liên quan.
- Khi cùng cặp nút có nhiều quan hệ, giữ sự khác biệt bằng nhãn hoặc cạnh riêng. Không bỏ mất điều kiện vì muốn sơ đồ gọn.
- Giữ vị trí, kích thước, nhóm, màu và trường không liên quan của thẻ đang có. Chỉ bố trí thẻ mới gần phần liên quan; không tự sắp lại toàn bộ sơ đồ.
- Cập nhật các Canvas có liên quan đến thay đổi được phép. Nếu chỉ làm một phần kho, báo rõ phạm vi và phần chưa đồng bộ; không tuyên bố toàn kho đã đồng bộ.
- Không tự cài plugin, xây bộ sinh graph hoặc công cụ mới khi yêu cầu chỉ là cập nhật sơ đồ. Có thể cập nhật trực tiếp file khi khối lượng nhỏ; tự động hóa là công việc riêng khi được yêu cầu.

## Kiểm tra

Đọc lại JSON bằng parser có sẵn, kiểm tra ID trùng, đầu cạnh tồn tại, file tham chiếu hợp lệ, nhãn/hướng khớp ghi chú và không có thẻ nội dung cũ sau đổi tên. Phân biệt kiểm tra dữ liệu với việc đã xem sơ đồ trên Obsidian. Nếu có thể mở xem trong phạm vi được phép, kiểm tra chữ, cạnh chồng chéo và khả năng đọc; nếu chưa xem, nói rõ giới hạn đó.
