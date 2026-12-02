# High School Again

Nền tảng React + TypeScript + Vite. Bước triển khai đầu tiên là bộ hiển thị thoại và chuyển khung nhìn [SYS-001](docs/specs/systems/SYS-001-dialogue-and-camera.md).

## Chạy trên máy

Yêu cầu Node.js 22.12+ hoặc 24 LTS và npm. Cài và chạy từ thư mục dự án:

```powershell
npm.cmd ci
npm.cmd run dev
```

Mở địa chỉ Vite in ra trong terminal. Trên PowerShell dùng `npm.cmd` nếu máy chặn thực thi `npm.ps1`.

## Menu game

Trang gốc `/` là menu chính theo mẫu v001 đã chọn: nền sân trường màu nước, tiêu đề serif, menu xanh/kem. Chữ và nút là HTML tương tác trên nền WebP sạch, khung 16:9 tự vừa màn hình.

- **Bắt đầu** mở EVT-003 bằng giao diện chơi không có thanh preview/căn bố cục. Kết thúc phần nội dung hiện có là “Còn tiếp.”, có nút về menu; chưa nối EVT-004 hoặc lưu tiến trình truyện.
- **Tiếp tục** bị khóa và **Tải game** báo trống vì chưa có bộ lưu tiến trình cho phần truyện này; không đọc hoặc dùng lẫn dữ liệu DEV.
- **Cài đặt** lưu tốc độ chữ và bật/tắt âm thanh trong localStorage; hiện chưa có nhạc nền. Trạng thái và tải/kiểm tra offline nằm trong cài đặt.
- **Giới thiệu**, đóng hộp thoại bằng Escape, icon âm thanh và toàn màn hình có thể dùng trực tiếp. Trình duyệt quyết định có cho phép fullscreen hay không.

Màn thử kỹ thuật được chuyển sang `/dev` khi chạy Vite dev. Bản build chỉ có giao diện game; mã và tài nguyên chỉ dùng DEV không được đóng gói. Các hướng dẫn thử SYS-001/Ink/trạng thái/sự kiện/lưu phía dưới áp dụng sau khi mở `/dev`.

Menu và các hộp thoại: `src/features/menu/`; điều phối màn hình game: `src/app/GameApp.tsx`; điều hướng game/phát triển: `src/app/App.tsx`; công cụ phát triển: `src/dev/DevApp.tsx`.

## Bản thử bản đồ di chuyển

Từ menu chính, bấm **Thử bản đồ**, hoặc mở `/?map=1`. Dùng ảnh v004 đã duyệt và năm điểm bấm: nhà Hưng, tiệm tạp hóa, tiệm net, trường, bãi biển. Chọn địa điểm để xem thời lượng/giờ đến, rồi bấm **Đi đến**. Chọn nơi hiện tại không tốn thời gian. Dấu vị trí đổi sau khi ghi tự động lưu thành công; lỗi ghi cho phép thử lại mà chưa di chuyển.

Các tuyến dùng thời lượng đã duyệt trong `story/Địa điểm.md`: nhà–tạp hóa 5 phút, nhà–net 5 phút, net–trường 10 phút, trường–biển 5 phút, hai chiều. Các điểm khác cộng thời gian dọc các trục nối. Đi ngang không tạo lần đến hoặc xét sự kiện tại nơi trung gian. Không suy ra khoảng cách hoặc tốc độ từ các giá trị này.

Đây là bản thử giao diện riêng, chưa nối EVT-004 đến EVT-007, chưa có ảnh khám phá bên trong địa điểm. Mỗi lần mở lại bản thử bắt đầu tại nhà lúc 13:00 ngày kỹ thuật 01/01/2000; không quy định giờ bắt đầu của truyện. Dữ liệu lưu riêng với `contentId: map-preview-v1`; chưa có giao diện tải bản lưu của bản đồ. Đi đến đi qua `WorldActions.confirm → SaveSession.applyResult`, nên hệ thống xét sự kiện sau khi cập nhật giờ đến; bản thử chưa khai báo sự kiện truyện.

- `src/game/locations.ts`: địa điểm, tọa độ nhãn và thời lượng tuyến.
- `src/features/map/LocationMap.tsx`: giao diện nhận session/actions để dùng lại khi nối mạch truyện.
- `src/features/map/MapPreview.tsx`: phiên thử riêng; `src/features/map/location-map.css`: bố cục máy tính/điện thoại.
- `tests/map.spec.ts`: chọn/xác nhận, khóa nơi hiện tại, bấm hai lần, bàn phím, kích thước cảm ứng và ảnh kiểm tra ba cỡ màn hình.

