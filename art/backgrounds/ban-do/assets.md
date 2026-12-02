# Bản đồ chọn địa điểm

## ban-do-concept-v004

- Ảnh: `ban-do-concept-v004.png`; trạng thái: `da-duyet`.
- Người dùng xác nhận “chốt bản này” ngày 02/12/2026. Đây là phiên bản được chọn làm nền bản đồ: gồm bố cục, chất liệu màu nước, công trình, dải cát cạnh trường, người và vật trang trí. Các nhân vật nền không xác định lịch sinh hoạt hoặc sự kiện truyện.
- Ngày tạo: 02/12/2026; công cụ: image_gen tích hợp, chỉnh từ `ban-do-concept-v003.png`.
- Prompt cuối: `ban-do-concept-v004.prompt.txt`.
- Yêu cầu: thêm người và vật rải rác để bản đồ sinh động hơn.
- Kiểm tra trực quan: thêm học sinh trong sân trường và gần net, người đi bộ/đạp xe trên đường, người mua bán ở tạp hóa và người đi trên bãi biển. Có xe máy, ghế nhựa, dây phơi, chậu cây và chó mèo nhỏ. Người là nhân vật nền vô danh, không đại diện nhân vật truyện hoặc sự kiện chính thức.
- Giữ góc nhìn, tiệm net và dải cát cạnh trường từ v003; lối vào và các trục đường còn nhìn rõ. Giới hạn: người và vật được vẽ liền vào tranh tĩnh, chưa phải lớp tương tác hay chuyển động riêng; chưa kiểm tra vùng bấm trong game.
- Bản dùng trong game: `src/assets/images/backgrounds/ban-do/ban-do.webp`, xuất bằng `tools/image-export/` từ PNG v004, WebP quality 85, giới hạn 1920 × 1080, giữ nguyên kích thước thực 1672 × 941.
- Dung lượng nguồn 3.498.055 byte; bản xuất 481.772 byte; giảm 86,2%. Đã mở kiểm tra bản WebP: bố cục, màu, người/vật và bảng INTERNET giữ rõ ở kích thước hiển thị, không có lỗi hình ảnh đáng kể quan sát được.
- Đã tích hợp trong bản thử `src/features/map/LocationMap.tsx` với năm điểm chọn, dấu vị trí và bảng xem trước di chuyển. Truy cập qua nút Thử bản đồ ở menu hoặc `/?map=1`. Chưa nối mạch truyện. Giữ các phiên bản cũ để đối chiếu.

## ban-do-concept-v003

- Ảnh: `ban-do-concept-v003.png`; trạng thái: `chua-duyet`.
- Ngày tạo: 02/12/2026; công cụ: image_gen tích hợp, chỉnh sửa từ v002.
- Prompt cuối: `ban-do-concept-v003.prompt.txt`.
- Yêu cầu: thiết kế lại tiệm net theo ảnh nét cỏ Việt Nam, thêm bãi cát giữa trường và biển để trường không như sát mép rơi xuống nước.
- Ảnh đầu vào: `ban-do-concept-v002.png` và `references/itu-vietnam-internet-cafe.jpg`.
- Ảnh tham khảo từ ITU: https://www.itu.int/ITU-D/ict/cs/photos/vietnam/index.html ; ảnh gốc https://www.itu.int/ITU-D/ict/cs/photos/vietnam/Internet%20cafe%20users.JPG . Chỉ tham khảo mặt tiền bình dân, cửa sắt xếp, bảng Internet và xe đạp; không sao chép tên, người, địa chỉ hoặc bố cục ảnh chụp. Tệp ảnh tải về là tham chiếu, không phải tài nguyên game.
- Kiểm tra trực quan: net có mái tôn, mái che xanh, bảng INTERNET, cửa sắt xếp mở, máy ở bên trong và xe đạp trước cửa. Đã có dải cát liên tục giữa toàn bộ mặt biển của trường với sóng, nối bãi biển dưới; lớp học giữ tầm nhìn thoáng ra biển. Bố cục dân cư, đường và chất liệu màu nước giữ gần v002.
- Kích thước hiển thị: 1672 × 941, nền kín. Phối cảnh và khoảng cách là minh họa, không phải tỷ lệ kỹ thuật đã duyệt.
- Chưa xuất hoặc tích hợp game; giữ nguyên v001/v002. Đợi duyệt ảnh cụ thể.

