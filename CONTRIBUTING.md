# Đóng góp cho THE LAST FARE

Cảm ơn bạn đã muốn đóng góp. Dự án đang ở giai đoạn prototype; hãy ưu tiên thay đổi nhỏ giúp kiểm chứng lái xe, điều tra và quyết định. Thiết kế gameplay chuẩn nằm trong [THE_LAST_FARE_GDD.md](THE_LAST_FARE_GDD.md), đặc tả trong [SPEC.md](SPEC.md), và hướng dẫn cho coding agent trong [AGENTS.md](AGENTS.md).

## Trước khi bắt đầu

- Kiểm tra issue/checkpoint liên quan và xác định thay đổi nằm trong phạm vi prototype.
- Prototype hiện dùng JavaScript thuần trên trình duyệt, POV cách điệu kèm minimap nhìn từ trên xuống; không thêm engine, framework hoặc build tool nếu chưa giải thích lý do và ảnh hưởng.
- Nếu thay đổi làm đổi quyết định thiết kế (nền tảng, điều khiển, cách tiết lộ bằng chứng, phạm vi gameplay), hãy cập nhật tài liệu liên quan.
- Không thêm dependency, framework hay tài nguyên lớn nếu chưa giải thích lý do và ảnh hưởng.

## Quy trình đề xuất

1. Tạo nhánh riêng từ nhánh mặc định.
2. Giữ mỗi thay đổi tập trung vào một mục tiêu; cập nhật tài liệu liên quan khi hành vi hoặc phạm vi thay đổi.
3. Chạy kiểm tra phù hợp với JavaScript/trình duyệt. Repository đã có trang chạy nhưng chưa có build/test command; đừng ghi nhận kiểm tra là thành công nếu chưa thực sự chạy được.
4. Mở pull request mô tả mục tiêu, thay đổi, cách kiểm tra, ảnh hưởng gameplay và nội dung chưa hoàn tất. Thêm ảnh/video khi thay đổi hình ảnh hoặc UI nếu có thể.

## Quy ước code

- Ưu tiên tên rõ nghĩa, module nhỏ và nhất quán với code lân cận.
- Tách dữ liệu thực thể khỏi logic hành vi khi phù hợp; tách danh tính khỏi trạng thái/thiện chí.
- Không để UI tự quyết định kết quả gameplay hoặc hiển thị danh tính thật trước lựa chọn của người chơi.
- Tránh thay đổi ngoài phạm vi, mã chết, dependency không cần thiết và cấu hình bí mật.
- Thêm/sửa kiểm thử cho hành vi mới hoặc lỗi được khắc phục khi toolchain hỗ trợ.

## Tài nguyên và nội dung

Chỉ đóng góp tài nguyên bạn có quyền sử dụng và phân phối. Ghi rõ nguồn, giấy phép và yêu cầu ghi công trong pull request hoặc metadata phù hợp. Không thêm thông tin cá nhân, khóa truy cập hay dữ liệu nhạy cảm vào repository.

## Báo lỗi và phản hồi

Báo các bước tái hiện, kết quả mong đợi/thực tế, môi trường và log/screenshot cần thiết. Với lỗi gameplay, ghi checkpoint, trạng thái chơi và lựa chọn dẫn tới lỗi. Tránh đưa dữ liệu nhạy cảm vào báo cáo công khai.
