# Quy tắc vận hành game đã chốt

Cập nhật: 02/12/2026. Tài liệu ghi nhận các quyết định đã được người dùng xác nhận về sự kiện, thời gian, di chuyển, ngủ, minigame và lưu tiến trình. Bộ công nghệ được lưu tại [TECH_STACK.md](TECH_STACK.md). Các hệ thống đã có bản thử được ghi tại [README.md](README.md); phạm vi demo truyện chưa chốt.

Các đặc tả kỹ thuật được tổ chức tại [mục lục tài liệu](docs/README.md). Chi tiết chạy từng cảnh không thay thế luật chung trong tài liệu này.

## Khám phá địa điểm và nhân vật

Người chơi chọn địa điểm rồi bấm tương tác trên ảnh nền. Nhân vật xuất hiện theo nội dung của sự kiện, không cần mô phỏng lịch sinh hoạt, đường đi hoặc hoạt động riêng của từng nhân vật.

Sự kiện quy định điều kiện xuất hiện, gồm địa điểm, thời gian và điều kiện tiến trình truyện khi cần, cùng các nhân vật tham gia. Khung giờ và quán nét từng được dùng để minh họa cơ chế, chưa phải sự kiện hoặc địa điểm chính thức của truyện.

Khi không có sự kiện hợp lệ, vẫn hiển thị ảnh nền và các tương tác thông thường của địa điểm. Người chơi có thể thực hiện hoạt động tại đó hoặc rời đi; nhân vật chỉ xuất hiện khi nội dung quy định họ có mặt.

## Kích hoạt và ưu tiên sự kiện

Khi đến địa điểm, game cập nhật giờ đến sau khi tính di chuyển, rồi dùng giờ đến và trạng thái hiện tại để xét sự kiện. Sự kiện hợp lệ tự bắt đầu, không cần bấm vào nhân vật hoặc dấu tương tác để kích hoạt.

Game kiểm tra lại sự kiện tại địa điểm hiện tại sau hoạt động làm tăng thời gian, sau khi ngủ dậy và sau mỗi sự kiện. Việc kiểm tra lại không tạo một lần đến mới; chỉ rời sang địa điểm khác rồi quay lại mới tính một lần đến mới. Các giới hạn lặp và quy tắc đứng riêng vẫn được giữ khi kiểm tra lại.

Chỉ xét sự kiện khi hành động kết thúc, dùng thời gian sau hành động; không chen ngang lúc di chuyển, ngủ hoặc chơi minigame. Ví dụ ngủ từ 23:00 tới 07:00 thì xét tại 07:00; sự kiện chỉ mở trong khoảng 02:00–04:00 không chạy trong giấc ngủ đó.

Khung giờ bao gồm giờ bắt đầu và không bao gồm giờ kết thúc. Ví dụ 05:00–12:00 hợp lệ lúc 05:00 và 11:59, hết hiệu lực lúc 12:00. Hỗ trợ khung qua nửa đêm: 22:00–02:00 bao gồm từ 22:00 đến trước 02:00 hôm sau.

- Mỗi sự kiện có số ưu tiên.
- Trong cùng một địa điểm, các sự kiện không được trùng số ưu tiên, kể cả khi điều kiện xuất hiện khác nhau.
- Các địa điểm khác nhau được dùng lại số ưu tiên.
- Số nhỏ được xét trước: ví dụ 10 → 20 → 30.
- Bộ kiểm tra dữ liệu phải báo rõ địa điểm và các sự kiện bị trùng số để sửa; không dùng ngẫu nhiên để giải quyết trùng ưu tiên.

## Sự kiện nối tiếp và sự kiện đứng riêng

“Cùng xuất hiện” có nghĩa là chạy nối tiếp trong cùng một lần đến địa điểm, không phải phát đồng thời nhiều cảnh.

| Quy tắc kết hợp | Hành vi |
|---|---|
| Cho phép nối tiếp | Sau khi hoàn thành, kiểm tra lại điều kiện và chọn sự kiện phù hợp tiếp theo theo độ ưu tiên |
| Đứng riêng | Phải là sự kiện duy nhất chạy trong lần đến địa điểm đó |

