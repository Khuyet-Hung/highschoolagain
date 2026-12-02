---
id: SYS-001
kind: system
status: implemented_and_tested
updated: 2026-11-30
related_events: []
depends_on: []
---

# Hiển thị thoại và chuyển khung nhìn

Thiết kế hành vi dùng chung cho các cảnh có lời thoại và chuyển khung nhìn. Đã triển khai bộ hiển thị độc lập và kiểm thử trên màn thử kỹ thuật ngày 30/11/2026; người dùng đã duyệt SYS-001. Đã bổ sung cầu nối Ink, callback kết thúc cảnh với sự kiện/Zustand và kiểm tra chạy lại cảnh từ bản lưu IndexedDB trong màn thử.

## Triển khai và kiểm chứng

- Mã nguồn: [logic tiến thoại](../../../src/runtime/scene/scenePlayback.ts), [bộ hiển thị React](../../../src/runtime/scene/ScenePlayer.tsx), [kiểu dữ liệu cảnh](../../../src/runtime/scene/sceneTypes.ts).
- `npm.cmd run build` thành công; `npm.cmd test` đạt 6 kiểm thử logic; hai kiểm thử trình duyệt tại [tests/scene.spec.ts](../../../tests/scene.spec.ts) đạt trên Edge.
- Đã kiểm tra hiện hết câu trước khi tiến bước, giữ dấu tiếng Việt, bỏ thao tác khi chuyển khung nhìn, giao diện thoại cố định, ẩn tên khi là nội tâm, chuyển tức thời và khởi tạo lại cảnh.
- Đã xem ảnh chụp giao diện máy tính. Màn thử dùng ảnh đã duyệt và văn bản thử được ghi rõ, không thay thế EVT-003.
- Khởi tạo lại bằng phiên mới đã được kiểm chứng. Kiểm thử Edge tại `tests/saves.spec.ts` đã kiểm tra tải bản tự động lưu trước sự kiện để chạy lại cảnh từ đầu, không giữ chữ đang hiện hoặc đánh dấu hoàn thành cảnh đọc dở.
- Các giá trị mặc định trong màn thử và nút tiến thoại chỉ là cấu hình triển khai ban đầu, không chốt thay những phần thiết kế còn mở dưới đây.

## Nguồn và phạm vi

- [Quy tắc game](../../../GAME_RULES.md): thời gian, thao tác thoại và lưu tiến trình.
- [Công nghệ](../../../TECH_STACK.md): React và CSS dựng cảnh chính; Ink cung cấp nội dung và luồng truyện.
- [Cảnh EVT-003](../scenes/SCN-EVT-003-school-courtyard.md): trường hợp áp dụng đầu tiên.

Nội dung chữ do kịch bản cung cấp. Hiệu ứng chỉ hiển thị dần văn bản có sẵn, không gọi AI sinh lời thoại khi chơi.

Các đoạn `[lời dẫn truyện]` là chỉ dẫn dựng cảnh, không đưa vào hộp thoại. Nội tâm của nhân vật chính, bao gồm lời xưng “Tôi”, hiển thị trong hộp thoại và ẩn toàn bộ bảng tên. Xác định cách hiển thị bằng loại nội dung được đánh dấu trong kịch bản, không dò đại từ “Tôi” trong câu. Nhãn biên tập như `Hưng — nội tâm` không phải tên hiện cho người chơi.

## Hành vi đã chốt

- Chữ hiện dần. Bấm tiếp lúc đang hiện chữ sẽ hiện đầy đủ câu hiện tại, không chuyển sang câu khác trong cùng thao tác đó.
- Khi câu đã hiện đủ, bấm tiếp mới chuyển câu hoặc bước.
- Khi khung nhìn chuyển động, khóa thao tác tiến thoại. Các lần bấm trong thời gian này bị bỏ qua, không xếp hàng hoặc thực hiện sau hiệu ứng.
- Chờ chuyển khung nhìn hoàn tất rồi mới tiếp tục thoại.
- Tốc độ chữ và thời lượng chuyển khung nhìn là tham số có thể chỉnh; chưa chốt con số.
- Lớp ảnh trong không gian cảnh chuyển cùng khung nhìn. Giao diện thoại giữ cố định.

## Trạng thái xử lý

Tên trạng thái dưới đây là cách diễn đạt thiết kế, chưa phải API mã nguồn đã chốt.

| Trạng thái | Khi bấm tiếp | Chuyển bước |
|---|---|---|
| Đang hiện chữ | Hiện ngay phần chữ còn lại | Sang trạng thái chờ, vẫn ở câu hiện tại |
| Chờ sau câu đã đầy đủ | Thực hiện bước tiếp theo của kịch bản | Có thể mở câu mới, chuyển khung nhìn hoặc kết thúc cảnh |
| Đang chuyển khung nhìn | Bỏ qua thao tác | Chỉ tiếp tục khi hiệu ứng hoàn tất |

Bấm làm hiện hết câu mở cuối cùng không đồng thời bắt đầu chuyển khung nhìn. Người chơi phải bấm thêm khi câu đã đầy đủ. Không tích lũy thao tác trong hiệu ứng để bỏ qua câu kế tiếp.

## Dữ liệu và tài nguyên

- Nội dung câu và thông tin người nói do kịch bản cấp.
- Tham số tốc độ chữ, thời lượng chuyển khung nhìn.
- Khung nhìn đầu, khung nhìn đích và vị trí các lớp do từng cảnh cấp.
- Không đặt một thời lượng hoặc tọa độ mặc định cuối cùng trong tài liệu này.

## Tích hợp và lưu tiến trình

Thoại và hiệu ứng hiển thị không tự làm đồng hồ game tiến lên. Chưa lưu giữa hội thoại; tải bản tự động lưu trước sự kiện sẽ dựng lại cảnh và chạy từ đầu, không phục hồi chữ đang hiện dở hoặc hiệu ứng giữa chừng.

## Tiêu chí nghiệm thu

- Bấm khi chữ đang hiện chỉ hoàn tất câu hiện tại; bấm lần sau mới đi tiếp.
- Câu có dấu tiếng Việt hiển thị đúng ở cả chế độ hiện dần và hiện toàn bộ.
- Bấm liên tiếp trong lúc chuyển khung nhìn không bỏ qua câu sau hiệu ứng.
- Chữ mới không chạy đồng thời với bước chuyển khung nhìn đang bị khóa.
- Giao diện thoại đứng yên khi các lớp ảnh dịch chuyển.
- Có thể thay tốc độ chữ và thời lượng hiệu ứng qua cấu hình khi triển khai; không phải sửa luật xử lý thao tác.
- Tải lại từ bản lưu trước cảnh không giữ trạng thái thao tác hoặc hiệu ứng dở dang.

## Đề xuất và phần còn mở

- Giá trị tốc độ chữ, thời lượng, đường cong chuyển động và cơ chế điều chỉnh tham số.
- Ánh xạ phím/chuột cụ thể cho thao tác tiến thoại; hiện chỉ chốt ý nghĩa của thao tác.
- Bỏ qua cả cảnh, tự đọc, lịch sử thoại và thiết lập tốc độ cho người chơi chưa nằm trong phạm vi đã chốt.