## Bản thử EVT-003 — nhìn thấy Phương Anh

Chọn **Thử cảnh Phương Anh**, hoặc mở `/?scene=evt003` trên địa chỉ Vite. **Chạy kịch bản EVT-003** phát nội tâm đã duyệt, dịch khung nhìn sau câu “Mà thôi đi.” rồi kết thúc ở trạng thái Hưng còn ngẩn ngơ. Bản thử chưa nối EVT-004, chưa gắn lịch sự kiện hoặc lưu tiến trình chơi.

**Căn khung đầu** và **Căn khung thấy Phương Anh** cho xem hai đầu camera không có hộp thoại. Chọn Phương Anh hoặc một trong tám nhóm để chỉnh vị trí ngang, vị trí chân, chiều cao ảnh và hiện/ẩn. Ảnh giữ tỷ lệ; lớp xa được vẽ trước theo vị trí chân. Các nhóm tồn tại trong cùng một không gian và cùng chuyển theo camera.

Các chỉnh sửa bố cục giữ trong màn thử khi chuyển giữa hai khung hoặc chạy lại kịch bản. Dùng **Tải bố cục JSON** để giữ thông số trước khi rời màn thử; chưa có chức năng nhập JSON hay ghi ngược vào source. Đây là tọa độ thử, chưa phải bố cục cuối được duyệt.

