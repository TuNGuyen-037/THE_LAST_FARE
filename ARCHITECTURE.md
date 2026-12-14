# THE LAST FARE — Architecture

## 1. Nền tảng và trạng thái

Prototype dùng JavaScript thuần chạy trong trình duyệt, với màn chơi 2D nhìn từ trên xuống. Không dùng Unity/C# hay thư viện ngoài ở giai đoạn đầu. Ưu tiên Canvas 2D; có thể dùng DOM/CSS cho UI. Repository đã có `index.html` với canvas trống và `run.bat` để mở trang; gameplay chưa được triển khai, các file JavaScript hiện có là scaffold.

## 2. Cấu trúc hiện có

```text
Assets/                 placeholder tài nguyên
Engine/
  Core/                 EventSystem.js, GameLoop.js, SceneManager.js
  ECS/                  Component.js, Entity.js, System.js
  Input/                placeholder
  Physics/              placeholder
  Rendering/            placeholder
Game/                   các thư mục gameplay placeholder
Tests/                  placeholder
UI/                     placeholder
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
2. Vehicle cập nhật chuyển động; Mission kiểm tra điểm đón/đến.
3. Encounter trả về quan sát phù hợp với hành động và ngữ cảnh.
4. Detection ghi mô tả quan sát, nguồn và độ tin cậy.
5. UI chỉ hiển thị bằng chứng đã thu thập và chuyển lựa chọn tới gameplay.
6. Encounter/Survival áp dụng kết quả; Debrief tóm tắt tài nguyên và manh mối.

Danh tính thật chỉ thuộc dữ liệu nội bộ của encounter. Không đưa trường định danh đó vào model UI hoặc nội dung bằng chứng.

## 5. Mô hình dữ liệu khái niệm

- `Ride/Mission`: id, pickup, destination, status, reward.
- `Encounter`: id, identity nội bộ, context, state, available actions.
- `Evidence`: id, observation, source/category, reliability, verified state, encounter id.
- `VehicleState`: fuel, condition, active damage/equipment.
- `SessionState`: phase, money, current mission/encounter, collected clues.

Dùng ID ổn định và thao tác chuyển trạng thái có thể lặp an toàn để tránh trả thưởng hoặc áp dụng hậu quả nhiều lần.

## 6. Chạy và kiểm tra

Repository chưa có build/test/lint command hoặc gameplay chạy được. Cách mở canvas scaffold được ghi trong README. Ưu tiên kiểm tra thủ công CP1 trên trình duyệt: lái từ A đến B, phanh/dừng, rẽ, va chạm mép đường và làm mới trang. Chỉ thêm test runner/build tool khi nhu cầu đã rõ.

## 7. Quyết định còn mở

- Trình duyệt desktop tối thiểu cần hỗ trợ.
- Mở trực tiếp trang hay dùng local server, tùy việc có sử dụng ES modules hay không.
- Cách đóng gói/phát hành và lưu tiến trình.
- Quy ước input cuối cùng; hiện đề xuất bàn phím.
