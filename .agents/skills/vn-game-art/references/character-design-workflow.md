# Quy trình thiết kế nhân vật

Quy trình bảy bước đã được người dùng thống nhất và yêu cầu lưu để thiết kế nhân vật cho highschoolagain. Đọc cùng [phong cách mỹ thuật](art-style.md), [quy tắc lưu và xuất ảnh](asset-storage-workflow.md) và hồ sơ của nhân vật đang làm. Sau mỗi bước tạo/chỉnh ảnh, lưu kết quả vào đúng thư mục, kể cả bản chưa duyệt; không chờ tới bước 7 mới lưu.

## Phạm vi

Đầu ra là bộ tài nguyên nhân vật riêng: concept đã duyệt, bộ ba góc mặt, sprite cơ bản và bộ biểu cảm nền trong suốt đã kiểm tra. Chưa bao gồm tạo/ghép bối cảnh, CG có cảnh, khung thoại, bản thử hội thoại hoặc tích hợp vào engine.

Thực hiện phần công việc người dùng yêu cầu, tiếp tục từ trạng thái đã lưu. Không tạo lại ảnh đã được duyệt nếu không cần. Việc thống nhất quy trình không tự cho phép tạo toàn bộ ảnh của một nhân vật chưa được yêu cầu. Ở các bước duyệt, ghi nhận đúng ảnh và phiên bản người dùng chọn; tận dụng xác nhận đã có, không hỏi lại.

## 1. Đọc hồ sơ nhân vật

- Xác định tuổi, tính cách, vai trò, hoàn cảnh và đặc điểm ngoại hình đã chốt.
- Đọc các giới hạn thể hiện nội tâm để ngoại hình/biểu cảm không vô tình tiết lộ bí mật truyện.
- Phân biệt dữ kiện chính thức, điều còn mở và đề xuất thiết kế của AI. Không tự biến thiết kế ngoại hình thành tiểu sử mới.

**Kết quả:** nắm yêu cầu tạo hình và các điểm được phép đề xuất; chỉ hỏi khi thông tin thiếu thực sự chặn việc thiết kế.

## 2. Tạo concept ban đầu

- Thiết kế khuôn mặt, tóc, vóc dáng và trang phục theo phong cách manga màu nước của game.
- Dùng đặc điểm riêng phù hợp hồ sơ để nhân vật dễ phân biệt; không sao chép khuôn mặt của Huy hoặc nhân vật khác chỉ vì dùng cùng phong cách.
- Ưu tiên nền đơn giản để người dùng đánh giá nhân vật. Không ghép bối cảnh trong bước này.

**Kết quả:** bản concept đề xuất, chưa phải mẫu nhận diện chính thức.

## 3. Chỉnh và duyệt tạo hình

- Nhận góp ý và sửa những phần được yêu cầu, giữ phần còn lại ổn định.
- Chỉ chốt diện mạo khi người dùng duyệt. Lưu ảnh được chọn làm mẫu nhận diện chính thức, kèm đường dẫn và phạm vi duyệt.
- Giữ các phiên bản cũ để đối chiếu; không dùng bản lỗi hoặc bản bị loại làm nguồn nhận diện cho lần sau.

**Kết quả:** concept đã duyệt, làm gốc cho các bước tiếp theo.

## 4. Tạo bộ góc mặt

- Tạo ba góc: chính diện, ba phần tư và nghiêng, tham chiếu trực tiếp concept đã duyệt.
- Giữ độ tuổi, cấu trúc mặt, mắt, lông mày, mũi, miệng, tai, tóc và màu da; dùng biểu cảm nhẹ tương đồng để dễ đối chiếu.
- Kiểm tra các góc vẫn là cùng một người, sửa sai lệch rồi trình người dùng duyệt trước khi bổ sung vào bộ chuẩn.

**Kết quả:** bộ ba góc mặt đã duyệt, bổ sung cho concept gốc.

## 5. Tạo sprite cơ bản nền trong suốt

