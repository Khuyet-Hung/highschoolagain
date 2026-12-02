# Công nghệ và các quyết định đã chốt

Cập nhật: 30/11/2026. Người dùng đã chốt hướng công nghệ dưới đây cho High School Again. Hiện ưu tiên ghi nhận quyết định và chuẩn bị nền tảng; bản demo chưa phải ưu tiên và chưa chốt phạm vi triển khai.

Quy tắc sự kiện, thời gian, di chuyển, ngủ và lưu tiến trình đã chốt được tổng hợp tại [GAME_RULES.md](GAME_RULES.md).

Đọc [mục lục tài liệu kỹ thuật](docs/README.md) để tìm mẫu đặc tả, thiết kế hệ thống dùng chung và đặc tả chạy từng cảnh. Đã bắt đầu triển khai nền tảng React + TypeScript + Vite và bộ hiển thị SYS-001 theo sự đồng ý của người dùng ngày 30/11/2026; cách chạy và cấu trúc mã nguồn ban đầu nằm tại [README.md](README.md). Phạm vi demo vẫn chưa chốt.

## Yêu cầu đã chốt

- Game chơi trên trình duyệt, ưu tiên trình duyệt máy tính trước.
- Có thể chơi offline sau khi tải đủ mã và tài nguyên cần thiết về thiết bị.
- Một người phát triển; người dùng quen React và sẵn sàng học công nghệ mới khi phù hợp.
- Có lịch ngày, chọn địa điểm và tương tác bằng cách bấm vào các vùng trên ảnh nền.
- Thời gian di chuyển phụ thuộc vào khoảng cách và phương tiện di chuyển.
- Có thể có nhiều loại minigame, phần lớn đơn giản; các ví dụ người dùng nêu gồm bắn trứng khủng long, rắn săn mồi và ghép từ vựng. Đây là định hướng, chưa phải danh sách bắt buộc triển khai.
- Có định hướng làm demo trước bản đầy đủ, chưa có thời hạn. Demo chưa phải ưu tiên hiện tại.

## Bộ công nghệ đã chọn

| Thành phần | Công nghệ | Vai trò |
|---|---|---|
| Giao diện và cảnh chính | React + CSS | Ảnh nền, sprite nhân vật, vùng bấm tương tác, hội thoại, lựa chọn, bản đồ địa điểm, lịch và menu |
| Ngôn ngữ và công cụ phát triển | TypeScript + Vite | Viết code, chạy môi trường phát triển và đóng gói game web |
| Minigame có chuyển động | Phaser | Các trò cần vòng lặp cập nhật, chuyển động hoặc va chạm; kết nối với giao diện React |
| Kịch bản phân nhánh | Ink + inkjs | Viết và chạy lời thoại, lựa chọn, diễn biến trong cảnh |
| Trạng thái game | Zustand | Thời gian, địa điểm, quan hệ, cờ sự kiện và trạng thái thế giới dùng chung |
| Lưu tiến trình | IndexedDB qua idb | Các ô lưu, tự động lưu và dữ liệu lưu có phiên bản; hỗ trợ xuất/nhập tệp lưu |
| Chơi offline | vite-plugin-pwa | Service worker và bộ nhớ đệm cho mã cùng tài nguyên cần thiết |

Ren’Py và Godot là các phương án đã được cân nhắc trước đó; hướng được chọn hiện tại là bộ công nghệ web trong bảng.

## Phân chia trách nhiệm kỹ thuật

- React dựng cảnh khám phá bằng ảnh nền và vùng tương tác, cùng giao diện visual novel. Có thể kế thừa bố cục và tài nguyên đã duyệt của bản thử cảnh Huy ở sân trường.
- Phaser dùng cho các minigame phù hợp. Trò dạng chọn ô hoặc ghép từ đơn giản có thể dùng React; không bắt buộc mọi minigame đều chạy bằng Phaser.
- Mỗi minigame nhận dữ liệu đầu vào và trả kết quả cho game chính. Game chính áp dụng kết quả vào tiến trình, thời gian hoặc phần thưởng theo luật được duyệt sau.
- Logic lịch ngày, di chuyển và điều kiện sự kiện viết bằng TypeScript, tách khỏi phần hiển thị.
- Ink xử lý diễn biến trong cảnh; trạng thái thế giới có một nguồn dữ liệu chung. Tránh giữ các bản thời gian, quan hệ hoặc cờ sự kiện độc lập giữa Ink, React và Phaser.
- IndexedDB lưu tiến trình; bộ nhớ đệm của service worker phục vụ tài nguyên offline. Hai phần có trách nhiệm riêng.
- Giữ Obsidian và thư mục `story/` cho hồ sơ, đề cương, bí mật và quan hệ sự kiện; kịch bản chạy trong game được viết bằng Ink. Chưa xây bộ chuyển tự động toàn bộ ghi chú thành kịch bản.

