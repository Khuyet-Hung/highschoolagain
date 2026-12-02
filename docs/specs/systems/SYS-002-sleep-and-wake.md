---
id: SYS-002
kind: system
status: implemented_in_dev
updated: 2026-12-02
related_events: []
depends_on: []
---

# Ngủ, báo thức và mini game thức dậy

## Mục đích và phạm vi

Cho người chơi đặt báo thức và chốt vạch trên thanh màu để quyết định giờ thức thực tế. Đã nối vào màn `/dev` → **Thử lưu và tải**; chưa có màn khám phá phòng trong phần truyện để gắn lựa chọn này. Không thêm nội dung, quan hệ hoặc hình phạt truyện.

## Nguồn và phụ thuộc

- Người dùng đồng ý phương án ngủ/báo thức và mini game thanh màu trong trao đổi ngày 02/12/2026.
- [Luật thời gian, sự kiện và lưu](../../../GAME_RULES.md).
- [Công nghệ](../../../TECH_STACK.md): bản đầu dùng React/CSS và vòng lặp `requestAnimationFrame`, không cần thêm thư viện.

## Hành vi đã chốt

- Trong phòng, từ 21:00 có lựa chọn **Đi ngủ**, sau đó đặt báo thức và xem thời lượng ngủ dự kiến.
- Vạch chạy qua lại với tốc độ cố định; mỗi lượt chốt một lần bằng chuột, cảm ứng hoặc bàn phím qua nút **Chốt vạch**.
- Xanh dậy đúng giờ; vàng, cam, đỏ lần lượt dậy trễ hơn. Khoảng cách tới xanh càng xa thì trễ càng nhiều.
- Ngủ ít làm vùng xanh hẹp hơn nhưng luôn còn cơ hội thắng.
- Không chơi lại khi trượt. Bấm **Thức dậy** để áp dụng kết quả; không có hoạt động phát sinh giữa giấc ngủ.
- Dậy trễ làm mất thời gian buổi sáng. Sự kiện dùng giờ thức thực tế để xét điều kiện.

## Trình tự và trạng thái

| Bước | Xử lý | Chuyển bước |
|---|---|---|
| Tự do trong phòng vào giờ ngủ | Hiện Đi ngủ | Người chơi chọn |
| Đặt báo thức | Hiện giờ báo thức, thời lượng và khả năng trễ tối đa | Xác nhận hoặc hủy |
| Bắt đầu ngủ | Ghi và bảo vệ checkpoint trước khi ngủ | Ghi thành công mới mở thanh màu |
| Báo thức | Vạch tự chạy, đồng hồ thế giới chưa công bố kết quả | Một lần chốt |
| Đã chốt | Dừng vạch, hiện số phút trễ và giờ thức thực tế | Bấm Thức dậy |
| Hoàn tất | Lưu tổng thời lượng ngủ + trễ, cập nhật thế giới, xét sự kiện | Trả quyền tự do hoặc mở sự kiện |
| Thoát lượt | Khôi phục checkpoint trước khi ngủ | Trở về địa điểm |

Trong lượt khóa lưu thủ công, di chuyển, ngủ lần nữa và các nút hoàn tất minigame thử khác. Bấm chốt nhiều lần giữ kết quả đầu tiên. Lỗi lưu giữ kết quả đã chốt để thử ghi lại. Ẩn trang tạm dừng vạch; đổi màn thử rồi quay lại vẫn giữ lượt và kết quả. Đóng hoặc tải lại trang khôi phục checkpoint trước khi ngủ theo luật minigame chung.

## Dữ liệu và tài nguyên

Không cần tài nguyên ảnh mới. Thanh màu, vạch và chú giải dựng bằng CSS; chữ và dấu ✓ giúp nhận biết đích ngoài màu sắc.

| Dữ liệu | Bản đầu để thử cân bằng |
|---|---|
| Phòng | Danh sách mã địa điểm truyền vào `WorldActions`; DEV-LOC-A là phòng thử, không chốt địa điểm truyện |
| Khoảng được ngủ | 21:00 đến trước 06:00, kể cả sau nửa đêm |
| Báo thức mặc định | 06:00, người chơi được thay đổi |
| Một chiều chạy vạch | 1.400 ms, cố định |
| Xanh | 0 phút trễ; ở giữa thanh |
| Vàng / cam / đỏ | +15 / +30 / +60 phút; đối xứng hai bên xanh |
| Độ rộng xanh | Ngủ ≤4 giờ: 8%; ≥8 giờ: 24%; nội suy tuyến tính ở giữa |
| Biên giữa hai vùng | Ưu tiên vùng có ít phút trễ hơn |

## Tích hợp và lưu tiến trình

`src/game/sleep.ts` tính vùng màu, vị trí vạch và kết quả. `WorldActions` quản lý lượt ngủ và chống bản xem trước giả/lỗi thời. `src/minigames/alarm-clock/AlarmClockGame.tsx` nhận lượt ngủ, hiển thị và trả thao tác cho bên điều phối.

Thời lượng dùng để tính khó là từ giờ bắt đầu ngủ tới lần tiếp theo đồng hồ chạm giờ báo thức, không cộng phần ngủ nướng. Thời lượng áp dụng cuối cùng gồm cả số phút trễ. Không tạo lần đến địa điểm mới. Chỉ xét sự kiện ở giờ cuối cùng; không xét ở giờ báo thức khi người chơi còn ngủ nướng.

Dùng `SaveSession.beginMinigame`, `finishMinigame`, `abortMinigame` và ba ô tự động luân phiên hiện có. Không thêm schema lưu; bản lưu trước lượt chứa trạng thái trước khi ngủ, bản sau lượt chứa giờ thức thực tế. Trong lúc chơi giao diện hiển thị giờ báo thức dự kiến; đồng hồ thế giới chỉ cập nhật sau khi hoàn tất và lưu thành công.

## Tiêu chí nghiệm thu

- Ngoài phòng hoặc ngoài khoảng giờ ngủ không có lựa chọn Đi ngủ; 21:00 được, 06:00 không được.
- Xem trước không làm đổi thời gian; báo thức qua nửa đêm chuyển ngày đúng.
- Ngủ ngắn có vùng xanh nhỏ hơn ngủ dài, tốc độ vạch bằng nhau.
- Các vùng cho đúng bốn mức trễ; chốt nhiều lần không thay kết quả.
- Sau hoàn tất, thời gian và bản lưu bằng giờ báo thức cộng số phút trễ; giữ nguyên địa điểm và mã lần đến.
- Sự kiện hết hạn trong khoảng ngủ nướng không chạy lúc báo thức.
- Lỗi ghi cho phép thử lại cùng kết quả; thoát hoặc tải lại trang khôi phục trước khi ngủ.
- Nút điều khiển dùng được bằng chuột và Space; thanh không làm tràn ngang ở màn nhỏ.

## Đề xuất và phần còn mở

- Các giá trị cân bằng trong bảng là thông số bản thử, cần chơi thử trước khi chốt cho bản chính thức.
- Khoảng sau nửa đêm đến trước 06:00 là cách triển khai ban đầu để không khóa việc đi ngủ lúc thức khuya; mốc kết thúc có thể điều chỉnh.
- Chờ màn khám phá phòng và mã địa điểm chính thức để nối vào tuyến truyện. Không tự tạo phòng hoặc hậu quả truyện trong bước này.
