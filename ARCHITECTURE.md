# THE LAST FARE — Architecture

## 1. Trạng thái và nguyên tắc

Tài liệu mô tả cấu trúc mục tiêu cho prototype và phản ánh bộ khung hiện có. GDD đề xuất Unity 3D/C#, nhưng repository hiện có các thư mục `Engine/` và `Game/`, cùng một số tệp `.js`; chưa thấy cấu hình Unity, project manifest hay build/test pipeline ở root. Vì vậy, không giả định Unity đã được chọn hoặc các module dưới đây đã hoạt động. Chốt engine/toolchain trước khi triển khai sâu.

Nguyên tắc: module nhỏ, dữ liệu tách khỏi hành vi, luồng bằng chứng minh bạch, dễ kiểm thử; tránh hệ thống phức tạp trước khi gameplay cốt lõi được chứng minh.

## 2. Cấu trúc repository hiện thấy

```text
Assets/                 Tài nguyên (hiện chủ yếu là placeholder)
Engine/
  Core/                 EventSystem.js, GameLoop.js, SceneManager.js
  ECS/                  Component.js, Entity.js, System.js
  Input/                placeholder
  Physics/              placeholder
  Rendering/            placeholder
Game/
  Detection/            placeholder
  EntityAI/             placeholder
  Mission/              placeholder
  Player/               placeholder
  Survival/             placeholder
  Vehicle/              placeholder
Tests/                  placeholder
UI/                     placeholder
DEVELOPMENT_CHECKPOINTS.md
THE_LAST_FARE_GDD.md
```

Danh sách này là ảnh chụp cấu trúc hiện tại; cập nhật khi mã nguồn thay đổi. Các placeholder không nên được coi là hệ thống đã triển khai.

## 3. Phân lớp mục tiêu

- **Core/runtime:** vòng lặp ứng dụng, cảnh, sự kiện và lifecycle. Core điều phối chứ không sở hữu quy tắc gameplay.
- **Input:** chuyển input thiết bị thành lệnh trò chơi; gameplay không đọc trực tiếp phím vật lý.
- **Vehicle/Physics:** điều khiển xe, va chạm, nhiên liệu và tình trạng xe.
- **Mission:** vòng đời cuốc taxi, điểm đón/đến, thưởng và chu kỳ ca.
- **EntityAI:** dữ liệu hành khách, trạng thái và phản ứng theo ngữ cảnh.
- **Detection:** quan sát, bằng chứng, độ tin cậy và sổ tay; không tiết lộ danh tính thật trước quyết định.
- **Survival:** hậu quả, tài nguyên, fear/damage nếu được đưa vào prototype.
- **UI:** trình bày trạng thái và thu nhận quyết định; không tự tạo sự thật gameplay.
- **Assets/Audio/Scenes:** tài nguyên và cảnh khi pipeline tương ứng được chọn.

## 4. Luồng dữ liệu chính

1. Input phát lệnh lái/tương tác.
2. Vehicle cập nhật vận tốc, vị trí và tình trạng; Mission theo dõi điểm đến/điều kiện hoàn tất.
3. Encounter cung cấp hành động quan sát dựa trên trạng thái và ngữ cảnh.
4. Detection tạo bản ghi bằng chứng từ kết quả quan sát; UI hiển thị bản ghi đó.
5. Người chơi chọn hành động; EntityAI/Encounter và Survival áp dụng kết quả tương ứng.
6. Debrief tổng hợp thay đổi tài nguyên và manh mối.

Danh tính thật chỉ thuộc dữ liệu/runtime phía encounter. Module UI/Detection nhận các quan sát được phép, không đọc trực tiếp nhãn danh tính để quyết định hiển thị.

## 5. Mô hình dữ liệu khái niệm

- `Ride/Mission`: id, pickup, destination, status, reward.
- `Encounter`: id, entity identity nội bộ, context, current state, available actions.
- `Evidence`: id, observation, source/category, reliability, verified state, encounter id.
- `VehicleState`: fuel, condition, active damage/equipment.
- `SessionState`: phase, money, current mission/encounter, collected clues.

ID ổn định và trạng thái được cập nhật một cách xác định để kết quả không bị áp dụng lặp khi chuyển state/event. Kiểu dữ liệu cụ thể tùy engine cuối cùng.

## 6. Ranh giới và phụ thuộc

`UI → application/use-case interfaces → gameplay modules → core/engine adapters` là hướng phụ thuộc mong muốn. Core không phụ thuộc trực tiếp vào UI; Detection không được phụ thuộc vào cách UI render; logic kết quả không nên bị chôn trong component giao diện. Dùng event khi cần thông báo thay đổi, nhưng tránh event toàn cục cho mọi lời gọi đơn giản.

## 7. Kiểm thử và kỹ thuật

- Unit test cho chuyển trạng thái cuốc, ghi bằng chứng, cập nhật tài nguyên và điều kiện kết quả.
- Integration/manual test cho lái xe, va chạm, tương tác trong scene và toàn bộ vòng lặp.
- Kiểm tra riêng rằng UI không lộ danh tính thật trước khi người chơi quyết định.
- Không thêm dependency hoặc framework lớn chỉ để tạo abstraction chưa cần thiết.
- Build/test commands chưa được xác định trong repository; bổ sung sau khi toolchain được chọn.

## 8. Quyết định cần chốt

Engine/ngôn ngữ chính thức (GDD gợi ý Unity/C#, cấu trúc hiện tại có JavaScript), cách tổ chức scene/assets, cơ chế lưu, test runner và target build. Khi đã quyết định, cập nhật tài liệu này và bổ sung lệnh build/test có thể chạy được.
