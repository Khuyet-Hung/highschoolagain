---
name: vn-technical-spec
description: Tạo, cập nhật hoặc rà soát đặc tả kỹ thuật để chạy sự kiện và cảnh visual novel trong highschoolagain từ kịch bản đã có; quản lý cơ chế dùng chung, tài nguyên, trình tự, tương tác và lưu/tải. Dùng khi chuyển kịch bản thành thiết kế triển khai, không thay thế viết truyện, tạo ảnh hoặc lập trình game.
---

# Đặc tả kỹ thuật visual novel

Chuyển kịch bản thành tài liệu đủ rõ để triển khai, giữ đúng nội dung đã duyệt và tách phần kỹ thuật còn mở. Làm việc trong kho highschoolagain; các đường dẫn dưới đây tính từ gốc dự án. Không dùng thư mục skill làm gốc tài liệu.

## Phạm vi

- Yêu cầu xem, đối chiếu hoặc góp ý chỉ cho phép đọc và báo cáo. Khi người dùng yêu cầu tạo/cập nhật tài liệu, thực hiện các thay đổi tài liệu cần thiết trong phạm vi đó, không hỏi lại từng tệp.
- Tạo đặc tả không cho phép tự sửa kịch bản, dựng ảnh, cài thư viện, viết mã game hoặc bắt đầu demo. Nếu người dùng yêu cầu sửa/bỏ chi tiết cả trong kịch bản, sửa đúng phần đó và đồng bộ đặc tả liên quan.
- Chỉ hỏi quyết định ảnh hưởng đến cách chạy game. Không kéo người dùng sang chọn cảm xúc, viết thoại hoặc phát triển cốt truyện; giữ chỗ cho đội kịch bản cung cấp khi còn thiếu.

## Đọc đúng nguồn

1. Đọc `AGENTS.md` áp dụng và [mục lục kỹ thuật](../../../docs/README.md); tìm theo mã sự kiện/chức năng bằng `rg` trước khi tạo mới.
2. Đọc kịch bản mục tiêu trong `story/events/EVT-xxx.md`, `GAME_RULES.md`, `TECH_STACK.md` và các đặc tả trực tiếp liên quan. Chỉ mở rộng sang ghi chú khác khi có phụ thuộc cần đối chiếu.
3. Khi tạo hoặc sửa cấu trúc đặc tả, đọc [mẫu hiện hành](../../../docs/templates/SPEC_TEMPLATE.md). Dùng mẫu ở đây, không tạo bản sao trong skill. Dùng đặc tả hiện có để hiểu quy ước, không sao chép bố cục sân trường hoặc tài nguyên EVT-003 sang sự kiện không liên quan.

Các nguồn có vai trò riêng: kịch bản giữ nội dung truyện; luật game giữ hành vi toàn cục; đặc tả hệ thống giữ cơ chế tái sử dụng; đặc tả cảnh giữ cách áp dụng và dữ liệu riêng. Nếu có khác biệt, đối chiếu yêu cầu mới nhất của người dùng và nêu phần cần đồng bộ, không âm thầm đổi nguồn để che mâu thuẫn.

## Phân tích kịch bản

- Tách chỉ dẫn `[lời dẫn truyện]` khỏi văn bản hiển thị. Chuyển chỉ dẫn thành bước dựng cảnh, hiệu ứng hoặc yêu cầu tài nguyên; không đưa nguyên văn vào hộp thoại.
- Nội tâm nhân vật chính, kể cả lời xưng “Tôi”, hiện trong hộp thoại và ẩn toàn bộ bảng tên. Dựa vào loại nội dung được đánh dấu, không dò đại từ trong câu. Nhãn biên tập như `Hưng — nội tâm` không phải tên hiện cho người chơi.
- Đối chiếu cách tiến thoại, hiện chữ, khóa thao tác và chuyển khung nhìn với đặc tả hệ thống đang có; không tự thêm bỏ qua cảnh, tự đọc hoặc hiệu ứng mới.
- Xác định lớp ảnh và khả năng tái sử dụng, bố cục/khung nhìn, hiệu ứng, âm thanh, thao tác người chơi, điều kiện kích hoạt, kết quả và ranh giới lưu/tải theo nhu cầu thực tế của cảnh.
- Phân biệt học sinh nền tĩnh với nhóm cần di chuyển, ảnh nhân vật tĩnh với hành động cần tư thế/hoạt ảnh. Nếu tài nguyên hiện có không đáp ứng, ghi thiếu hoặc đưa phương án để duyệt; không tự xóa hành động của kịch bản hay hứa ảnh tĩnh sẽ thể hiện đủ.
- Chỉ dẫn bị người dùng bỏ phải được gỡ khỏi yêu cầu chạy, tài nguyên và tiêu chí nghiệm thu liên quan; không để tiếp tục tồn tại như nhiệm vụ triển khai.
- Hỏi sớm khi thiếu quyết định chặn thiết kế. Với thông số có thể chốt sau như tọa độ, tốc độ chữ, thời lượng hiệu ứng, ghi phần còn mở và tiếp tục phần độc lập; không biến mỗi thông số thành một vòng hỏi xác nhận.

