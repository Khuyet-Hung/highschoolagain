---
name: vn-game-art
description: Tạo và chỉnh ảnh nhân vật, sprite biểu cảm, bối cảnh và CG cho visual novel highschoolagain theo phong cách manga màu nước; dùng ảnh tham chiếu để giữ nhận diện nhân vật và góc nhìn của Hưng. Không dùng để viết truyện hoặc tự thay đổi thiết kế đã duyệt.
---

# Tạo ảnh cho highschoolagain

## Phạm vi

Tuân theo AGENTS.md và yêu cầu hiện tại. Tư vấn không đồng nghĩa với cho phép tạo ảnh. Khi đã được yêu cầu tạo hoặc sửa ảnh cụ thể, hoàn thành trong phạm vi đó; không tự tạo hàng loạt, sửa truyện, tích hợp vào game hay ghi đè ảnh cũ. Không tự coi ảnh AI tạo là mẫu đã được người dùng duyệt.

Skill này quản lý mỹ thuật của dự án; dùng skill `imagegen` và công cụ tạo ảnh tích hợp để thực hiện yêu cầu ảnh raster. Không thay bằng SVG hoặc tự chuyển sang API/CLI trả phí. Nếu công cụ không khả dụng, báo giới hạn và cung cấp prompt nếu hữu ích, không tuyên bố đã tạo ảnh.

## Đọc đúng tham chiếu

- Luôn đọc [references/art-style.md](references/art-style.md).
- Khi tạo, sửa, lưu hoặc xuất ảnh của dự án, đọc [quy tắc lưu và xuất ảnh](references/asset-storage-workflow.md). Tự lưu đầu ra vào đúng thư mục theo quy tắc này; bản dùng trong game phải qua tool `tools/image-export/`.
- Khi thiết kế nhân vật mới hoặc tiếp tục hoàn thiện bộ nhân vật, đọc và áp dụng [quy trình thiết kế nhân vật](references/character-design-workflow.md). Quy trình này dừng ở bộ tài nguyên nhân vật; chưa bao gồm ghép bối cảnh hoặc tích hợp vào game. Với yêu cầu sửa một ảnh cụ thể, thực hiện đúng phần liên quan, không bắt đầu lại toàn bộ quy trình.
- Khi tạo cảnh gồm nhân vật và bối cảnh, đọc và áp dụng [quy trình tạo cảnh](references/scene-creation-workflow.md), phân biệt cảnh hội thoại ghép lớp với CG. Tái sử dụng mẫu nhân vật và địa điểm đã duyệt; quy trình tạo cảnh không tự cho phép thiết kế lại nhân vật, viết truyện hoặc tích hợp vào engine.
- Khi ảnh có Huy, đọc [references/huy.md](references/huy.md) và hồ sơ `story/characters/CHR-003.md` tính từ gốc dự án. Nhân vật khác: tìm hồ sơ và ảnh mẫu tương ứng bằng `rg`; không lấy diện mạo Huy áp cho mọi người.
- Mọi đường dẫn `art/...`, `story/...`, `tools/...` và `game/...` trong tài liệu tham chiếu tính từ gốc dự án. Kiểm tra ảnh tồn tại và mở xem trước khi dùng, không chỉ đọc tên tệp.
- Dùng ảnh được duyệt làm nguồn nhận diện. Nếu chỉ có bản thử, có thể tiếp tục bản thử đó khi phù hợp yêu cầu, nhưng phải giữ trạng thái chưa duyệt. Nếu thiếu ảnh nhận diện, không hứa giữ đúng mặt; xin ảnh khi đó là điều kiện bắt buộc, hoặc tạo concept khi người dùng yêu cầu thiết kế mới.

## Tạo hoặc chỉnh ảnh

