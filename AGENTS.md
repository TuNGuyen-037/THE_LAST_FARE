# Hướng dẫn cho coding agent

## Nguồn sự thật

- `THE_LAST_FARE_GDD.md`: thiết kế game và định hướng prototype.
- `PRD.md`: mục tiêu sản phẩm, phạm vi và yêu cầu.
- `SPEC.md`: hành vi chức năng cần tuân theo.
- `ARCHITECTURE.md`: cấu trúc và ranh giới module mục tiêu.
- `DEVELOPMENT_CHECKPOINTS.md` và `ROADMAP.md`: thứ tự phát triển, cổng chất lượng.
- `CONTRIBUTING.md`: quy trình đóng góp.

Nếu tài liệu mâu thuẫn với code đã được xác nhận hoặc một quyết định mới hơn trong issue/PR, không tự đoán: nêu mâu thuẫn và đề xuất cập nhật tài liệu liên quan.

## Quy tắc làm việc

- Đọc các file liên quan trước khi sửa; kiểm tra trạng thái git và giữ nguyên thay đổi chưa commit của người khác.
- Thay đổi nhỏ, đúng phạm vi yêu cầu. Không tái cấu trúc diện rộng hoặc thêm dependency nếu không cần.
- Repository hiện là scaffold sớm. Các thư mục `.gitkeep` và file trống không đồng nghĩa tính năng đã tồn tại; không mô tả tính năng thiết kế như đã triển khai.
- Quyết định hiện tại: prototype dùng JavaScript thuần chạy trong trình duyệt, hiển thị POV tài xế cách điệu kèm minimap 2D nhìn từ trên xuống; không dùng Unity/C# và không thêm framework/build tool nếu chưa có lý do rõ ràng.
- Scaffold hiện có `index.html`/`run.bat` và blockout lái xe CP1. Các hệ thống taxi, điều tra và sinh tồn còn lại chưa được triển khai; mô tả đúng phạm vi đã chạy.
- Giữ danh tính thật của thực thể tách khỏi dữ liệu quan sát mà UI nhận được. UI không được hiển thị đáp án nhận diện trước thời điểm thiết kế cho phép.
- Tách loại thực thể khỏi disposition/state; đừng hardcode quy tắc kiểu một loại luôn thân thiện/nguy hiểm.
- Bằng chứng mô tả quan sát được và độ tin cậy; hậu quả phải gắn với lựa chọn và cung cấp phản hồi dễ hiểu.
- Cập nhật các tài liệu liên quan nếu thay đổi hành vi, phạm vi, kiến trúc hoặc checkpoint.

## Kiểm tra

- Tìm và dùng lệnh build/test/lint hiện có trước khi thêm công cụ mới.
- Hiện chưa có lệnh build/test được ghi nhận tại root. Không bịa lệnh hoặc tuyên bố kiểm tra đã chạy thành công; nếu chưa thể chạy, báo rõ giới hạn và kiểm tra thủ công phù hợp.
- Với thay đổi gameplay, kiểm tra đường đi thành công và trường hợp biên quan trọng (ví dụ chuyển state lặp, đón/trả nhiều lần, thiếu nhiên liệu, dữ liệu bằng chứng chưa có).
- Với thay đổi điều tra/UI, xác nhận giao diện chỉ lộ bằng chứng đã quan sát và không rò rỉ danh tính nội bộ.

## Báo cáo hoàn tất

Tóm tắt các file/hành vi thay đổi, nêu kiểm tra thực sự đã chạy và kết quả. Nêu rõ quyết định chưa chốt hoặc phần không thể xác minh; không khẳng định prototype hoàn chỉnh nếu chỉ cập nhật tài liệu/scaffold.