- `src/content/events/evt-003/evt-003.ink`: bản chạy của kịch bản đã duyệt trong `story/events/EVT-003.md`.
- `src/content/events/evt-003/evt-003.scene.ts`: import các WebP đã tối ưu, thông số hai camera và vị trí chín lớp nhân vật.
- `src/dev/previews/Evt003Preview.tsx`: màn xem/chỉnh bố cục và tải JSON.
- `tests/evt003.spec.ts`: kiểm tra kịch bản, camera, tài nguyên, căn bố cục và chạy lại.

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run test:browser
npm.cmd run test:offline
```

Kiểm tra trình duyệt dùng Microsoft Edge đã cài trên Windows, chạy nền với hồ sơ riêng của Playwright. Ảnh chụp kiểm tra nằm trong `test-results/` và không đưa vào Git. `npm.cmd run preview` xem bản đã build.

## Mã nguồn

```text
src/
├── main.tsx              # Điểm khởi chạy
├── app/                  # Điều hướng, điều phối màn hình và CSS nền
├── assets/               # Tài nguyên đã tối ưu để chạy game
├── runtime/
│   ├── scene/            # Bộ phát cảnh, thoại và camera
│   └── ink/              # Kết nối Ink với bộ phát cảnh
├── game/                 # Luật, thời gian, trạng thái và điều phối hành động
├── features/
│   ├── menu/
│   ├── map/
│   ├── saves/
│   └── offline/
├── minigames/
│   └── alarm-clock/      # Minigame đồng hồ báo thức bằng React
├── content/events/       # Nội dung chạy game, mỗi sự kiện một thư mục
├── dev/
│   ├── DevApp.tsx
│   ├── panels/           # Màn thử hệ thống
│   ├── previews/         # Xem và căn bố cục cảnh
│   └── fixtures/         # Dữ liệu và kịch bản thử
└── types/                # Khai báo kiểu cho tài nguyên
```

Component và class dùng PascalCase (`AlarmClockGame.tsx`, `SaveSession.ts`); module logic dùng camelCase, đặt rõ chức năng (`gameStore.ts`, `saveDocument.ts`). Thư mục, CSS và Ink dùng kebab-case. Nội dung sự kiện giữ mã thống nhất, ví dụ `content/events/evt-003/evt-003.ink` và `evt-003.scene.ts`. Unit test đặt cạnh module được kiểm tra; kiểm thử trình duyệt nằm trong `tests/`.

Mỗi minigame có thư mục riêng trong `src/minigames/`, dù dùng React hay Phaser. Minigame nhận dữ liệu và trả thao tác/kết quả cho hệ thống game chính; việc áp dụng thời gian, phần thưởng và lưu tiến trình do hệ thống game chính điều phối. Chỉ tách phần dùng chung khi nhiều trò thực sự cần dùng; chưa có minigame Phaser hoặc lớp tích hợp Phaser trong bản hiện tại.

Ảnh gốc và thông tin mỹ thuật nằm trong `art/`; bản xuất dùng trong game nằm trong `src/assets/`. Không còn thư mục `game/` ở gốc dự án. Hồ sơ cốt truyện tiếp tục nằm trong `story/`, đặc tả trong `docs/`.

Tool thu nhỏ/nén ảnh trước khi lưu vào `src/assets/images/`: xem [hướng dẫn xuất ảnh](tools/image-export/README.md). Chạy `npm.cmd run image:export -- --help` để xem tùy chọn; cấu hình tại `tools/image-export/config.json`.

- `src/runtime/scene/sceneTypes.ts`: dữ liệu cảnh, lớp ảnh, nội dung thoại/nội tâm và cấu hình.
- `src/runtime/scene/scenePlayback.ts`: logic tiến thoại thuần TypeScript, không phụ thuộc React hay đồng hồ game.
- `src/runtime/scene/ScenePlayer.tsx`: tải ảnh, hiển thị chữ và chuyển cả không gian cảnh; giao diện thoại nằm ngoài lớp chuyển động.
- `src/dev/fixtures/sceneFixture.ts`: dữ liệu thử, dùng nền sân trường WebP hiện có và sprite Huy đã duyệt. Đường dẫn nền mockup cũ không còn tồn tại đã được thay. Văn bản và tọa độ thử không phải kịch bản hoặc thông số chính thức của EVT-003.
- `src/runtime/ink/InkSession.ts`: đọc nội dung Ink thành các bước hiển thị, dừng ở lựa chọn và chạy nhánh được chọn.
- `src/runtime/ink/InkScenePlayer.tsx`: nối từng đoạn Ink với bộ hiển thị; giữ khung nhìn khi chuyển nhánh.
- `tools/ink-plugin.ts`: biên dịch `.ink` trong Vite khi phát triển và build, không đưa compiler vào mã chạy trên trình duyệt.
- `src/game/gameStore.ts`: Zustand store dùng chung, cập nhật thời gian, địa điểm, mã lần đến, quan hệ và cờ qua kết quả hành động.
- `src/game/gameTime.ts`: kiểm tra ngày giờ, cộng phút và hiển thị lịch tiếng Việt độc lập với múi giờ máy.
- `src/game/worldActions.ts`: tính thời lượng di chuyển/ngủ, tạo bản xem trước và xác nhận qua `SaveSession`.
- `src/game/events.ts`: điều kiện sự kiện, lịch/khung giờ, ưu tiên, giới hạn lặp, lịch sử hoàn thành và kiểm tra cấu hình.
- `src/game/gameSnapshot.ts`: kiểm tra và dựng lại dữ liệu thế giới/tiến trình từ bản lưu.
- `src/features/saves/`: định dạng tệp có phiên bản, repository IndexedDB qua idb và bộ điều phối lưu/tải.
- `src/features/offline/`: service worker lưu tài nguyên và trạng thái tải/kiểm tra nội dung offline.
- `src/minigames/alarm-clock/AlarmClockGame.tsx`: giao diện minigame báo thức; luật tính kết quả ngủ nằm trong `src/game/sleep.ts`.
- `src/dev/fixtures/worldFixture.ts`: cấu hình trạng thái thử, không quy định ngày bắt đầu hoặc chỉ số chính thức của truyện.

Mỗi bước là `thought`, `speech`, `camera` hoặc `choices`. Chỉ `speech` hiển thị bảng tên. Chỉ dẫn dựng cảnh cần chuyển thành bước tương ứng, không đưa vào nội dung hộp thoại. Văn bản được tách theo grapheme để giữ dấu tiếng Việt đi cùng chữ.

`characterMs` và `cameraMs` là cấu hình thử có thể chỉnh; ánh xạ thao tác hiện tại là nút bấm hỗ trợ chuột và bàn phím mặc định của trình duyệt. Trong khi chuyển khung nhìn, các thao tác tiến thoại bị bỏ qua. `onComplete` giao việc xử lý kết thúc cho bên gọi; bộ hiển thị không tự chọn sự kiện kế tiếp.

Để chạy lại cảnh hoặc sau này tải bản lưu trước sự kiện, mount `ScenePlayer` với `key` phiên mới. Không lưu chữ đang hiện dở hoặc vị trí giữa hiệu ứng. Nút chạy lại hiện tại chỉ kiểm tra reset bộ hiển thị, chưa phải chức năng tải bản lưu.

## Thử kịch bản Ink

Chạy ứng dụng rồi bấm **Thử kịch bản Ink**. Nguồn thử là `src/dev/fixtures/ink-test.ink`; lời thoại, biến và lựa chọn chỉ dùng kiểm tra tích hợp.

Quy ước tag ban đầu, mỗi dòng xuất ra cần đúng một tag:

```ink
Đây là nội tâm, không hiện tên. # thought
@camera # camera: closer
Đây là câu nói có tên. # speaker: Huy
* [Phương án A]
    Kết quả nhánh A. # thought
    -> END
