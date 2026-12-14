# THE LAST FARE — Architecture

## 1. Nền tảng và trạng thái

Prototype dùng JavaScript thuần chạy trong trình duyệt. Màn chơi 2D Canvas dùng POV toàn màn hình, minimap dọc 9:16 nổi ở góc trên bên phải và dashboard HUD ở dưới. Vô lăng hiện là hình minh họa; biểu tượng taxi có mũi chỉ hướng. Không dùng Unity/C# hay thư viện ngoài ở giai đoạn đầu. CP1 hiện có blockout đường thẳng, xe taxi, input bàn phím, va chạm biên, DriverView và dashboard. Tốc độ lấy từ mô phỏng taxi; nhiên liệu/tình trạng hiện là giá trị khởi tạo. `run.bat` chạy local server bằng Python 3 để hỗ trợ ES modules.

## 2. Cấu trúc hiện có

```text
Assets/                 placeholder tài nguyên
Engine/
  Core/                 EventSystem.js, GameLoop.js, SceneManager.js
  ECS/                  Component.js, Entity.js, System.js
  Input/                KeyBoardInput.js
  Physics/              placeholder
  Rendering/            Camera.js, DriverRenderer.js (placeholder)
Game/
  Vehicle/              Taxi.js, VehicleState.js
  World/                RoadData.js, TaxiConfig.js, RoadCollision.js
  main.js               khởi tạo màn chơi CP1
Tests/                  placeholder
UI/
  DriverView.js         vẽ POV tài xế cách điệu từ trạng thái xe
  Dashboard.js          trình bày tốc độ, nhiên liệu, tình trạng
  styles/driver-view.css
```

Không cần xây engine tổng quát hoặc triển khai đầy đủ ECS trước khi có màn chơi đầu tiên. Dùng cấu trúc sẵn có khi nó giúp chia nhỏ tính năng thật; tránh tạo abstraction chỉ để lấp thư mục.

## 3. Ranh giới module mục tiêu

- **Core:** vòng cập nhật và chuyển trạng thái màn chơi; không chứa luật taxi hay điều tra.
- **Input:** chuyển phím thành lệnh lái/tương tác.
- **Vehicle/Physics:** vị trí, vận tốc, rẽ, va chạm, nhiên liệu và tình trạng xe.
- **Mission:** cuốc taxi, điểm đón/đến và tiền thưởng.
- **EntityAI:** dữ liệu hành khách, hành vi và phản ứng theo ngữ cảnh.
- **Detection:** quan sát và bằng chứng; không để UI đọc danh tính thật.
- **UI/Rendering:** vẽ trạng thái và gửi lựa chọn của người chơi tới gameplay.

## 4. Luồng dữ liệu

1. Input tạo lệnh lái hoặc tương tác.
2. Vehicle cập nhật chuyển động; VehicleState đồng bộ trạng thái hiển thị.
3. GameLoop gọi render; DriverView và Dashboard nhận cùng VehicleState, minimap vẽ vị trí xe.
4. Mission kiểm tra điểm đón/đến; Encounter trả về quan sát phù hợp với hành động và ngữ cảnh.
5. Detection ghi mô tả quan sát, nguồn và độ tin cậy.
6. UI chỉ hiển thị bằng chứng đã thu thập và chuyển lựa chọn tới gameplay.
7. Encounter/Survival áp dụng kết quả; Debrief tóm tắt tài nguyên và manh mối.

Danh tính thật chỉ thuộc dữ liệu nội bộ của encounter. Không đưa trường định danh đó vào model UI hoặc nội dung bằng chứng.

## 5. Mô hình dữ liệu khái niệm

- `Ride/Mission`: id, pickup, destination, status, reward.
- `Encounter`: id, identity nội bộ, context, state, available actions.
- `Evidence`: id, observation, source/category, reliability, verified state, encounter id.
- `VehicleState`: fuel, condition, active damage/equipment.
- `SessionState`: phase, money, current mission/encounter, collected clues.

Dùng ID ổn định và thao tác chuyển trạng thái có thể lặp an toàn để tránh trả thưởng hoặc áp dụng hậu quả nhiều lần.

## 6. Chạy và kiểm tra

Repository chưa có build/test/lint command. Cách chạy và kiểm tra thủ công CP1 được ghi trong README: lái từ A đến B, phanh/dừng, rẽ, va chạm mép đường và tải lại trang. Chỉ thêm test runner/build tool khi nhu cầu đã rõ.

## 7. Quyết định còn mở

- Trình duyệt desktop tối thiểu cần hỗ trợ.
- Cách đóng gói/phát hành và lưu tiến trình.
- Quy ước input cuối cùng; hiện đề xuất bàn phím.
