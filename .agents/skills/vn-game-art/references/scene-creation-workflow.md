# Quy trình tạo cảnh gồm nhân vật và bối cảnh

Quy trình tám bước đã được người dùng thống nhất và yêu cầu lưu cho highschoolagain. Đọc cùng [phong cách mỹ thuật](art-style.md), [quy tắc lưu và xuất ảnh](asset-storage-workflow.md), hồ sơ cảnh và tham chiếu của các nhân vật xuất hiện. Lưu từng đầu ra ngay khi tạo/chỉnh, không chờ hoàn tất toàn bộ cảnh.

## Phạm vi

Đầu ra là cảnh hội thoại ghép lớp hoặc CG, cùng tài nguyên và thông tin đủ để tái dựng cảnh. Ưu tiên nhân vật đã được thiết kế và duyệt theo [quy trình thiết kế nhân vật](character-design-workflow.md). Nếu thiếu mẫu, nêu phần còn thiếu và chỉ thực hiện việc thiết kế mới trong phạm vi được yêu cầu; không tự coi tạo cảnh là quyền thiết kế lại nhân vật hoặc chốt thiết lập truyện.

Tiếp tục từ tài nguyên và xác nhận đã có. Yêu cầu sửa một phần cảnh không bắt đầu lại toàn bộ quy trình. Việc duyệt quy trình không tự cho phép tạo hàng loạt cảnh, viết kịch bản hoặc tích hợp vào engine. Mốc duyệt dưới đây áp dụng cho nội dung mới chưa được duyệt; không hỏi lại những phần người dùng đã chốt.

## 1. Đọc yêu cầu cảnh

- Xác định địa điểm, thời gian, thời tiết, nhân vật xuất hiện, hành động và cảm xúc.
- Đọc sự kiện, hồ sơ và giới hạn tiết lộ liên quan; phân biệt sự thật, điều nhân vật biết và điều người chơi được thấy.
- Chỉ dùng tình tiết đã chốt. Những chi tiết mỹ thuật chưa rõ được ghi là đề xuất; hỏi khi thiếu thông tin thực sự chặn công việc.

**Kết quả:** yêu cầu hình ảnh của cảnh và các điểm còn mở, không tự tạo sự kiện hoặc lời thoại chính thức.

## 2. Chọn cách thể hiện

| Loại cảnh | Cách thực hiện | Khi dùng |
|---|---|---|
| Hội thoại | Background và sprite riêng, ghép theo lớp | Đổi biểu cảm, tái sử dụng nhân vật và địa điểm |
| CG | Tranh liền có nhân vật trong không gian cảnh | Tư thế, tương tác hoặc góc nhìn đặc biệt mà sprite sẵn có không thể hiện tốt |

Ưu tiên giữ lớp riêng cho cảnh hội thoại. Không tạo tranh liền chỉ để ghép một sprite có sẵn vào nền. Với CG vẫn giữ background, ảnh nhân vật và nguồn tham chiếu riêng nếu chúng được tạo trong quá trình làm cảnh.

**Kết quả:** loại đầu ra phù hợp yêu cầu, không tự mở rộng cảnh thường thành CG.

## 3. Lên bố cục qua góc nhìn của Hưng

- Xác định Hưng đứng/ngồi ở đâu, nhìn hướng nào và độ cao tầm mắt.
- Sắp vị trí, khoảng cách, kích thước tương đối, hướng nhìn và lớp trước/sau của từng nhân vật. Tính cả đồ vật tiền cảnh và khoảng dành cho khung thoại nếu có.
- Không thấy mặt Hưng, kể cả qua phản chiếu; không đổi sang góc máy bên ngoài để thấy cậu. Chỉ thêm tay/cơ thể ở tiền cảnh nếu cảnh hoặc yêu cầu cần và vẫn đúng góc nhìn thứ nhất.
- Dùng phác thảo hoặc bản bố trí đơn giản đủ để đánh giá. Trình người dùng duyệt bố cục trước khi hoàn thiện ảnh.

**Kết quả:** bố cục được duyệt, làm cơ sở cho background và nhân vật.

## 4. Tạo hoặc chọn background

- Tái sử dụng địa điểm và góc nhìn đã duyệt nếu phù hợp. Khi tạo góc mới, dùng ảnh cũ làm tham chiếu để giữ kiến trúc, cây cối, đồ vật và quan hệ không gian.
- Giữ đúng dữ kiện về vùng quê Đông Nam Bộ, thời điểm và thời tiết của cảnh; không tự suy ra sơ đồ hoặc lịch sử địa điểm từ một ảnh mẫu.
- Kiểm tra phối cảnh, đường chân trời, nguồn sáng, bóng đổ và chỗ đặt nhân vật theo bố cục.
- Với background mới, trình người dùng duyệt trước khi hoàn thiện cảnh. Không tự đưa nhân vật hoặc UI vào ảnh nền riêng.

**Kết quả:** background đã duyệt hoặc tài nguyên nền có sẵn được chọn đúng.

## 5. Chuẩn bị nhân vật