* [Phương án B]
    Kết quả nhánh B. # thought
    -> END
```

`@camera` là lệnh kỹ thuật được adapter nhận và không đưa vào hộp thoại. Mã `closer` phải có trong bảng khung nhìn truyền cho `InkScenePlayer`; tọa độ vẫn thuộc cấu hình cảnh. Không dùng dòng chỉ chứa tag camera vì Ink có thể gộp tag đó vào dòng văn bản kế tiếp. Lỗi tag, khung nhìn không tồn tại hoặc lỗi chạy Ink được hiển thị rõ thay vì bỏ qua.

Adapter đọc một đoạn đến lựa chọn hoặc kết thúc rồi giao các bước cho SYS-001. Nút lựa chọn chỉ hiện sau khi đọc xong các câu và hiệu ứng trước đó. Ink quản lý biến nội bộ và rẽ nhánh trong cảnh; chưa nối biến Ink với trạng thái thế giới. Khi có hệ thống trạng thái chung, cần thiết kế cầu nối riêng thay vì nhân đôi đồng hồ, quan hệ và cờ sự kiện.

Mount `InkScenePlayer` với `key` phiên mới để chạy lại từ đầu cả biến Ink lẫn bộ hiển thị. `onComplete` chỉ gọi khi người chơi đi hết đoạn cuối, không gọi tại điểm chờ lựa chọn. Bộ kiểm thử trình duyệt chạy máy chủ riêng trên cổng 5187 để có thể giữ máy chủ phát triển trên cổng 5173.

API sử dụng theo [tài liệu inkjs](https://github.com/y-lohse/inkjs): `Story`, `Continue`, `currentTags`, `currentChoices`, `ChooseChoiceIndex`; compiler chỉ dùng ở công cụ build và kiểm thử.

## Thử trạng thái game

Bấm **Thử trạng thái game** để xem màn thử Zustand. Store được tạo một lần cho phiên ứng dụng, giữ nguyên khi chuyển qua màn SYS-001 và Ink. Màn thử sự kiện và màn lưu/tải có store riêng để các tình huống thử không ảnh hưởng lẫn nhau. Chuyển tab hoặc chạy lại thoại không đặt lại trạng thái; nút **Đặt lại trạng thái thử** khôi phục cấu hình ban đầu. Màn trạng thái thuần chỉ chạy trong bộ nhớ; muốn kiểm tra lưu lâu dài, dùng màn **Thử lưu và tải**.

`createGameStore(setup)` yêu cầu ngày giờ, địa điểm, quan hệ và cờ ban đầu cụ thể. Hiện dùng năm/tháng/ngày và số phút trong ngày (`0..1439`), không lưu `Date` hay lấy giờ thực của máy. Ngày 01/01/2000 lúc 23:55, các mã `DEV-*`, thời lượng 5/15 phút và điểm 0/+1 trong màn thử chỉ là fixture kỹ thuật. Ngày bắt đầu truyện, tuyến đường, thang điểm và hệ quả của lựa chọn vẫn cần nội dung được duyệt riêng.

`applyResult({ durationMinutes, destinationId?, relationshipDeltas?, flagChanges? })` áp dụng kết quả đã hoàn tất bằng một cập nhật duy nhất. Dùng `durationMinutes: 0` cho kết quả không tốn thời gian. Bộ xử lý kiểm tra toàn bộ dữ liệu trước khi công bố: lỗi địa điểm, quan hệ, cờ hoặc thời lượng không để lại cập nhật dở dang. Quan hệ là số hữu hạn, chưa áp đặt mức tối thiểu/tối đa; cờ là boolean, và cả hai phải được khai báo trong cấu hình ban đầu.

`visitId` bắt đầu từ 1 để định danh lần đến đầu tiên, chỉ tăng khi đổi địa điểm. Qua nửa đêm, thực hiện hoạt động hoặc xét lại tại cùng địa điểm không tạo lần đến mới. Store thuần xét sự kiện sau kết quả hành động; `SaveSession` bổ sung ranh giới ghi dữ liệu sau hành động, trước khi mở cảnh và sau khi chuỗi sự kiện kết thúc theo [GAME_RULES.md](GAME_RULES.md). `WorldActions` tính thời lượng tuyến đường từ khoảng cách và phương tiện trước khi xác nhận.

Dữ liệu `world` tách khỏi các action, được sao chép và đóng băng để tránh sửa trực tiếp. Store công khai `getState`, `getInitialState`, `subscribe`; UI đọc qua `useStore` với selector, các lớp ngoài React cũng truy cập được cùng store. Các hàm `checkpoint`, `planResult`, `planCompletion`, `validate`, `willOpenEvent` và `restore` phục vụ điều phối lưu/tải; `plan*` chưa thay đổi trạng thái hiện tại. Ink tiếp tục giữ biến nội bộ của cảnh; chưa tự đồng bộ biến Ink thành điểm quan hệ hoặc cờ thế giới.

API Zustand sử dụng theo tài liệu chính thức: [createStore](https://zustand.docs.pmnd.rs/reference/apis/create-store) và [useStore](https://zustand.docs.pmnd.rs/reference/hooks/use-store).

## Thử hệ thống sự kiện

Bấm **Thử hệ thống sự kiện**, sau đó hoàn tất hoạt động 5 phút để đến 22:00. Sự kiện đầu tự mở và chạy qua Ink. Khi người chơi đọc hết cảnh, callback hoàn thành ghi lịch sử và áp dụng kết quả, rồi tự chọn sự kiện tiếp theo theo trạng thái mới. Màn thử dùng `src/dev/fixtures/eventsFixture.ts` và `src/dev/fixtures/event-test.ink`; không cấu hình lại các sự kiện `EVT-*` trong kho truyện.

`createGameStore` nhận danh sách `events` tùy chọn. Mỗi sự kiện có mã, địa điểm, ưu tiên, kiểu lặp (`once`, `daily`, `per-visit`), kết hợp (`chainable`, `exclusive`) và chính sách thời hạn (`missable`, `wait`, `required`). Có thể thêm `window` theo phút trong ngày, `weekdays` (0 = Chủ Nhật), `startsOn`, `endsBefore` và `requires` cho cờ, khoảng quan hệ hoặc các sự kiện tiên quyết. Mã cảnh/nội dung được bên gọi tra theo `activeId`, không hard-code cảnh kế tiếp trong bộ hiển thị.

- Ưu tiên nhỏ chạy trước. Trùng ưu tiên tại cùng địa điểm bị từ chối ngay khi tạo store, thông báo nêu rõ địa điểm và các mã xung đột, kể cả khi điều kiện khác nhau.
- Khung giờ bao gồm đầu và loại trừ cuối. Không khai báo `window` nếu mở cả ngày; hai đầu bằng nhau bị từ chối để tránh mơ hồ. Với khung qua nửa đêm, ngày và thứ dùng ngày bắt đầu khung; giới hạn `daily` dùng ngày hiện tại trên lịch.
- Sự kiện đứng riêng đã chạy khóa toàn bộ sự kiện còn lại trong cùng lần đến, kể cả sau nửa đêm. Nếu trước đó đã có cảnh khác, bỏ qua sự kiện đứng riêng và tiếp tục xét các cảnh nối tiếp phía sau. Sang lần đến mới mới có thể xét sự kiện đứng riêng lại, nếu khi đó còn hợp lệ.
- `missable` có thể dùng `endsBefore` để hết hạn. `wait` và `required` tiếp tục chờ khung phù hợp; không cho cấu hình ngày hết hạn vĩnh viễn. `required` chỉ chặn nội dung khai báo nó trong `requires.completedEvents`, không khóa các hoạt động hay sự kiện không phụ thuộc.

Zustand giữ `eventProgress` cùng `world`: mã cảnh đang chạy, lịch sử hoàn thành và khóa của lần đến. `applyResult` chỉ được gọi sau khi hành động kết thúc và bị chặn trong lúc có cảnh. `completeEvent(id, outcome?)` chỉ chấp nhận đúng cảnh đang chạy; kết quả quan hệ/cờ, lịch sử và cảnh tiếp theo được công bố trong cùng cập nhật. Cảnh thoại không tăng thời gian hoặc đổi địa điểm. `checkEvents()` xét lại mà không tạo lần đến mới. `reset()` khôi phục cả trạng thái thế giới và tiến trình sự kiện.

Đã kiểm thử các biên khung giờ, thứ/ngày qua nửa đêm, ngày nhuận, ba kiểu lặp, ưu tiên, nối tiếp/đứng riêng, điều kiện mới sau hoàn thành và dữ liệu lỗi không cập nhật dở dang. Màn thử đã nối Ink → hoàn thành sự kiện → xét cảnh tiếp theo. Lưu/tải được kiểm tra ở màn riêng bên dưới. Chưa có điều phối hành động đang chạy hoặc bộ phân tích bảo đảm mọi sự kiện bắt buộc đều có thể đạt tới; các phụ thuộc vòng và điều kiện mâu thuẫn phức tạp vẫn cần rà soát nội dung riêng.

## Thử lưu và tải

Bấm **Thử lưu và tải** để mở màn thử có IndexedDB. Dữ liệu dùng lại cấu hình DEV của hệ thống sự kiện nhưng chạy trong một phiên riêng, `contentId: dev-events-v1`.

- Có 10 ô thủ công, chỉ ghi khi đang tự do tại địa điểm. Nút **Lưu** ghi đè ô được chọn. Nút **Tải** khôi phục thời gian, địa điểm, mã lần đến, quan hệ, cờ, lịch sử và khóa sự kiện.
- Có 3 ô tự động, luân phiên trong transaction cùng con trỏ. Sau hoạt động, bản trước sự kiện phải ghi thành công mới công bố cảnh. Khi chuỗi kết thúc, ghi tiếp kết quả trước khi trả quyền tự do. Lỗi ghi bắt buộc giữ nguyên trạng thái đang chạy để có thể thử lại.
- Không lưu con trỏ Ink, chữ đang hiện hoặc camera giữa hiệu ứng. Checkpoint luôn có `activeId: null`; tải bản trước sự kiện sẽ xét lại và mount cảnh từ đầu. Không đánh dấu hoàn thành cảnh đang đọc dở. Bản trước chuỗi sẽ chạy lại từ đầu chuỗi chưa được lưu.
- Các nút thử minigame kiểm tra quy tắc lưu, chưa tạo trò chơi: bắt đầu bảo vệ một trong ba ô tự động; ghi luân phiên bỏ qua ô này. Hoàn tất mới áp dụng thời lượng/kết quả và bỏ bảo vệ; thoát khôi phục checkpoint. Nếu đóng trang trong lượt thử, lần mở kho lưu tiếp theo khôi phục bản được bảo vệ rồi bỏ bảo vệ.
- **Xuất tệp** tải JSON của một ô đã có dữ liệu. **Chọn tệp lưu JSON** kiểm tra tệp và nhập vào ô thủ công đã chọn; bấm **Tải** để dùng bản vừa nhập. Tệp lỗi, khác nội dung, phiên bản chưa hỗ trợ hoặc quá 2 MB bị từ chối trước khi ghi đè ô.

Bản lưu vẫn còn khi tải lại trang. Sau khi mở lại, bấm **Thử lưu và tải**, rồi chọn ô để tải; chưa tự tải ô mới nhất. Ngoại lệ là khôi phục bản trước minigame đang được bảo vệ. **Bắt đầu lại dữ liệu thử** tạo phiên chơi mới và giữ các ô đã lưu. IndexedDB gắn với trình duyệt và origin đang mở; bản xuất JSON là cách mang bản lưu ra ngoài bộ nhớ đó. Bộ nhớ đệm offline phục vụ mã/tài nguyên, không thay thế IndexedDB.

`SaveSession` là đường gọi cho luồng có lưu tiến trình: `applyResult`, `completeEvent`, `saveManual`, `load`, `exportSlot`, `importManual`, `beginMinigame`, `finishMinigame`, `abortMinigame`. Các thao tác được khóa khi đang có lệnh bất đồng bộ; không gọi trực tiếp action của store để bỏ qua bước ghi dữ liệu. UI khóa thao tác trong lúc xử lý và báo lỗi/thử lại. Tải lại cùng cảnh tăng phiên hiển thị để xóa trạng thái thoại cũ.

Database `highschoolagain-saves` dùng schema IndexedDB 1, gồm `slots` và `meta`. Tệp/bản ghi có `format: highschoolagain-save`, `version: 1`, `contentId`, `savedAt` và `snapshot`. Bộ đọc dựng lại các trường đã hỗ trợ, kiểm tra ngày giờ, các mã dữ liệu, lịch sử hoàn thành và khóa lần đến. Phiên bản lạ bị từ chối rõ ràng; chưa có migration vì đây là phiên bản lưu đầu tiên. Khi thay đổi cấu trúc hoặc bộ nội dung cần bổ sung migration/compatibility trước khi dùng lại ID nội dung cũ.

Kiểm chứng gồm IndexedDB giả lập cho transaction/rotation, lỗi ghi và kiểm tra dữ liệu; Edge thật kiểm tra tải lại trang, xuất/nhập tệp, chạy lại cảnh trước sự kiện và phục hồi lượt thử minigame. Repository theo [tài liệu idb](https://github.com/jakearchibald/idb), chờ `tx.done` trước khi báo ghi thành công.

## Di chuyển và ngủ/báo thức

Trong màn `/dev` → **Thử lưu và tải**, chọn tuyến đường/phương tiện. Tại phòng thử `DEV-LOC-A` từ 21:00 đến trước 06:00, bấm **Đi ngủ**, đặt báo thức rồi **Xác nhận ngủ**. Xem trước hay thay lựa chọn chưa làm thay đổi trạng thái hoặc tạo bản lưu.

Di chuyển dùng `ceil((distanceKm / speedKmh * 60) / 5) * 5`. Chỉ chấp nhận khoảng cách/tốc độ hữu hạn lớn hơn 0 và tuyến khả dụng từ địa điểm hiện tại; phương tiện phải thuộc danh sách của tuyến. Các tuyến là có hướng, cần khai báo chiều về nếu có. `src/dev/fixtures/travelFixture.ts` dùng hai chiều A/B dài 3 km, xe đạp 12 km/h (15 phút), đi bộ 4 km/h (45 phút); đây là dữ liệu thử, không chốt bản đồ hoặc tốc độ chính thức của truyện.

Báo thức tính lần kế tiếp đồng hồ chạm giờ đã chọn. Ví dụ 23:00 → 06:00 là 420 phút qua ngày mới; 02:00 → 08:00 là 360 phút cùng ngày; 06:00 → 06:00 là 1440 phút. Ngủ không đổi địa điểm hoặc tạo lần đến mới; không có cơ chế ép ngủ theo giờ.

`WorldActions(session, catalog, sleepLocationIds)` cung cấp `routesFrom`, `vehiclesFor`, `previewTravel`, `previewSleep` và `confirm`. Danh sách phòng ngủ mặc định rỗng; phải truyền mã địa điểm hợp lệ để bật ngủ. Bản xem trước được gắn với trạng thái nguồn và đóng băng. Nếu đã tải bản lưu, đổi trạng thái hoặc xác nhận cùng bản xem trước lần hai, hệ thống từ chối và yêu cầu xem lại. Lỗi ghi tự động lưu giữ nguyên trạng thái và cho phép thử lại xác nhận cũ khi trạng thái nguồn vẫn còn đúng.

Xác nhận di chuyển dùng `SaveSession.applyResult`, ghi giờ kết thúc rồi mới công bố trạng thái và mở sự kiện. Xác nhận ngủ bảo vệ checkpoint trước khi ngủ rồi mở mini game báo thức. Chỉ xét tại thời điểm kết thúc; ngủ qua một khung sự kiện không chạy cảnh giữa giấc ngủ. Trong hội thoại, minigame hoặc lúc lưu/tải, UI khóa xác nhận.

Mini game thức dậy có vạch chạy qua lại với tốc độ cố định. Bấm **Chốt vạch** bằng chuột, cảm ứng, Space hoặc Enter; xanh dậy đúng giờ, vàng trễ 15 phút, cam 30, đỏ 60. Mỗi lượt chốt một lần rồi bấm **Thức dậy** để lưu và áp dụng tổng thời gian ngủ + trễ. Ngủ ≤4 giờ có vùng xanh rộng 8%, ≥8 giờ là 24%, nội suy tuyến tính ở giữa. Các thông số này đang dùng để thử cân bằng; chi tiết tại [SYS-002](docs/specs/systems/SYS-002-sleep-and-wake.md).

`sleepAttempt`, `stopSleep`, `finishSleep`, `abortSleep` nối với cơ chế checkpoint minigame. Lỗi lưu giữ nguyên kết quả để thử ghi lại; thoát hoặc tải lại trang khôi phục trước khi ngủ. Sự kiện dùng giờ thức thực tế, không xét riêng ở giờ báo thức. Đổi màn thử rồi quay lại vẫn giữ lượt. Phần truyện hiện chưa có màn khám phá phòng nên tính năng này chỉ truy cập từ DEV.

Kiểm thử bao gồm làm tròn, ba trường hợp báo thức trên, xem trước không có tác dụng phụ, bản xem trước lỗi thời, lỗi lưu, giữ mã lần đến khi ngủ, sự kiện ở giờ đến/thức dậy và khôi phục giờ thức dậy từ IndexedDB sau tải lại trang.

## Chơi offline bằng PWA

Service worker chỉ bật trên bản build, không bật trong `npm.cmd run dev` để tránh cache mã đang phát triển. Dùng:

```powershell
npm.cmd run build
npm.cmd run preview
```

Mở địa chỉ preview trong terminal khi đang có mạng, vào **Cài đặt** và chờ **Sẵn sàng chơi offline**. Sau đó có thể ngắt mạng, đóng các cửa sổ game rồi mở lại cùng địa chỉ bằng cùng trình duyệt/profile. Địa chỉ cần là HTTPS hoặc localhost; không mở `dist/index.html` bằng `file://`. Máy chủ preview dùng để phục vụ lần tải đầu, không cần truy cập được khi game đã đủ cache. Không cần cài ứng dụng lên màn hình chính để chơi offline.