## Viết hoặc cập nhật đặc tả

- Cảnh dùng `docs/specs/scenes/SCN-EVT-xxx-ten-canh.md`. Cơ chế có nhu cầu dùng chung thực tế dùng `docs/specs/systems/SYS-xxx-ten-he-thong.md`. Tra mã trước khi cấp mới, giữ mã ổn định khi đổi tên.
- Giữ metadata và cấu trúc theo mẫu hiện hành: mục đích/phạm vi, nguồn/phụ thuộc, hành vi đã chốt, trình tự/trạng thái, dữ liệu/tài nguyên, tích hợp/lưu, nghiệm thu, đề xuất/phần còn mở. Không tạo thêm thư mục hoặc tài liệu rỗng để dự phòng.
- Ghi rõ bước nào chờ người chơi, chờ hiệu ứng, tự chuyển hoặc kết thúc; cách xử lý bấm khi đang hiện chữ, thao tác trong hiệu ứng và tải lại cảnh. Phần chung dẫn liên kết, không lặp toàn bộ luật trong từng sự kiện.
- Nội dung chỉ dẫn có thể chia thành nhiều bước kỹ thuật nhưng không được thêm tình tiết, lựa chọn, thiện cảm hoặc hậu quả truyện chưa duyệt.
- Phân biệt điều kiện có sự kiện, thứ tự ưu tiên và chuyển luồng kịch bản. Không hard-code cảnh tiếp theo trong bộ hiển thị chỉ vì đề cương nói diễn ra sau đó.
- Tài nguyên chưa có ghi “cần tạo” hoặc “chưa xác nhận”; đường dẫn có thật phải kiểm tra tồn tại. Không tự đặt cấu hình chưa chốt thành giá trị chính thức. Không dùng `null` cho cả “không giới hạn” và “chưa quyết định”.
- Trạng thái biên tập truyện, phê duyệt thiết kế và tiến độ triển khai là các trạng thái khác nhau. Đặc tả có thể đã chốt hành vi nhưng còn thiếu dữ liệu; không ghi đã triển khai/kiểm chứng nếu chưa có bằng chứng.
- Khi kịch bản được cập nhật, bỏ các ghi chú cũ kiểu “chưa có lời thoại” nếu phần đó đã có. Không chép toàn bộ kịch bản vào đặc tả thành nguồn nội dung thứ hai.

## Kiểm tra và bàn giao

- Đối chiếu từng đoạn cần hiển thị và chỉ dẫn dựng cảnh với trình tự kỹ thuật; kiểm tra không thiếu bước, không thêm yêu cầu đã bị bỏ và không đổi nhận thức nhân vật.
- Kiểm tra luật sự kiện, thời gian và lưu/tải trong vùng ảnh hưởng; tiêu chí nghiệm thu phải mô tả kết quả quan sát được, không chỉ nhắc tên trường dữ liệu.
- Kiểm tra mã, metadata, liên kết nội bộ, tài nguyên được viện dẫn và phần còn mở. Ví dụ cấu hình chưa chạy phải được ghi rõ.
- Cập nhật `docs/README.md` khi thêm/đổi đặc tả hoặc trạng thái. Chỉ cập nhật `GAME_RULES.md`, `TECH_STACK.md` và các tài liệu phụ thuộc khi quyết định đã được duyệt thực sự tác động tới chúng; không tự sửa `AGENTS.md`.
- Bàn giao ngắn gọn bằng liên kết tới tệp, phần đã đổi, kết quả kiểm tra và các quyết định còn thiếu. Không coi kiểm tra tài liệu là đã kiểm thử game.