Nếu sự kiện đứng riêng được chọn đầu tiên, chạy xong trả quyền điều khiển và không mở thêm sự kiện trong lần đến đó. Nếu đã chạy sự kiện khác, sự kiện đứng riêng phải chờ lần đến sau và chỉ xuất hiện nếu khi đó còn đủ điều kiện.

Sau mỗi sự kiện nối tiếp, việc xét lại dùng trạng thái mới: kết quả hoặc lựa chọn vừa xảy ra có thể mở hay đóng sự kiện khác. Sự kiện đứng riêng bị hoãn không mặc nhiên được bảo đảm sẽ xuất hiện lại.

Nếu gặp sự kiện đứng riêng không được chạy vì lần đến hiện tại đã có sự kiện khác, bỏ qua nó và tiếp tục xét các sự kiện nối tiếp còn lại theo độ ưu tiên. Nó không chặn những sự kiện hợp lệ phía sau.

## Cách xử lý thời hạn và tiến trình

Game hỗ trợ ba cách, được quy định riêng cho từng sự kiện:

| Cách xử lý | Hành vi |
|---|---|
| Có thể bỏ lỡ | Hết thời hạn thì không còn xuất hiện; truyện tiếp tục theo trạng thái chưa gặp sự kiện |
| Chờ dịp phù hợp | Chưa xem thì được xét lại khi có dịp đủ điều kiện |
| Bắt buộc để tiến truyện | Chưa hoàn thành thì chưa mở phần truyện phụ thuộc vào sự kiện đó |

Các cách này cũng áp dụng khi sự kiện bị hoãn vì quy tắc đứng riêng.

Sự kiện bắt buộc không hết hạn vĩnh viễn. Nếu bỏ lỡ khung giờ hôm nay, nó chờ dịp đủ điều kiện tiếp theo. Nó chỉ chặn phần truyện phụ thuộc; người chơi vẫn có thể thực hiện hoạt động khác.

## Số lần lặp sự kiện

Hiện chỉ hỗ trợ ba kiểu sau để giảm độ phức tạp. Có thể bổ sung kiểu khác về sau, chưa triển khai trước.

| Kiểu lặp | Hành vi |
|---|---|
| Một lần | Hoàn thành rồi không xuất hiện lại |
| Mỗi ngày một lần | Ngày mới được xét lại nếu đủ điều kiện |
| Mỗi lần đến | Được xét lại khi quay lại địa điểm, không tự lặp trong cùng lần đến |

Kiểu lặp, cách xử lý thời hạn và quy tắc kết hợp là các thuộc tính riêng của sự kiện.

Sự kiện mỗi ngày một lần được xét lại cho ngày mới dù người chơi chưa rời địa điểm. Việc xét diễn ra sau hành động làm thời gian tiến qua 00:00, dùng thời điểm hành động kết thúc; không tự kích hoạt giữa hành động. Quy tắc đứng riêng vẫn giữ nguyên.

## Đồng hồ và ngày trên lịch

- Thời gian chỉ tiến khi người chơi thực hiện hành động có thời lượng; không tự trôi theo thời gian ngoài đời.
- Mọi cuộc trò chuyện đều không tốn thời gian, bất kể độ dài hoặc lựa chọn trong hội thoại.
- Qua 00:00, lịch chuyển sang ngày mới dù người chơi chưa ngủ.
- Sự kiện mỗi ngày một lần tính theo ngày trên lịch, không tính theo lần ngủ hoặc thức dậy.
- Lịch hiển thị ngày/tháng/năm và thứ; ngày bắt đầu câu chuyện chưa chốt.
- Với khung giờ qua nửa đêm, điều kiện ngày/thứ tính theo ngày bắt đầu khung giờ. Ví dụ thứ Sáu 22:00–02:00 vẫn hợp lệ lúc 01:00 thứ Bảy; giao diện hiển thị đúng ngày thứ Bảy.
- Giới hạn mỗi ngày một lần vẫn tính theo ngày thực tế trên lịch. Trường hợp nội dung đặc biệt cần tính một lần cho cả buổi qua nửa đêm sẽ xem xét khi có sự kiện cụ thể; hiện chưa thêm kiểu lặp hoặc cấu hình ngoại lệ.
- Người chơi có thể thức xuyên đêm tới sáng. Không có giờ bắt buộc kết thúc ngày hoặc tự ép ngủ.
- Quay về màn hình địa điểm, xem bản đồ, lịch, hồ sơ và quan sát thông thường không tốn thời gian.
- Các hoạt động có thời lượng phải hiển thị thời lượng trước khi bắt đầu.