`vite-plugin-pwa` dùng `injectManifest` để đưa danh sách tệp build vào `src/features/offline/sw.ts`. Bộ cache gồm HTML, JS (có Ink đã biên dịch), CSS, manifest, biểu tượng và ảnh đang dùng; cấu hình cũng hỗ trợ các định dạng âm thanh/font/wasm khi được thêm vào bản build. Hiện font dùng font hệ thống, chưa có âm thanh hoặc minigame cần tải riêng. Giới hạn từng tệp là 10 MiB; nếu bổ sung tài nguyên lớn hoặc định dạng khác, phải cập nhật cấu hình và kiểm chứng lại, không bỏ qua lỗi precache.

Thanh trạng thái kiểm tra từng mục trong danh sách cache lúc mở game và khi kết nối thay đổi. Chỉ báo sẵn sàng khi service worker đang điều khiển trang và mọi mục vẫn tồn tại. Nếu thiếu, kết nối mạng rồi bấm **Tải/kiểm tra nội dung offline** để tải bù và kiểm tra lại; ngắt mạng khi nội dung chưa đủ sẽ không báo sẵn sàng. Mất cache cần tải lại tài nguyên; không xóa các ô lưu IndexedDB để sửa cache.

Bản cập nhật được tải ở nền và chờ, không tự reload hoặc kích hoạt cưỡng bức trong lúc chơi. Khi có thông báo bản mới, lưu tiến trình rồi đóng các cửa sổ game và mở lại để nhận phiên bản mới. Service worker mới dọn cache cũ khi kích hoạt; không chỉnh dữ liệu lưu. Đây là chính sách ban đầu cho bộ nội dung hiện có, chưa có cơ chế tải nhiều chương độc lập.