1. Xác định đầu ra: concept, sprite, biểu cảm, vật thể, bối cảnh hay CG; phân biệt ảnh đích cần chỉnh, ảnh tham chiếu nhân vật và ảnh tham chiếu phong cách. Chọn thư mục, tên và phiên bản theo quy tắc lưu ảnh trước khi tạo. Đọc ngữ cảnh cảnh truyện nếu người dùng nêu cảnh cụ thể; không tự sáng tác sự kiện để minh họa.
2. Chuẩn bị prompt từ yêu cầu, bộ chuẩn phong cách và hồ sơ liên quan. Nêu rõ đặc điểm bất biến, thay đổi được phép, góc nhìn, khung hình và vai trò từng ảnh đầu vào. Mô tả nhân vật bằng chữ không thay thế ảnh nhận diện.
3. Nếu có nhân vật đã có mẫu, truyền ảnh mẫu thật vào công cụ ở mỗi lần tạo, không chỉ nhắc tên nhân vật hoặc đường dẫn trong prompt. Khi mọi ảnh có đường dẫn cục bộ, dùng cơ chế tham chiếu đường dẫn được công cụ hỗ trợ; khi cần ảnh hội thoại, chọn số ảnh gần nhất đủ chứa các đầu vào. Không kết hợp hai cơ chế. Nếu không thể đưa đủ ảnh vào, yêu cầu đính kèm lại những ảnh thiếu.
4. Với thay đổi biểu cảm, tóc hoặc trang phục của sprite, ưu tiên chỉnh ảnh gốc phù hợp thay vì tạo lại toàn bộ. Khóa các phần không được yêu cầu đổi. Với CG góc mới, dùng mẫu chuẩn có góc gần nhất và giữ cấu trúc khuôn mặt; không hứa độ giống tuyệt đối.
5. Tạo ảnh bằng công cụ, rồi xem kết quả thực tế. Đối chiếu nhận diện và chất liệu với mẫu, kiểm tra tay, mắt, trang phục, phối cảnh và góc nhìn của Hưng. Tách khác biệt do biểu cảm/ánh sáng khỏi thay đổi cấu trúc mặt.
6. Nếu nhận diện hoặc yêu cầu chính sai, chỉnh có mục tiêu bằng cả ảnh kết quả và mẫu gốc khi công cụ cho phép. Tối đa hai lượt sửa tự động sau lần đầu cho một đầu ra, trừ khi người dùng yêu cầu khác. Nếu vẫn sai, trình bản thử kèm điểm chưa đạt để người dùng quyết định, không tiếp tục vô hạn hoặc báo đã đạt.
7. Lưu ảnh gốc và thông tin vào `art/` theo quy tắc lưu ảnh, kể cả bản thử chưa đạt. Khi người dùng duyệt ảnh dùng cho game, tự chạy `tools/image-export/`, lưu bản tối ưu vào `game/assets/images/`, kiểm tra bản xuất và cập nhật danh mục theo [quy tắc lưu và xuất ảnh](references/asset-storage-workflow.md); không hỏi lại quyền xuất. Việc xuất tài nguyên không tự cho phép sửa mã nguồn để tích hợp cảnh.

## Duyệt và lưu

- Không dùng một ảnh sai mặt làm mẫu nhận diện cho lần sau. Ảnh kết quả có thể là đích chỉnh sửa, nhưng mẫu chuẩn vẫn là nguồn kiểm tra.
- Chỉ nâng thành mẫu chính thức khi người dùng duyệt đúng ảnh hoặc bộ ảnh đó. Lưu rõ phạm vi duyệt: kiểu tóc không tự đồng nghĩa duyệt toàn bộ khuôn mặt, trang phục và cảnh.
- Yêu cầu tạo/chỉnh ảnh cho dự án bao gồm lưu ảnh và thông tin vào `art/` theo thư mục đã quy định, không cần hỏi lại nơi lưu. Chỉ bỏ lưu khi người dùng yêu cầu rõ chỉ xem trong hội thoại hoặc không lưu. Giữ bản cũ, dùng phiên bản mới và không để ảnh dự án chỉ ở thư mục sinh ảnh ngoài workspace.
- Nếu được phép lưu hoặc cập nhật bộ chuẩn, ghi đường dẫn, trạng thái và đặc điểm đã duyệt trong tài liệu nhân vật liên quan; không tự sửa hồ sơ cốt truyện. Ảnh mẫu mới phải có trạng thái rõ, không tự thay mẫu cũ.
- Bàn giao ngắn: ảnh tạo/chỉnh, trạng thái thử hay đã duyệt, sai lệch còn thấy, đường dẫn nếu đã lưu. Với ảnh lưu cho dự án, báo công cụ và prompt cuối (có thể lưu prompt cạnh ảnh khi phù hợp).
