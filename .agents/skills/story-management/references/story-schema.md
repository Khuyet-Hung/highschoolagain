# Quy ước ghi chú mặc định

Chỉ áp dụng khi được phép tạo kho mới hoặc khi chưa có quy ước tương đương. Đây là mô hình biên tập, không phải định dạng bắt buộc của engine game.

## Tổ chức

Đề xuất một kho tại `story/`, chia `events/`, `characters/`, `facts/`, `arcs/` và `views/`. Chỉ tạo thư mục khi có nội dung cần dùng. Không coi những đường dẫn này là đã tồn tại.

Mỗi thực thể là một file Markdown với YAML frontmatter. Tên file mặc định chính là ID, chẳng hạn `EVT-001.md`; tiêu đề đọc được nằm trong thuộc tính `title` và nội dung. ID dùng tiền tố `EVT`, `CHR`, `FACT`, `ARC`; không đánh lại số khi đổi trình tự truyện.

Các thuộc tính chung:

| Thuộc tính | Ý nghĩa |
|---|---|
| `id` | ID duy nhất trong kho |
| `type` | `event`, `character`, `fact`, `arc` |
| `title` | Tên tiếng Việt dễ đọc |
| `status` | `idea`, `draft`, `approved`, `archived` |
| `arcs` | Danh sách ID tuyến có liên quan, nếu có |

Nội dung đã chốt làm căn cứ cần ghi nguồn ngay trong ghi chú: yêu cầu người dùng, ghi chú đã duyệt hoặc vị trí kịch bản. Không gán ngày duyệt, trích dẫn hay nguồn không có thật.

## Ghi chú sự kiện

Ví dụ dưới đây chỉ minh họa schema, không phải nội dung được duyệt của game:

```markdown
---
id: EVT-003
type: event
title: Đối chất sau khi bí mật bị tiết lộ
status: draft
arcs: [ARC-001]
characters: [CHR-001, CHR-002]
relations:
  - kind: requires
    target: EVT-002
    guard: "Nhánh bí mật bị tiết lộ"
---

# Đối chất sau khi bí mật bị tiết lộ

## Vai trò trong truyện
Mô tả mục tiêu cảnh, mâu thuẫn và điều thay đổi sau cảnh.

## Điều kiện
- Tất cả: sự kiện EVT-002 đã hoàn thành; CHR-002 biết CHR-001 là người tiết lộ FACT-001.
- Nguồn nhận biết: cần xác định ai báo cho CHR-002 và lúc nào.

## Thời gian và địa điểm
Sau EVT-002. Khung giờ và địa điểm chưa chốt.

## Lựa chọn và hậu quả
- Nhận lỗi: ghi hậu quả cụ thể khi được chốt.
- Chối bỏ: ghi hậu quả cụ thể khi được chốt.

## Câu hỏi mở
Nguồn thông tin khiến CHR-002 biết danh tính người tiết lộ?
```

Một cảnh thiếu nguyên nhân như ví dụ này vẫn là bản nháp có vấn đề được ghi rõ; không coi là sẵn sàng triển khai chỉ vì có đủ các trường.

## Quan hệ có hướng

Ghi quan hệ tại thực thể nguồn; tìm tham chiếu ngược khi cần, không bắt duy trì hai danh sách đối xứng. Trong `relations`, mỗi mục có `kind`, `target`, và `guard` nếu chỉ đúng trong một nhánh. Các `target` là ID, không phải tiêu đề.

| `kind` tại A, đích B | Cách hiểu và hướng hiển thị |
|---|---|
| `requires` | A cần B; vẽ B → A, nhãn “cần trước” |
| `causes` | A trực tiếp gây ra B; vẽ A → B |
| `blocks` | A ngăn B trong điều kiện đã ghi; vẽ A → B |
| `reveals` | A tiết lộ sự thật B; vẽ A → B; ghi người nhận và điều kiện trong nội dung A |
| `alternative_to` | A là diễn biến thay thế B; hiển thị cạnh không hướng; ghi điều kiện chọn từng nhánh |
| `related_to` | Liên hệ tham khảo; hiển thị cạnh không hướng, không suy ra nhân quả |

Quan hệ `requires` chỉ xác định phụ thuộc; điều kiện trong nội dung mới quyết định cần tất cả hay chỉ một trong các phụ thuộc. Khi có công thức phức tạp, lưu biểu thức rõ ràng hoặc nhóm điều kiện được đặt tên; đừng rút gọn thành danh sách cạnh gây hiểu sai. Không suy ra thứ tự thời gian hoặc mức thiện cảm từ loại quan hệ.

Trong nội dung có thể dùng wikilink, ví dụ `[[events/EVT-002|Sự kiện trước]]`, tính từ gốc kho Obsidian. Đó là liên kết để đọc, không phải một quan hệ nhân quả bổ sung. Dữ liệu `relations` không tự trở thành cạnh có kiểu trong Graph view mặc định.

## Các loại ghi chú khác

- **Nhân vật:** động cơ, quan hệ, giới hạn hiểu biết ban đầu, thông tin đã chốt về tiểu sử. Thay đổi hiểu biết theo nhánh nằm ở sự kiện tương ứng, không ghi thành kiến thức mặc định của nhân vật.
- **Sự thật/bí mật:** nội dung mệnh đề, sự thật khách quan hay điều còn chưa chốt, ai biết hoặc tin gì ban đầu, các sự kiện tiết lộ/bác bỏ liên quan. Nếu một niềm tin sai, ghi rõ khác với sự thật khách quan.
- **Tuyến:** mục tiêu, các mốc lớn, điểm giao với tuyến khác, điều kiện kết thúc. Liên kết tới sự kiện thay vì chép lại toàn bộ cảnh.

Định nghĩa trạng thái game khi có nhu cầu thực tế: tên, ý nghĩa, kiểu/giá trị hợp lệ, mặc định, sự kiện ghi và sự kiện đọc. Phân biệt trạng thái đơn điệu như “đã từng thấy” với trạng thái có thể đảo như “đang giữ đồ vật”. Không lưu trạng thái hiện tại của một lượt chơi vào ghi chú thiết kế dùng chung.