`npm.cmd run test:offline` build rồi kiểm tra bản production trên cổng 5188. Edge dùng profile thử riêng: tải đủ nội dung, đóng hẳn tiến trình, mở lại cùng profile khi mạng đã ngắt, kiểm tra menu/cài đặt rồi bắt đầu EVT-003 với toàn bộ ảnh đã cache. Kiểm tra thứ hai xóa ảnh nền menu trong cache, xác nhận trạng thái chưa sẵn sàng rồi tải bù khi có mạng. `npm.cmd run test:browser` có 16 ca cho menu, EVT-003 và các màn phát triển. Kiểm tra lưu IndexedDB vẫn nằm ở `tests/saves.spec.ts`; menu game chưa nối lưu tiến trình truyện.

Tham khảo cấu hình chính thức: [Vite PWA injectManifest](https://vite-pwa-org.netlify.app/guide/inject-manifest), [giới hạn precache](https://vite-pwa-org.netlify.app/guide/faq).

## Phạm vi hiện tại

SYS-001, Ink + inkjs, Zustand, hệ thống xét sự kiện, lưu/tải và di chuyển/ngủ đã được người dùng duyệt. Đã bổ sung PWA/offline cho toàn bộ nội dung của bản thử hiện có, gồm kiểm tra đủ cache và tải bù. Đã có mini game thức dậy SYS-002 trong màn DEV, dùng React/CSS; chưa nối màn phòng vào tuyến truyện. Bản thử bản đồ dùng ảnh và thời lượng tuyến đã duyệt, mở từ menu; chưa nối mạch truyện hoặc Phaser. Bộ công nghệ đã chọn vẫn được ghi tại [TECH_STACK.md](TECH_STACK.md).

Tài liệu thiết lập công cụ: [Vite Getting Started](https://vite.dev/guide/).
