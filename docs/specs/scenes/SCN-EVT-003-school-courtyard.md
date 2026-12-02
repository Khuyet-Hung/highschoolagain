---
id: SCN-EVT-003
kind: scene
status: prototype_implemented
updated: 2026-12-01
related_events: [EVT-003, EVT-004]
depends_on: [SYS-001]
---

# Cảnh mở đầu Hưng nhìn thấy Phương Anh ở sân trường

Đặc tả cách dựng và chạy cảnh mở đầu EVT-003. Đã có bản thử React/Ink với nền, Phương Anh và tám nhóm học sinh riêng theo yêu cầu ngày 2026-12-01. Tài nguyên đã duyệt và xuất WebP; bố cục bằng code đang căn chỉnh, cấu hình sự kiện chính thức chưa đầy đủ.

## Bản thử đang triển khai

- Mở `/?scene=evt003` hoặc chọn **Thử cảnh Phương Anh**; hướng dẫn tại [README](../../../README.md).
- [Dữ liệu cảnh](../../../src/content/events/evt-003/evt-003.scene.ts), [kịch bản Ink](../../../src/content/events/evt-003/evt-003.ink), [màn thử/căn bố cục](../../../src/dev/previews/Evt003Preview.tsx).
- Nền 1920 × 768 phủ không gian rộng 140,625% khung 16:9; camera đầu x=-40,625%, camera đích x=0%, y=0, scale=1. Các phần trăm tính theo viewport. Đây là thông số thử, không quy định chuẩn toàn game.
- Phương Anh được thu nhỏ so với ảnh preview AI theo góp ý của người dùng. Từng nhóm có x, vị trí chân, chiều cao và hiện/ẩn riêng; giữ tỷ lệ ảnh nguồn. Đổi camera áp dụng cho cả không gian, UI đứng yên.
- Hai chế độ căn bố cục cho xem khung đầu/đích không thoại, chỉnh chín lớp nhân vật và tải JSON. Thay đổi giữ trong màn thử; chưa ghi vào file source hay bản lưu tiến trình.
- Kết thúc chỉ hiện trạng thái hoàn tất bản thử; không chạy hoặc đánh dấu EVT-004, không thay đổi giờ/quan hệ. Chưa gắn hệ thống sự kiện hoặc lưu/tải chính thức.
- Kiểm thử trình duyệt dành riêng tại [tests/evt003.spec.ts](../../../tests/evt003.spec.ts); kiểm tra cả kịch bản, khóa camera, vị trí cô ngoài khung đầu, tải WebP, chỉnh riêng từng lớp, reset và tỷ lệ khung hẹp.
- Kiểm tra ngày 2026-12-01: build thành công, 135/135 kiểm thử logic đạt; sáu ca Edge của EVT-003, SYS-001 và Ink đạt. Đã xem ảnh chụp khung đầu và khung hé lộ. Chưa kiểm tra offline trọn luồng hoặc lưu/tải EVT-003 vì chưa nối tiến trình cảnh này.

## Nguồn và phạm vi

- [EVT-003](../../../story/events/EVT-003.md): Hưng nhìn thấy Phương Anh từ xa, rung động; hai người chưa tương tác.
- [EVT-004](../../../story/events/EVT-004.md): thầy Xuân đến hỏi chuyện sau khoảnh khắc này.
- [Phương Anh](../../../story/characters/CHR-010.md): không mặc định cô biết Hưng hoặc đáp lại tình cảm.
- [Thoại và khung nhìn](../systems/SYS-001-dialogue-and-camera.md): hành vi dùng chung.
- [Quy tắc game](../../../GAME_RULES.md) và [công nghệ](../../../TECH_STACK.md).

Vị trí đã được ghi trong kịch bản: Hưng đi tới giữa sân trường rồi nhìn thấy Phương Anh. Kịch bản trong EVT-003 là nguồn nội dung; đặc tả này quy định cách dựng và chạy, không sao chép lời thoại thành nguồn riêng.

## Hành vi đã chốt