## Di chuyển

Thời gian di chuyển được tính từ khoảng cách và tốc độ phương tiện, sau đó làm tròn lên bội số 5 phút.

```text
Thời gian thô (phút) = khoảng cách (km) / tốc độ (km/h) × 60
Thời gian áp dụng (phút) = ceil(thời gian thô / 5) × 5
```

Ví dụ: 3 phút → 5 phút; 11 phút → 15 phút; đúng 15 phút giữ nguyên. Quãng đường 3 km với tốc độ 12 km/h mất 15 phút.

Trước khi xác nhận di chuyển, người chơi thấy thời lượng đã làm tròn và giờ đến dự kiến. Khi tới nơi, game dùng giờ đến để xét sự kiện.

Các con số trên chỉ minh họa công thức, chưa quy định khoảng cách hoặc tốc độ thực tế trong game.

## Ngủ và báo thức

Từ 21:00 khi ở trong phòng, người chơi có lựa chọn **Đi ngủ**, sau đó đặt giờ báo thức. Báo thức tính theo lần tiếp theo đồng hồ chạm giờ đã chọn. Bản đầu giữ lựa chọn qua nửa đêm đến trước 06:00 để có thể ngủ khi thức khuya; đây là mốc thử có thể điều chỉnh.

| Giờ bắt đầu ngủ | Báo thức | Thời điểm báo thức |
|---|---|---|
| 23:00 | 06:00 | 06:00 ngày hôm sau |
| 02:00 | 08:00 | 08:00 cùng ngày |
| 06:00 | 06:00 | 06:00 ngày hôm sau, ngủ 24 giờ |

Trước khi xác nhận ngủ, hiển thị ngày giờ báo thức, tổng thời gian ngủ dự kiến và các mức dậy trễ có thể xảy ra. Bảng trên minh họa phép tính lần báo thức tiếp theo; ví dụ 06:00 bằng 06:00 không mở quyền đi ngủ ngoài khung giờ cho phép.

Đến giờ báo thức, chơi mini game thanh màu: vạch chạy qua lại, người chơi chốt một lần. Vào xanh thì dậy đúng giờ; các vùng càng xa xanh thì dậy càng trễ. Ngủ ít làm vùng xanh hẹp hơn; tốc độ giữ cố định và luôn có vùng xanh có thể thắng. Không yêu cầu chơi lại khi trượt.

Bản đầu dùng xanh +0 phút, vàng +15, cam +30, đỏ +60. Đây là thông số để thử cân bằng. Thời gian ngủ dùng tính độ khó là khoảng từ lúc đi ngủ đến giờ báo thức, chưa cộng phần trễ. Khi hoàn tất, cộng cả thời gian ngủ và trễ, tự động lưu rồi xét sự kiện ở giờ thức thực tế. Không có hình phạt riêng ngoài việc mất thời gian, trừ khi nội dung sự kiện được duyệt sau này quy định.

Trước lượt ngủ lưu checkpoint trước khi ngủ. Thoát mini game hoặc đóng game giữa lượt khôi phục checkpoint này. Chi tiết trạng thái và thông số bản đầu tại [SYS-002](docs/specs/systems/SYS-002-sleep-and-wake.md).

## Minigame