## Yêu cầu cho chế độ offline

Người chơi cần có mạng để tải bộ nội dung lần đầu. Chỉ báo sẵn sàng chơi offline sau khi đủ mã, ảnh, âm thanh, font và kịch bản của bộ nội dung đó; bao gồm cả mã và tài nguyên minigame cần dùng.

Có cơ chế xuất/nhập tệp lưu để người chơi sao lưu tiến trình ngoài bộ nhớ trình duyệt. Việc tải nội dung offline cần được kiểm chứng bằng cách ngắt mạng, đóng rồi mở lại game và tiếp tục chơi.

## Những phần chưa chốt

- Phạm vi, thời điểm bắt đầu và nội dung demo. Đề xuất trước đó về một ngày, ba địa điểm, hai phương tiện và minigame rắn săn mồi chưa được duyệt.
- Số phút cụ thể cho từng minigame và các hoạt động còn lại. Minigame dùng thời lượng trong game riêng, không phụ thuộc thời gian ngoài đời; thắng/thua đều tốn thời lượng, thoát giữa chừng khôi phục bản lưu trước lượt chơi. Chi tiết tại [GAME_RULES.md](GAME_RULES.md).
- Khoảng cách và tốc độ thực tế của các tuyến/phương tiện, thời gian chờ. Công thức di chuyển và cách làm tròn lên mỗi 5 phút đã chốt. Mã nền tảng hiện biểu diễn lịch bằng năm/tháng/ngày và số phút trong ngày; đã có định dạng tệp lưu phiên bản 1 cho màn thử.
- Danh sách địa điểm, tuyến đường, phương tiện và minigame thực tế. Nhân vật xuất hiện theo sự kiện, không xây lịch sinh hoạt riêng cho từng nhân vật.
- Điểm số, phần thưởng, ảnh hưởng của minigame và lựa chọn lên quan hệ hoặc sự kiện.
- Phiên bản cụ thể của các thư viện, công cụ kiểm thử, nơi lưu trữ và phát hành website.
- Mở rộng cấu trúc mã nguồn, chính sách migration khi có phiên bản lưu/nội dung mới và phân phối offline nhiều chương. Cấu trúc ban đầu, định dạng lưu 1 và chính sách cập nhật PWA ban đầu được mô tả tại README.
- Hỗ trợ trình duyệt điện thoại ở giai đoạn sau.

Đã cài React, inkjs, Zustand, idb, vite-plugin-pwa và Workbox cùng công cụ phát triển/kiểm thử; phiên bản thực tế nằm trong `package.json` và `package-lock.json`. SYS-001, Ink, Zustand, hệ thống xét sự kiện, lưu/tải và di chuyển/ngủ đã được người dùng duyệt. Đã bổ sung cache PWA cho bản build hiện có: kiểm tra đủ tài nguyên trước khi báo offline, tải bù khi thiếu và chờ người chơi đóng/mở lại để nhận cập nhật. Đã kiểm tra đóng hẳn Edge, mở lại khi ngắt mạng và tiếp tục từ bản lưu. Bản thử bản đồ từ menu dùng năm địa điểm, ảnh v004 và thời lượng tuyến đã duyệt; chưa nối mạch truyện. Khoảng cách/tốc độ chưa chốt, các tuyến DEV vẫn dành cho thử kỹ thuật. Cách chạy và API được mô tả tại [README.md](README.md). Các thư viện còn lại sẽ được tích hợp theo từng bước theo yêu cầu của người dùng.

## Tài liệu tham khảo

- [Mẫu tích hợp Phaser và React](https://github.com/phaserjs/template-react)
- [Phaser Scenes](https://docs.phaser.io/phaser/concepts/scenes)
- [Vite](https://vite.dev/guide/)
- [Ink](https://www.inklestudios.com/ink/) và [inkjs](https://github.com/y-lohse/inkjs)
- [Zustand](https://github.com/pmndrs/zustand)
- [idb](https://github.com/jakearchibald/idb)
- [Vite PWA precache](https://vite-pwa-org.netlify.app/guide/service-worker-precache)
