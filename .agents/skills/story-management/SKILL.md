---
name: story-management
description: Quản lý ghi chú cốt truyện Visual Novel, tuyến nhân vật, bí mật và quan hệ nhân quả; rà ảnh hưởng khi sửa truyện và tạo hoặc cập nhật sơ đồ Obsidian Canvas từ ghi chú. Dùng khi tổ chức hoặc kiểm tra tính nhất quán của truyện trong dự án; không thay thế skill viết lời thoại.
---

# Quản lý cốt truyện và graph

Giữ một nguồn nội dung có cấu trúc để AI cập nhật và người dùng duyệt qua ghi chú cùng sơ đồ. Graph là góc nhìn của dữ liệu truyện, không phải bản cốt truyện thứ hai.

## Phạm vi và quyền thay đổi

- Tuân theo AGENTS.md và phạm vi người dùng đã đồng ý. Yêu cầu tư vấn chỉ cần trả lời; yêu cầu rà soát chỉ cho phép đọc và báo cáo nếu chưa được phép sửa. Khi đã được phép thực hiện thay đổi cụ thể, hoàn thành các cập nhật ghi chú và sơ đồ cần thiết trong phạm vi đó, không hỏi lại từng file.
- Tạo skill không đồng nghĩa với được phép tạo kho truyện, nhân vật, sự kiện, graph, cài Obsidian hoặc plugin. Không tự mở rộng việc ghi chú thành viết chương hay sửa mã game.
- Không tự biến ý tưởng của AI thành nội dung đã được người dùng duyệt. Giữ nguyên thiết lập đã chốt; nêu xung đột thay vì âm thầm sửa lịch sử truyện.

## Tìm đúng ngữ cảnh

Đọc cấu trúc và quy ước đang có trước. Tìm theo ID, tên, tuyến và liên kết bằng `rg`; không đọc toàn bộ kho truyện mỗi lượt. Đọc ghi chú mục tiêu, các điều kiện đầu vào và hậu quả liên quan; mở rộng tới các phụ thuộc gián tiếp khi thay đổi lan tới chúng.

Nếu tạo kho truyện mới đã được cho phép, dùng [references/story-schema.md](references/story-schema.md) làm quy ước mặc định. Nếu kho đã tồn tại, giữ schema hiện hành; không tự di chuyển hoặc chuyển đổi toàn bộ kho.

Phối hợp với skill `vietnamese-vn-writing` khi thực sự viết cảnh hoặc lời thoại tiếng Việt. Hồ sơ và ghi chú quản lý không thay thế kịch bản chơi được.

## Những phân biệt phải giữ

- **Thứ tự và nhân quả:** B xảy ra sau A không tự chứng minh A gây ra B. Ghi riêng điều kiện bắt buộc, tác động trực tiếp và liên hệ để tham khảo.
- **Sự thật và nhận thức:** Chuyện đã xảy ra, người chơi đã thấy, nhân vật biết và nhân vật tin là các trạng thái riêng. Nhân vật chỉ phản ứng khi có đường truyền thông tin hợp lý; niềm tin có thể sai.
- **Lịch sử và chỉ số:** Điểm thiện cảm không thay cho việc đã hứa, đã thất hứa hoặc đã tiết lộ bí mật. Lưu những sự kiện cụ thể có ảnh hưởng về sau.
- **Duyệt nội dung và tiến trình chơi:** `draft` hay `approved` là trạng thái biên tập; chưa diễn ra, đã hoàn thành hay bị bỏ lỡ là trạng thái trong một lượt chơi.
- **Nhánh và hội tụ:** Ghi điều kiện nhánh và loại trừ lẫn nhau. Khi hội tụ, giữ hậu quả còn hiệu lực; không tự cho quan hệ hoặc kiến thức trở về mặc định.

## Khi tạo hoặc sửa ghi chú

