# Mục lục tài liệu kỹ thuật

Đọc trang này trước khi tìm hoặc viết đặc tả. Phạm vi tài liệu là thiết kế để chạy game; nội dung truyện và lời thoại do phần xây dựng kịch bản cung cấp.

## Nguồn quyết định chung

| Tài liệu | Nội dung |
|---|---|
| [Công nghệ](../TECH_STACK.md) | Bộ công nghệ, phân chia trách nhiệm và offline |
| [Quy tắc game](../GAME_RULES.md) | Sự kiện, thời gian, di chuyển, ngủ, minigame, lưu và điều khiển thoại |
| [Kho truyện](../story/Bắt%20đầu.md) | Hồ sơ và đề cương truyện; không phải đặc tả chạy game |

## Đặc tả hiện có

| Mã | Tệp | Phạm vi | Trạng thái |
|---|---|---|---|
| SYS-001 | [Thoại và chuyển khung nhìn](specs/systems/SYS-001-dialogue-and-camera.md) | Quy tắc hiển thị và xử lý thao tác dùng chung | Đã triển khai, kiểm thử và được người dùng duyệt; đã nối Ink, sự kiện và kiểm tra chạy lại từ bản lưu IndexedDB trong màn thử |
| SYS-002 | [Ngủ và thức dậy](specs/systems/SYS-002-sleep-and-wake.md) | Đặt báo thức, thanh màu, độ khó theo thời lượng ngủ và giờ thức trễ | Đã có mã trong màn thử lưu/tải; chưa nối phòng trong tuyến truyện; thông số cân bằng đang thử |
| SCN-EVT-003 | [Cảnh mở đầu nhìn thấy Phương Anh](specs/scenes/SCN-EVT-003-school-courtyard.md) | Các lớp ảnh và trình tự chạy EVT-003 | Đã có bản thử React/Ink, tám nhóm học sinh và màn căn bố cục; tọa độ đang thử, chưa nối lịch sự kiện/EVT-004/lưu tiến trình |

Chỉ cập nhật trạng thái thành đã triển khai hoặc đã kiểm chứng khi có mã và kết quả kiểm tra tương ứng. Đã đồng ý thiết kế không có nghĩa đã có tính năng chạy được.

## Cấu trúc thư mục

```text
docs/
  README.md
  templates/
    SPEC_TEMPLATE.md
  specs/
    systems/    # Cơ chế dùng lại ở nhiều cảnh
    scenes/     # Trình tự dựng và chạy từng cảnh
```

Chỉ tạo thêm nhóm thư mục khi có đặc tả thực tế cần lưu. Không tạo sẵn một cây thư mục lớn hoặc các tài liệu trống.

## Quy ước cho người viết và AI

1. Tìm trong mục lục và theo mã trước khi tạo tệp, tránh nhiều đặc tả cùng một chức năng.
2. Đọc tài liệu mục tiêu, luật chung được dẫn và đúng ghi chú truyện liên quan; không cần đọc toàn bộ kho.
3. Dùng [mẫu đặc tả](templates/SPEC_TEMPLATE.md). Giữ mã ổn định; cảnh gắn với sự kiện dùng `SCN-EVT-xxx`, hệ thống dùng `SYS-xxx`. Tên tệp gồm mã và mô tả ngắn bằng tiếng Anh để dễ tìm.
4. Đầu tệp luôn có mã, loại, trạng thái, ngày cập nhật và nguồn liên quan. Mỗi đặc tả có phần còn mở, dù chỉ ghi “Không có”.
5. Luật toàn game nằm trong `GAME_RULES.md`; cơ chế dùng chung nằm trong đặc tả hệ thống; cảnh chỉ ghi cách áp dụng và dữ liệu riêng. Dẫn liên kết thay vì chép lại toàn bộ luật.
6. Phân biệt hành vi đã được duyệt, chi tiết kỹ thuật đề xuất và câu hỏi mở. Không dùng `null` để vừa biểu thị “chưa quyết định” vừa biểu thị “không giới hạn”.
7. Khi nguồn mâu thuẫn, nêu rõ khác biệt và đối chiếu quyết định của người dùng; không âm thầm sửa truyện hoặc coi ví dụ kỹ thuật là nội dung chính thức.
8. Khi thêm, đổi tên hoặc đổi trạng thái đặc tả, cập nhật mục lục này và các liên kết phụ thuộc. Không tự sửa `AGENTS.md` hay áp dụng các quy ước này ra ngoài phạm vi tài liệu.

Phân cấp tài liệu giúp tìm đúng nguồn, không trao quyền thay đổi nội dung: mọi thay đổi vẫn tuân theo yêu cầu người dùng và `AGENTS.md`.