- Dùng concept và bộ góc mặt đã duyệt để tạo tư thế tự nhiên, biểu cảm nhẹ.
- Giữ khung hình, tỷ lệ và ánh sáng nhất quán với bộ nhân vật của dự án; không tự biến một thông số thử thành quy chuẩn toàn game.
- Yêu cầu nền alpha thật, không phải nền trắng hoặc ô caro được vẽ vào ảnh.
- Trình người dùng duyệt tư thế và tạo hình trước khi phát triển các biểu cảm.

**Kết quả:** sprite cơ bản đã duyệt, làm ảnh gốc cho bộ biểu cảm.

## 6. Tạo và duyệt bộ biểu cảm

- Xác định biểu cảm theo yêu cầu và tính cách nhân vật. Bộ Huy gồm cơ bản, vui, cười, ngạc nhiên, buồn và khó chịu là ví dụ đã thực hiện, không bắt buộc mọi nhân vật có cùng bộ hoặc cùng mức độ biểu cảm.
- Mỗi biểu cảm được chỉnh từ sprite cơ bản đã duyệt; không tạo nối tiếp từ các bản thử làm nhận diện trôi dần.
- Chỉ thay vùng cần thiết để diễn tả cảm xúc. Giữ cơ thể, tóc, trang phục, ánh sáng, vị trí đầu, kích thước canvas và cách cắt khung, trừ khi yêu cầu cụ thể cho phép đổi.
- Kiểm tra ảnh thực tế: prompt yêu cầu giữ nguyên không chứng minh công cụ đã giữ nguyên. Đối chiếu cả khuôn mặt lẫn vân/màu áo và đường viền thân.
- Trình người dùng duyệt từng ảnh hoặc cả bộ; bản sửa được chọn thay cho bản cũ phải được ghi rõ.

**Kết quả:** bộ biểu cảm đã duyệt, đúng các phiên bản người dùng chọn.

## 7. Hoàn thiện và lưu bộ tài nguyên

- Làm sạch alpha, kiểm tra mép tóc, tay, viền áo và khoảng trống giữa tay/thân. Dùng công cụ phù hợp với quyền và phương thức đã được người dùng cho phép; không tự suy rộng quyền dùng script xử lý Huy sang mọi tác vụ ảnh khác.
- Xem trên nền màu sáng và tối đơn giản để phát hiện quầng hoặc viền lỗi. Đây là kiểm tra tài nguyên nhân vật, chưa phải ghép bối cảnh game.
- Kiểm tra chuyển biểu cảm: cùng vị trí, tỷ lệ, đường viền, trang phục và chất liệu. Cùng kích thước canvas không có nghĩa ảnh không rung hoặc nhấp nháy; còn khác biệt thì báo rõ, không tuyên bố đã ổn định hoàn toàn.
- Lưu PNG và ảnh nguồn tại `art/characters/<nhan-vat>/` theo các thư mục `references/`, `concepts/`, `sprites/`; ghi prompt, nguồn ảnh, phiên bản được chọn và trạng thái duyệt trong `assets.md`. Với hậu kỳ kỹ thuật, ghi phương pháp và kết quả kiểm tra; giữ nguyên nguồn đã duyệt và lưu đầu ra riêng. Khi người dùng duyệt sprite hoặc ảnh được chọn dùng cho game, tự xuất bằng `tools/image-export/`, kiểm tra và ghi danh mục theo [quy tắc lưu và xuất ảnh](asset-storage-workflow.md), không hỏi lại quyền xuất và không sao chép ảnh gốc trực tiếp vào game.
- Cập nhật hồ sơ mỹ thuật/tham chiếu của nhân vật để skill dùng đúng mẫu và bộ tài nguyên hiện hành. Không tự sửa hồ sơ cốt truyện.

**Kết quả:** bộ tài nguyên nhân vật có nguồn nhận diện rõ, phiên bản đúng và kết quả kiểm tra minh bạch. Chỉ ghi đã hoàn thiện khi các kiểm tra liên quan đạt; nếu còn lỗi, giữ trạng thái cần xử lý và nêu cụ thể.