- Mở bằng góc nhìn Hưng bước vào ngôi trường mới và vài câu độc thoại cảm thán. Câu chữ do đội kịch bản cung cấp.
- Đoạn đi tới giữa sân là phần dẫn tự động, không yêu cầu người chơi chọn di chuyển trên bản đồ.
- Phương Anh vốn đang đứng xa. Chuyển khung nhìn để cô lọt vào góc trên bên trái, không dùng hiệu ứng mờ dần hiện ra như thể cô vừa xuất hiện tại chỗ.
- Có các nhóm học sinh rải rác tạo không khí buổi nhận lớp, không che Phương Anh. Không yêu cầu tên, lời thoại hoặc tương tác riêng cho họ.
- Dùng khoảng trống và độ rõ hình ảnh để dẫn mắt về Phương Anh, giữ cảm giác sân trường có người.
- Không hiển thị cơ thể Hưng trong góc nhìn này.
- Bấm tiếp sau câu mở cuối cùng đã hiện đủ sẽ bắt đầu chuyển khung nhìn; chờ xong mới tiếp tục thoại. Quy tắc chi tiết theo SYS-001.
- `[lời dẫn truyện]` là chỉ dẫn kỹ thuật, không hiển thị cho người chơi. Nội tâm Hưng hiển thị trong hộp thoại, ẩn toàn bộ bảng tên.
- Học sinh nền và Phương Anh dùng hình ảnh tĩnh. Không chạy nhóm học sinh đi ngang, động tác nghiêng đầu/vén tóc/đổi hướng nhìn, nhịp chờ bổ sung hoặc âm thanh trò chuyện/bước chân.

## Trình tự chạy

| Bước | Xử lý | Điều kiện chuyển bước |
|---|---|---|
| Chuẩn bị | Tải các lớp ảnh, nội dung và cấu hình cảnh cần thiết | Tài nguyên sẵn sàng; cách hiển thị tải/lỗi còn mở |
| Mở cảnh | Dựng sân trường và học sinh ở khung nhìn đầu; lớp Phương Anh đã có vị trí trong không gian cảnh nhưng chưa lọt vào khung nhìn đầu | Bắt đầu đoạn độc thoại do kịch bản cung cấp |
| Độc thoại đầu | Hiện chữ dần; người chơi đọc từng câu | Bấm tiếp sau câu cuối đã hiện đủ |
| Chuyển khung nhìn | Dịch khung nhìn hé lộ Phương Anh ở xa, góc trên trái; khóa tiến thoại | Hiệu ứng hoàn tất |
| Tiếp tục cảnh | Trở lại luồng thoại/nội tâm do kịch bản cung cấp | Kịch bản EVT-003 kết thúc |
| Kết thúc | Giao kết quả hoàn thành cho hệ thống sự kiện | Hệ thống sự kiện xét cảnh tiếp theo theo luật đã chốt |

Không tự hard-code chuyển thẳng sang EVT-004 trong bộ hiển thị. Đề cương đã có quan hệ tiếp nối; cấu hình ưu tiên và ghép chuỗi vẫn cần hoàn thiện để hệ thống sự kiện chọn đúng.

## Tài nguyên và các lớp

| Lớp | Yêu cầu | Tình trạng |
|---|---|---|
| Sân trường | Nền không có người, đủ vùng ảnh ngoài khung nhìn đầu để dịch khung nhìn; tái sử dụng được | Đã duyệt, dùng `src/assets/images/backgrounds/san-truong/panorama.webp` |
| Học sinh nền | Ảnh nền trong suốt, mỗi nhóm chỉnh vị trí và tỷ lệ độc lập | Đã duyệt tám nhóm, dùng `src/assets/images/characters/hoc-sinh-nen/nhom-01.webp` đến `nhom-08.webp` |
| Phương Anh | Ảnh nền trong suốt, đủ dáng phù hợp khoảng cách xa; phối cảnh, ánh sáng và nét vẽ khớp sân trường | Đã duyệt ảnh toàn thân, dùng `src/assets/images/characters/phuong-anh/courtyard-fullbody.webp`; tỷ lệ trong cảnh đang căn |
| Bóng Phương Anh nếu cần | Lớp bóng riêng hoặc ghép trong ảnh nhân vật có nền trong suốt | Tùy nhu cầu hòa ảnh, chưa bắt buộc |
| Giao diện | Thoại và bảng tên tách khỏi không gian cảnh, đứng yên khi dịch khung nhìn | Tham chiếu phong cách hiện có, chưa chốt mọi thông số |

