---
type: template
entity_type: event
---

# Mẫu sự kiện

Mẫu trống, không phải sự kiện của game. Khi tạo ghi chú, thay frontmatter bằng `id`, `type: event`, `title`, `status: draft`, `arcs: []`, `characters: []`, `relations: []`; cấp mã `EVT` chưa dùng và đặt tên file theo mã.

## Vai trò và tóm tắt

## Thời gian và địa điểm

## Điều kiện xuất hiện

Phân biệt: tất cả điều kiện, ít nhất một điều kiện, điều kiện phủ định. Khi chưa rõ, ghi câu hỏi thay vì coi danh sách rỗng là cảnh tự do xuất hiện.

## Nhận thức trước cảnh

Ai biết hoặc tin điều gì? Nguồn thông tin đến từ đâu? Người chơi biết gì khác nhân vật?

## Diễn biến chính

## Lựa chọn và hậu quả

| Lựa chọn | Điều kiện | Thay đổi ngay | Hậu quả về sau |
|---|---|---|---|

## Nhận thức và trạng thái sau cảnh

## Bỏ lỡ, hoãn và cạnh tranh lịch

## Quan hệ với ghi chú khác

Lưu quan hệ có cấu trúc trong `relations`: mỗi mục có `kind`, `target` là ID và `guard` nếu phụ thuộc nhánh. Các loại: `requires`, `causes`, `blocks`, `reveals`, `alternative_to`, `related_to`. Với `requires`, đích là sự kiện cần trước; với `reveals`, ghi người nhận ở phần nhận thức. Không tạo liên kết tới thực thể chưa có mà không ghi rõ đó là đề xuất.

## Nguồn và phần đã duyệt

## Câu hỏi mở