- Mỗi minigame quy định thời lượng trong thế giới game, không phụ thuộc thời gian người chơi thực sự chơi ngoài đời.
- Hiển thị thời lượng trước khi bắt đầu. Chỉ áp dụng thời lượng và kết quả khi lượt chơi hoàn tất.
- Thắng hoặc thua đều được tính là hoàn tất lượt chơi và tiêu tốn thời lượng đã quy định. Điểm số, phần thưởng và kết quả khác do từng trò quy định.
- Trước mỗi minigame, tạo bản tự động lưu để có thể khôi phục toàn bộ trạng thái ngay trước lượt chơi.
- Thoát giữa chừng sẽ tải lại bản lưu đó, khôi phục cả thời gian và tiến trình; không giữ kết quả hoặc phần thưởng của lượt bị thoát.

## Lưu tiến trình

- Có 10 ô lưu thủ công, dùng khi người chơi đang tự do tại địa điểm.
- Có 3 ô tự động lưu luân phiên.
- Tự động lưu ngay khi hành động hoàn tất, trước khi mở sự kiện mới; lưu tiếp khi chuỗi sự kiện kết thúc. Áp dụng cho việc di chuyển, ngủ và các hoạt động có thời lượng.
- Trước khi bắt đầu minigame, dùng một trong 3 ô tự động lưu để lưu trạng thái trước lượt chơi. Ghi nhớ ô cần khôi phục và bảo vệ bản đó khỏi bị ghi đè trong suốt lượt chơi; không có ô riêng ngoài 3 ô tự động lưu.
- Khi hoàn tất minigame, áp dụng thời lượng và kết quả rồi tiếp tục cơ chế tự động lưu, xét sự kiện. Chỉ thoát giữa chừng mới tải lại trạng thái trước minigame.
- Hiện chưa hỗ trợ lưu giữa hội thoại hoặc minigame để giảm độ phức tạp. Nếu đóng game giữa hội thoại rồi tải lại bản tự động lưu trước cảnh, cảnh bắt đầu lại từ trạng thái đã lưu đó.
- Công nghệ lưu và yêu cầu xuất/nhập tệp lưu được ghi trong [TECH_STACK.md](TECH_STACK.md).

## Hiển thị thoại và chuyển khung nhìn

- Chữ hiện dần từ văn bản có sẵn; không sinh nội dung bằng AI trong khi chơi.
- Bấm tiếp khi chữ đang hiện dần sẽ hiện đủ câu hiện tại, không đồng thời chuyển bước.
- Bấm tiếp khi câu đã đầy đủ mới chuyển sang câu hoặc bước kế tiếp.
- Khi khung nhìn chuyển động, khóa tiến thoại và bỏ qua thao tác bấm thêm, không lưu để thực hiện sau.
- Chờ hiệu ứng hoàn tất rồi mới tiếp tục thoại.
- Tốc độ chữ và thời lượng chuyển khung nhìn là tham số có thể chỉnh; chưa chốt số cụ thể.
- Chi tiết dùng chung tại [SYS-001](docs/specs/systems/SYS-001-dialogue-and-camera.md); áp dụng đầu tiên tại [SCN-EVT-003](docs/specs/scenes/SCN-EVT-003-school-courtyard.md).

## Những chi tiết còn cần quyết định

- Số phút cụ thể của từng minigame và các hoạt động có thời lượng khác; điểm số, phần thưởng và hệ quả cụ thể của từng trò.
- Ngày bắt đầu game và giá trị thời gian, địa điểm, ưu tiên thực tế cho từng sự kiện.
- Các điều kiện và nội dung thực tế bảo đảm sự kiện bắt buộc còn có dịp xuất hiện; chưa có bộ kiểm tra dữ liệu để phát hiện mọi trường hợp kẹt tiến trình.
- Nội dung dữ liệu lưu, cách nâng cấp dữ liệu khi game cập nhật và giao diện quản lý/xuất/nhập bản lưu.

Các chi tiết trong phần này chưa được duyệt thành luật. Tài liệu không gán các quy tắc mới vào những sự kiện truyện hiện có và không thay đổi nội dung trong `story/`.