- Mỗi nhân vật dùng đúng mẫu nhận diện, trang phục, tư thế và biểu cảm đã duyệt; truyền ảnh tham chiếu thực vào công cụ khi tạo/chỉnh, không chỉ nhắc tên trong prompt.
- Với hội thoại, ưu tiên sprite đã làm sạch alpha. Nếu cần thêm tư thế hoặc biểu cảm, tham chiếu bộ chuẩn và áp dụng phần liên quan của quy trình thiết kế nhân vật.
- Với CG, dùng ảnh chuẩn có góc gần nhất để giữ khuôn mặt và tỷ lệ khi tạo tư thế mới. Phân biệt ảnh tham chiếu từng người để không trộn đặc điểm giữa các nhân vật.
- Nhân vật phản ứng phù hợp hành động và nhận thức trong cảnh; không dùng biểu cảm để hé lộ sớm nội tâm.

**Kết quả:** tài nguyên nhân vật phù hợp cảnh, giữ được nhận diện.

## 6. Ghép và hoàn thiện cảnh

- Với hội thoại, ghép background và sprite thành lớp riêng; chỉnh vị trí, tỷ lệ và thứ tự lớp theo bố cục đã duyệt. Giữ nguyên ảnh nhận diện nếu không cần sửa.
- Hòa hợp ánh sáng, sắc độ và chất liệu; chỉ thêm bóng tiếp xúc hoặc bóng đổ khi không gian cảnh cần. Nếu phải chỉnh màu/ánh sáng sprite, lưu biến thể riêng, không ghi đè mẫu chuẩn.
- Với CG, kiểm tra giải phẫu, phối cảnh, tiếp xúc giữa người với người, người với đồ vật và mặt đất; tránh tay xuyên nhau hoặc nhân vật không có điểm tựa.
- Dùng công cụ tạo ảnh hoặc phương thức ghép/hậu kỳ phù hợp với yêu cầu và quyền đã có. Không suy rộng quyền dùng script cho một tác vụ sang mọi chỉnh sửa ảnh.

**Kết quả:** bản cảnh hoàn chỉnh để kiểm tra; giữ các lớp nguồn nếu là cảnh hội thoại.

## 7. Kiểm tra và duyệt

- Đối chiếu mặt từng nhân vật với mẫu, trang phục và tỷ lệ tương đối; kiểm tra hướng nhìn và góc nhìn của Hưng.
- Kiểm tra tính liên tục của địa điểm, đồ vật, thời gian/ánh sáng và nội dung truyện so với các cảnh liên quan.
- Kiểm tra quầng alpha, viền ảnh, vật thể xuyên nhau, lớp trước/sau và vùng bị khung thoại che. Dùng khung thoại đã duyệt nếu có; không mặc định mọi cảnh cần thêm thiết kế UI mới.
- Với hội thoại có nhiều biểu cảm, thử chuyển ảnh để phát hiện lệch vị trí, tỷ lệ, đường viền hoặc vân/màu trang phục gây nhấp nháy. Cùng kích thước canvas không chứng minh đã hết lỗi.
- Sửa trong phạm vi được phép và giới hạn lượt chỉnh của skill, rồi trình người dùng duyệt cảnh. Nêu rõ phần chưa đạt, không tự gắn trạng thái chính thức cho bản thử.

**Kết quả:** cảnh được duyệt và kết quả kiểm tra minh bạch; lỗi còn lại được ghi cụ thể.

## 8. Lưu tài nguyên và thông tin cảnh

- Lưu background tại `art/backgrounds/<dia-diem>/`, sprite tại `art/characters/<nhan-vat>/sprites/`, vật thể tại `art/objects/<vat-the>/`, CG và bản xem ghép tại `art/scenes/<ma-canh>/`. Ghi prompt, nguồn tham chiếu, phiên bản và trạng thái duyệt trong `assets.md` tương ứng. Cảnh ghi liên kết tới các tài nguyên dùng chung, không sao chép chúng sang thư mục cảnh.
- Với cảnh ghép lớp, ghi kích thước khung, thứ tự lớp, đường dẫn ảnh, vị trí, tỷ lệ và điểm neo đủ để tái dựng bố cục. Nếu dùng phần trăm, ghi rõ chúng tính theo khung cảnh hay kích thước ảnh.
- Tách tài nguyên đang dùng khỏi nguồn cũ và ảnh kiểm tra lưu trữ; giữ phiên bản được chọn và cập nhật các liên kết khi di chuyển tệp.
- Ghi thông số của cảnh như thông số cảnh; không tự biến chúng thành quy chuẩn toàn game. Duyệt hình ảnh không đồng nghĩa duyệt mọi dữ kiện truyện hoặc cho phép tích hợp vào engine.
- Khi người dùng duyệt tài nguyên dùng cho game, tự dùng `tools/image-export/` để tối ưu và lưu vào `game/assets/images/`, rồi kiểm tra và ghi danh mục theo [quy tắc lưu và xuất ảnh](asset-storage-workflow.md), không hỏi lại quyền xuất. Bản xem ghép chỉ dùng kiểm tra tiếp tục lưu trong `art/`. Tích hợp source là bước riêng theo yêu cầu đã có.

**Kết quả:** cảnh có thể tái dựng, tài nguyên truy xuất được và phạm vi duyệt rõ ràng.