Sân trường, nhóm học sinh, Phương Anh và bóng nếu có cùng dùng một không gian bố cục và cùng chịu biến đổi khung nhìn. Không dịch độc lập từng lớp làm sai vị trí tương đối. Không tạo hai ảnh nền toàn cảnh chỉ để có/không có Phương Anh.

Ở đoạn sau khi Phương Anh đã rời đi, chỉ cần ẩn lớp của cô và bóng liên quan khi khung nhìn đang hướng đi nơi khác hoặc lúc chuyển cảnh. Đây là khả năng cần hỗ trợ cho cảnh sau, không tự thêm bước cô rời đi vào EVT-003.

## Dữ liệu cấu hình

Thiết kế cảnh cần các nhóm dữ liệu sau; đây là danh sách yêu cầu, chưa phải schema hoặc mã chạy được:

- Mã cảnh và liên kết tới EVT-003, kịch bản tương ứng.
- Tham chiếu ảnh nền, học sinh nền, Phương Anh và bóng nếu dùng.
- Vị trí, kích thước, thứ tự lớp và khả năng hiện/ẩn.
- Khung nhìn đầu và khung nhìn đích khi thấy Phương Anh.
- Đoạn thoại mở, điểm bắt đầu chuyển khung nhìn và đoạn kịch bản tiếp tục.
- Tốc độ chữ và thời lượng chuyển khung nhìn có thể chỉnh.

Không tự đặt đường dẫn ảnh chưa tồn tại, tọa độ hoặc ngày giờ chính thức để làm mẫu trông có vẻ hoàn chỉnh.

## Tích hợp và lưu tiến trình

Tải lại bản lưu trước EVT-003 sẽ dựng lại bố cục đầu và chạy cảnh từ đầu. Không phục hồi vị trí chữ hoặc tiến độ chuyển khung nhìn giữa chừng. Hệ thống sự kiện, không phải bộ hiển thị, quản lý hoàn thành, xét cảnh tiếp theo và lưu khi chuỗi kết thúc.

Lời thoại không tốn thời gian; chuyển động khung nhìn không tự tạo chi phí di chuyển. Nếu đoạn dẫn cần thay đổi giờ game, phải xác định riêng, không suy ra từ hoạt ảnh.

## Tiêu chí nghiệm thu

- Khung đầu có sân trường và học sinh; Phương Anh chưa lọt vào khung nhìn.
- Sau thao tác hợp lệ cuối đoạn mở, khung nhìn chuyển và hé lộ cô ở xa, góc trên trái.
- Các lớp giữ nguyên vị trí tương đối; giao diện không di chuyển theo cảnh.
- Học sinh nền không che cô, không yêu cầu tương tác để tạo không khí nhận lớp.
- Không thấy mép trống ngoài ảnh nền khi dịch khung nhìn.
- Có thể ẩn Phương Anh cùng bóng mà không thay ảnh nền, không để lại bóng hoặc hình cô trong nền.
- Các tình huống tiến thoại, khóa thao tác và tải lại đáp ứng SYS-001.
- Hết cảnh trả điều khiển cho hệ thống sự kiện, không đánh dấu đã chạy EVT-004 khi nó chưa diễn ra.

## Đề xuất và phần còn mở

- EVT-003 được chọn làm cảnh đầu game và ứng viên phù hợp cho demo; chưa đồng nghĩa bắt đầu làm demo hoặc đã chốt phạm vi demo.
- `repeat: once`, `miss_policy: required` và `combination: chainable` từng được đề xuất nhưng chưa có xác nhận riêng đầy đủ; giữ là đề xuất cấu hình, không ghi thành luật đã chốt.
- Mã địa điểm, số ưu tiên, ngày giờ khởi đầu và đường vào cảnh đầu game chưa chốt. Không dùng số 0 hoặc `null` thay cho các quyết định còn thiếu.
- Lời thoại, nội tâm và điểm kết cảnh đã có trong EVT-003 và được chuyển sang Ink cho bản thử. Chưa nối cấu hình xét sự kiện chính thức.
- Đã có kích thước ảnh, tọa độ và hai khung nhìn thử trong `src/content/events/evt-003/evt-003.scene.ts`; bố cục code và thông số chuyển động còn chờ duyệt sau khi xem bản chạy.
- Bản thử dùng nút tiến thoại; lỗi tải có thông báo và nút thử lại theo SYS-001. Các vùng tương tác chính thức ngoài nút chưa được mở rộng.
