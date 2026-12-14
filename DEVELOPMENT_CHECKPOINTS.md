# THE LAST FARE — Development Checkpoints

Các mốc kiểm tra tiến độ để xây dựng Prototype 0.1. Mỗi checkpoint là một cổng chất lượng: chỉ chuyển sang mốc tiếp theo khi tiêu chí hoàn thành đã đạt.

## CP1 — Driving Foundation

**Ước lượng:** 3–5 ngày

### Đầu việc

- Tạo POV 2D cách điệu và minimap nhìn từ trên xuống cho một đoạn đường làng nhỏ.
- Tạo taxi 2D có thể tăng tốc, phanh, rẽ và va chạm với biên đường.
- Đồng bộ POV và dashboard với trạng thái xe; minimap thể hiện vị trí taxi.
- Bố trí điểm xuất phát và điểm đến để kiểm tra tuyến đường.

### Đạt khi

- Người chơi lái được từ điểm A đến B, dừng xe và điều khiển ổn định.
- Đường và va chạm không khiến xe mắc kẹt ngoài ý muốn; giao diện chạy được trong trình duyệt mục tiêu.
- Cảm giác lái đủ tốt để tiếp tục xây gameplay trên đó.

## CP2 — Taxi Simulator

**Ước lượng:** 3–4 ngày

### Đầu việc

- Tạo quy trình nhận cuốc: xem điểm đón/đến, chấp nhận hoặc bỏ qua.
- Đưa NPC lên xe và hoàn tất một chuyến đi.
- Tính tiền thưởng sau chuyến.
- Làm GPS đơn giản và chu kỳ ngày–đêm.

### Đạt khi

- Người chơi hoàn thành trọn vẹn một cuốc taxi ban ngày và nhận tiền.
- Người chơi hiểu điểm đón, điểm đến và tuyến đường cần đi.
- Thời gian có thể chuyển từ ban ngày sang ban đêm.

## CP3 — Entity Recognition

**Ước lượng:** 5–7 ngày

### Đầu việc

- Tạo hai tình huống khách: The Lost và The Mimic.
- Thêm dấu hiệu quan sát được, không hiển thị trực tiếp danh tính thật.
- Cho người chơi thu thập bằng chứng qua gương, camera và câu hỏi.
- Hiển thị bằng chứng trong giao diện/sổ tay và cho người chơi tự kết luận.

### Đạt khi

- Người chơi có ít nhất ba cách thu thập bằng chứng.
- Hai tình huống có dấu hiệu phân biệt được nhưng không biến thành câu đố đoán theo một dấu hiệu duy nhất.
- Người chơi có thể đưa ra lựa chọn mà game không tiết lộ sẵn đáp án.

## CP4 — Survival and Consequences

**Ước lượng:** 4–5 ngày

### Đầu việc

- Kết nối lựa chọn với phản ứng của hành khách.
- Thêm ít nhất một hậu quả rõ ràng cho lựa chọn sai.
- Thể hiện tác động lên xe, tài nguyên hoặc khả năng sống sót.
- Thêm trạng thái sợ hãi ở mức prototype nếu các hệ thống cốt lõi đã ổn định.

### Đạt khi

- Một quyết định làm thay đổi rõ ràng diễn biến hoặc trạng thái chơi.
- Người chơi có thể hiểu hậu quả đến từ lựa chọn/bằng chứng nào.
- Một lần nhận diện sai không bị phạt nặng nếu game chưa cung cấp đủ thông tin.

## CP5 — Horror Polish

**Ước lượng:** 3–5 ngày

### Đầu việc

- Tạo tương phản ánh sáng giữa ngày và đêm.
- Thêm sương mù và âm thanh môi trường phù hợp.
- Hoàn thiện phản ứng/hoạt ảnh cơ bản của hành khách.
- Thêm hiệu ứng camera và tối ưu hiệu năng.

### Đạt khi

- Cùng một tuyến đường tạo cảm giác khác nhau giữa ngày và đêm.
- Âm thanh, ánh sáng và hiệu ứng hỗ trợ việc quan sát thay vì che giấu bằng chứng vô lý.
- Game chạy ổn định trên cấu hình mục tiêu.

## CP6 — Playtest và xác nhận Prototype

**Ước lượng:** 2–3 ngày

### Đầu việc

- Cho người mới chơi thử mà không hướng dẫn miệng.
- Ghi nhận tỷ lệ nhận diện, công cụ được dùng, thời gian ra quyết định và lỗi điều khiển.
- Hỏi người chơi vì sao họ chọn đón, từ chối hoặc điều tra.
- Sửa các điểm gây hiểu nhầm, thiếu bằng chứng hoặc hậu quả không rõ.

### Đạt khi

- Người chơi hoàn thành được một cuốc ban ngày.
- Người chơi gặp hai tình huống ban đêm và có thể điều tra trước khi quyết định.
- Người chơi hiểu rằng không phải thực thể nào cũng nguy hiểm.
- Người chơi phân vân dựa trên bằng chứng, không chỉ đoán theo ngoại hình.
- Có ít nhất một hậu quả nhìn thấy được từ nhận diện/lựa chọn sai.

## Thứ tự và tổng thời gian

```text
CP1 Driving Foundation
  → CP2 Taxi Simulator
  → CP3 Entity Recognition
  → CP4 Survival and Consequences
  → CP5 Horror Polish
  → CP6 Playtest
```

Ước lượng tổng thể theo GDD: khoảng **20–29 ngày làm việc**, tùy kỹ năng, tài nguyên có sẵn và mức độ hoàn thiện. Các checkpoint tập trung vào việc chứng minh gameplay cốt lõi trước; multiplayer, thế giới mở lớn và nhiều nhóm thực thể chưa thuộc phạm vi prototype.
