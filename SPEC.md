# THE LAST FARE — Functional Specification

## 1. Mục đích và nguồn

Đặc tả hành vi có thể kiểm chứng cho prototype 0.1. Nội dung cốt truyện/thiết kế đầy đủ nằm trong [THE_LAST_FARE_GDD.md](THE_LAST_FARE_GDD.md); yêu cầu sản phẩm nằm trong [PRD.md](PRD.md). Giá trị chưa được chốt được ghi là cần playtest, không xem là hằng số thiết kế.

## 2. Vòng lặp và trạng thái phiên chơi

Vòng lặp dự kiến: `Day Shift → Preparation → Night Shift → Debrief → Day Shift`.

| Trạng thái | Hành vi chính | Chuyển tiếp |
|---|---|---|
| Day Shift | Nhận cuốc, lái đến điểm đón/đến, hoàn tất chuyến và nhận tiền. | Hết thời gian/đủ điều kiện sang Preparation. |
| Preparation | Kiểm tra xe, nhiên liệu và thiết bị; xem sổ tay/thông báo. | Bắt đầu Night Shift. |
| Night Shift | Gặp tình huống, quan sát, điều tra, quyết định và xử lý hậu quả. | Kết thúc ca hoặc điều kiện thất bại sang Debrief. |
| Debrief | Hiển thị tóm tắt tiền, tình trạng xe và manh mối. | Bắt đầu chu kỳ tiếp theo hoặc kết thúc phiên. |

Prototype có thể rút gọn chuyển trạng thái để vừa thời lượng 10–15 phút, nhưng phải giữ được trải nghiệm lái xe và ít nhất một tình huống điều tra.

## 3. Điều khiển taxi và cuốc xe

- Người chơi có thể tăng tốc, phanh, rẽ và dừng; va chạm không được khiến xe mắc kẹt ngoài ý muốn.
- Thông tin cuốc xe tối thiểu gồm điểm đón, điểm đến và tiền dự kiến nếu có.
- Chỉ ghi nhận đón khách khi xe đến đúng khu vực đón và dừng theo điều kiện tương tác.
- Chỉ hoàn tất chuyến khi tới điểm đến; khi hoàn tất, cập nhật tiền và trạng thái cuốc đúng một lần.
- GPS/chỉ dẫn phải thể hiện mục tiêu hiện tại; không bắt buộc dựng bản đồ phức tạp.

## 4. Encounter và điều tra

Một encounter chứa danh tính thật nội bộ, trạng thái/hành vi hiện thời, vị trí, tập dấu hiệu và điều kiện kết thúc. Danh tính thật không được hiển thị trong giao diện người chơi.

Các hành động người chơi có thể gồm:

1. Quan sát từ trong xe (đèn/gương).
2. Kiểm tra hình ảnh camera hành trình.
3. Đặt câu hỏi hoặc tương tác bằng hội thoại.
4. Ghi bằng chứng vào sổ tay.
5. Chấp nhận, từ chối, điều tra thêm hoặc rời khỏi khu vực.

Mỗi hành động chỉ trả về quan sát/đối thoại phù hợp với điều kiện; không tự đưa ra kết luận. Bằng chứng nên có mã, mô tả quan sát được, nguồn/nhóm, độ tin cậy và trạng thái xác minh khi phù hợp. Không dùng một dấu hiệu đơn lẻ làm công thức chắc chắn cho toàn bộ game.

## 5. Hành khách và kết quả

- The Lost và The Mimic là hai tình huống prototype; không mặc định mọi tình huống cùng loại có kết quả giống nhau.
- Tách `entity type` khỏi `disposition/state`: danh tính mô tả thực thể, disposition/state điều khiển hành vi cụ thể.
- Kết quả phải phụ thuộc vào danh tính thật, ngữ cảnh, bằng chứng/hành động và điều kiện sự kiện.
- Từ chối một hành khách vô hại có thể làm mất cơ hội/manh mối; đón nhầm thực thể nguy hiểm có thể ảnh hưởng xe, tài nguyên hoặc khả năng sống sót.
- Hậu quả phải có phản hồi dễ hiểu và gắn với hành động. Không áp dụng hình phạt nặng cho lựa chọn dựa trên bằng chứng chưa được cung cấp.

## 6. Resources and survival (prototype scope)

Prototype ưu tiên tiền, nhiên liệu, tình trạng xe/engine, đèn/camera và manh mối. Thể trạng, pin, fear system và nhiều cấp thất bại có thể hoãn nếu cản trở việc chứng minh vòng lặp chính. Khi tài nguyên thay đổi, UI/báo cáo cần phản ánh đúng giá trị mới. Hết nhiên liệu phải ngăn xe tiếp tục chạy theo đúng thiết kế, không tạo trạng thái lỗi không thể khôi phục ngoài ý muốn.

## 7. UI và phản hồi

- Trong lúc lái: chỉ hiển thị các chỉ báo cần thiết (tốc độ, nhiên liệu, tình trạng xe, cuốc/GPS).
- Trong điều tra: hiển thị hành khách, thông tin cuốc, bằng chứng đã thu thập, câu hỏi/hành động khả dụng và sổ tay.
- Không hiển thị nhãn như “The Mimic” hay “nguy hiểm” trước lựa chọn trừ khi nội dung trong game đã xác minh điều đó.
- Báo cáo sau chuyến/ca hiển thị thay đổi tài nguyên, tình trạng xe và manh mối liên quan.

## 8. Lưu ý trạng thái triển khai

Đặc tả này mô tả hành vi mục tiêu, không khẳng định các tính năng đã được hiện thực. Prototype đã chọn JavaScript thuần chạy trong trình duyệt với POV 2D cách điệu và minimap nhìn từ trên xuống; trình duyệt mục tiêu và cách đóng gói cuối cùng vẫn cần chốt. Xem [ARCHITECTURE.md](ARCHITECTURE.md). Các checkpoint và tiêu chí cổng nằm trong [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md).