## ban-do-concept-v002

- Ảnh: `ban-do-concept-v002.png`; trạng thái: `chua-duyet`.
- Ngày tạo: 02/12/2026; công cụ: image_gen tích hợp.
- Prompt cuối: `ban-do-concept-v002.prompt.txt`.
- Tham chiếu: ảnh bản đồ trò chơi người dùng đính kèm trong hội thoại dùng cho góc nhìn và cách thể hiện địa hình; bản v001 dùng cho chất liệu màu nước. Ảnh tham chiếu người dùng chưa có tệp cục bộ.
- Yêu cầu sửa: nhìn từ cao xuống như ảnh tham chiếu, giữ style cũ, có khu dân cư và cảnh vật xung quanh, trường sát biển để mở cửa sổ lớp học thấy biển.
- Kiểm tra trực quan: góc nhìn cao hơn v001, không có chân trời; có nhà dân, đường nhánh, vườn, cột điện bao quanh. Giữ nhà trái, tạp hóa phía dưới, net giữa, trường phải, bãi biển dưới trường. Dãy lớp học nằm sát bờ kè biển bên phải, sân và cổng phía đất liền, không có đường hoặc nhà xen giữa cửa sổ và biển.
- Giới hạn: vẫn là phối cảnh minh họa, chưa gần thẳng đứng bằng ảnh tham chiếu; mật độ chi tiết cao, cần thử vùng bấm và nhãn trước khi dùng làm giao diện. Trường được cách điệu sát kè, chưa phải thiết kế kiến trúc đã duyệt. Cảnh vật dân cư chỉ là nền minh họa, không thêm địa điểm có thể chọn hoặc dữ kiện truyện.
- Giữ v001 để đối chiếu; v002 chưa xuất dùng trong game, chưa tích hợp mã nguồn. Không nâng ảnh thành đã duyệt khi chưa có xác nhận của người dùng.

## ban-do-concept-v001

- Ảnh: `ban-do-concept-v001.png`.
- Trạng thái: `chua-duyet`; bản nháp bố cục và diện mạo công trình, chưa chọn dùng trong game.
- Ngày tạo: 02/12/2026.
- Công cụ: image_gen tích hợp; prompt cuối: `ban-do-concept-v001.prompt.txt`.
- Nguồn bố cục: `story/Địa điểm.md` và `story/views/Bản đồ địa điểm.canvas`; không dùng ảnh tham chiếu đầu vào.
- Phạm vi người dùng đã đồng ý trước khi tạo: nhìn chéo từ trên cao, màu nước sáng dịu, giữ vị trí năm địa điểm đã duyệt. Diện mạo cụ thể của công trình là đề xuất trong bản nháp.
- Kiểm tra trực quan: có nhà bên trái, tạp hóa dưới nhà, net ở giữa, trường bên phải, biển dưới sơ đồ và lối từ trường xuống bãi biển. Có đủ bốn trục đường nối. Không có nhân vật, chữ hoặc UI được ghép lên tranh.
- Giới hạn: góc nhìn còn khá thấp so với bản đồ nhìn từ cao; bãi biển trải dài toàn cạnh dưới, điểm chọn bãi biển nên đặt tại lối xuống bên phải. Công trình và các đoạn đường được giản lược, không thể hiện tỷ lệ khoảng cách hoặc thời gian di chuyển.
- Chưa xuất bản tối ưu hoặc tích hợp game. Chữ, dấu vị trí, vùng bấm và nút di chuyển cần làm thành lớp giao diện riêng.
