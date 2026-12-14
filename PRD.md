# THE LAST FARE — Product Requirements Document

## 1. Mục đích

Tài liệu này xác định mục tiêu sản phẩm, phạm vi và tiêu chí chấp nhận của prototype THE LAST FARE. Thiết kế chi tiết về thế giới, nhân vật và tình huống nằm trong [THE_LAST_FARE_GDD.md](THE_LAST_FARE_GDD.md); tiến độ theo checkpoint nằm trong [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md).

## 2. Tóm tắt sản phẩm

THE LAST FARE là game single-player trên PC, kết hợp mô phỏng lái taxi, kinh dị tâm lý và sinh tồn. Người chơi kiếm sống bằng các cuốc taxi ban ngày, chuẩn bị xe trước ca đêm, rồi quan sát và điều tra những hành khách đáng ngờ để quyết định đón, từ chối, điều tra thêm hay rời đi.

**Nền tảng prototype đã chọn:** JavaScript thuần chạy trong trình duyệt, hình ảnh 2D Canvas với POV tài xế cách điệu và minimap nhìn từ trên xuống, điều khiển bàn phím. Đây là phạm vi prototype; GDD cũ có các đề xuất Unity/3D cần được xem là thay thế bởi quyết định này.

## 3. Người chơi mục tiêu và trải nghiệm mong muốn

- Người chơi thích game kinh dị có bầu không khí, lái xe và quyết định dựa trên bằng chứng.
- Người chơi phải cảm thấy phân vân nhưng có cơ sở để suy luận; không bị buộc đoán ngẫu nhiên.
- Quyết định có thể gây hậu quả, nhưng game không nên trừng phạt nặng khi chưa cung cấp đủ thông tin.

## 4. Mục tiêu prototype 0.1

Tạo bản chơi thử khoảng 10–15 phút để chứng minh vòng lặp cốt lõi: lái xe → quan sát/điều tra → quyết định → nhận hậu quả. Prototype tập trung vào một tuyến đường nhỏ, một taxi, một cuốc ban ngày và hai cuộc gặp ban đêm (The Lost và The Mimic).

## 5. Yêu cầu chức năng

| ID | Yêu cầu | Ưu tiên |
|---|---|---|
| FR-01 | Người chơi điều khiển taxi, tăng tốc, phanh, rẽ và dừng ổn định. | Must |
| FR-02 | Người chơi nhận, xem thông tin, chấp nhận/bỏ qua và hoàn tất một cuốc ban ngày; chuyến hoàn thành cấp tiền. | Must |
| FR-03 | Một tuyến đường nhỏ hỗ trợ điểm đón, điểm đến và chỉ dẫn/GPS đơn giản. | Must |
| FR-04 | Thời gian chuyển đổi ngày/đêm và tạo được khác biệt rõ về nhịp chơi, ánh sáng hoặc âm thanh. | Must |
| FR-05 | Hai tình huống ban đêm có danh tính và hành vi khác nhau; danh tính thật không hiện trực tiếp cho người chơi. | Must |
| FR-06 | Người chơi thu thập bằng chứng qua ít nhất ba cách, trong đó có gương, camera và hỏi chuyện theo phạm vi GDD. | Must |
| FR-07 | Bằng chứng ghi nhận điều quan sát được, không tự động kết luận danh tính; thông tin có thể có độ tin cậy khác nhau. | Must |
| FR-08 | Người chơi có thể chấp nhận, từ chối, điều tra thêm hoặc rời khỏi tình huống; lựa chọn tác động đến kết quả. | Must |
| FR-09 | Ít nhất một lựa chọn tạo hậu quả nhìn thấy được đối với chuyến đi, xe, tài nguyên hoặc tiến trình. | Must |
| FR-10 | Giao diện trong xe cung cấp thông tin lái xe/cuốc xe cần thiết mà không che khuất quan sát. | Should |
| FR-11 | Kết thúc chuyến/ca có báo cáo ngắn về tiền, xe và dấu hiệu hoặc manh mối thu được. | Should |

## 6. Yêu cầu phi chức năng

- Ưu tiên khả năng đọc bằng chứng và điều khiển ổn định hơn hiệu ứng kinh dị phức tạp.
- Không tiết lộ danh tính thật qua UI, log gameplay dành cho người chơi, hay giao diện điều tra.
- Hệ thống thực thể phải cho phép tách danh tính khỏi thái độ/trạng thái; tránh giả định một loại thực thể luôn có cùng hành vi.
- Prototype phải chạy và kiểm tra được trên trình duyệt máy tính mục tiêu; trình duyệt hỗ trợ và cách đóng gói cần được chốt trước khi phát hành.
- Không đưa multiplayer, bản đồ thế giới mở lớn, AI/LLM hoặc kinh tế phức tạp vào prototype.

## 7. Ngoài phạm vi prototype

Nhiều loại xe, nhiều nhóm thực thể hoàn chỉnh, cốt truyện phân nhánh lớn, thời tiết động phức tạp, multiplayer, thế giới mở lớn và AI học máy. Có thể xem xét sau khi kiểm chứng vòng lặp nhận diện.

## 8. Tiêu chí chấp nhận

Prototype đạt mục tiêu khi người chơi mới có thể hoàn thành cuốc ban ngày; gặp hai tình huống ban đêm; sử dụng được ít nhất ba phương pháp thu thập bằng chứng; hiểu rằng bằng chứng hỗ trợ suy luận chứ không hiển thị đáp án; và thấy rõ ít nhất một hậu quả của lựa chọn. Qua playtest, người chơi nên giải thích được quyết định dựa trên dấu hiệu thay vì chỉ dựa ngoại hình.

## 9. Câu hỏi còn mở

- Trình duyệt mục tiêu, cách đóng gói/phát hành, cơ chế lưu và cài đặt hỗ trợ tiếp cận cần được xác nhận.
- Sơ đồ điều khiển và mức phạt chính xác, thời lượng ca, cân bằng tài nguyên cần được chốt qua prototype/playtest.