1. Xác định yêu cầu, dữ kiện đã được chốt và điều còn chưa rõ. Chỉ hỏi nếu thiếu thông tin chặn công việc; có thể giữ câu hỏi mở trong bản nháp thay vì tự quyết định cốt truyện.
2. Mỗi thực thể có ID ổn định. Đổi tiêu đề không đổi ID. Tra ID và ghi chú tương tự trước khi tạo để tránh trùng.
3. Ghi điều kiện xuất hiện, thời gian tương đối, lựa chọn, thay đổi trạng thái và nguồn tiết lộ thông tin khi có liên quan. Phân biệt điều kiện tất cả/có ít nhất một/phủ định. Không bịa giá trị chỉ số hoặc cơ chế game chưa thống nhất.
4. Với sự kiện cạnh tranh cùng khung giờ hoặc nhân vật, ghi chính sách ưu tiên, hoãn hoặc bỏ lỡ nếu đã chốt; nếu chưa, đánh dấu câu hỏi mở. Không dùng một lượt chơi cụ thể làm thứ tự cố định cho mọi nhánh.
5. Khi sửa nguyên nhân, kiểm tra các sự kiện đang dùng hậu quả đó: điều kiện có còn đạt được không, ai còn biết điều gì, cảnh nào bị mất lý do. Chỉ sửa phần đã được phép; báo riêng những thay đổi kéo theo nằm ngoài phạm vi.
6. Với nội dung mới do AI đề xuất, mặc định là `draft` hoặc `idea`. Chỉ dùng `approved` khi có sự đồng ý phù hợp của người dùng. Khi sửa nội dung đã duyệt, phần thay đổi cần phân biệt rõ là đang chờ duyệt, trừ khi chính yêu cầu hiện tại đã phê duyệt nội dung cụ thể đó.

## Khi tạo hoặc cập nhật graph

Đọc [references/obsidian-canvas.md](references/obsidian-canvas.md) khi công việc liên quan sơ đồ. Dùng ghi chú làm nguồn cho cạnh và nội dung; liên kết thẻ tới file ghi chú. Chia góc nhìn theo chương, tuyến hoặc vùng ảnh hưởng của một sự kiện thay vì dồn toàn bộ dữ liệu vào một hình.

Khi người dùng sửa bố cục Canvas, giữ bố cục đó trong các cập nhật tiếp theo. Khi sơ đồ và ghi chú mâu thuẫn về nội dung, báo khác biệt và đối chiếu yêu cầu người dùng; không tự lấy cạnh trên sơ đồ làm dữ kiện đã duyệt.

## Kiểm tra và bàn giao

Kiểm tra trong vùng ảnh hưởng của thay đổi:

- ID không trùng, đích liên kết tồn tại hoặc được ghi rõ là ý tưởng chưa tạo.
- Điều kiện và lựa chọn khớp hậu quả; các nhánh loại trừ không bị coi là đồng thời xảy ra.
- Thời gian và vị trí không mâu thuẫn; bí mật có nguồn truyền tới đúng nhân vật.
- Không phát sinh vòng phụ thuộc khiến sự kiện không thể bắt đầu. Vòng lặp chơi có chủ ý cần điều kiện vào, cập nhật trạng thái và điều kiện thoát rõ ràng.
- Sơ đồ phản ánh đúng ghi chú trong phạm vi đang hiển thị. Phân biệt lỗi dữ liệu với câu hỏi cốt truyện chưa chốt.

Khi có bộ kiểm tra tự động của dự án, dùng nó theo phạm vi thay đổi. Không tuyên bố đã kiểm chứng mọi nhánh chỉ từ việc đọc hoặc kiểm tra định dạng file. Nếu thiếu công cụ, mô tả đúng phần đã kiểm tra thủ công.

Bàn giao ngắn gọn: nội dung hoặc file đã thay đổi, ảnh hưởng nhân quả đáng chú ý, kết quả kiểm tra và những quyết định còn chờ người dùng. Không tự tạo nhật ký riêng nếu dự án chưa cần.
