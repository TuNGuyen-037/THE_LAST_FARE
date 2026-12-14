# THE LAST FARE — Roadmap

Roadmap này chuyển các checkpoint trong [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md) thành các cổng phát triển có thể kiểm chứng. Thời lượng là ước tính từ GDD/checkpoint, không phải ngày phát hành. Không bắt đầu giai đoạn sau nếu tiêu chí cổng trước chưa đạt.

| Giai đoạn | Phạm vi | Tiêu chí hoàn thành | Ước lượng |
|---|---|---|---|
| CP1 — Driving Foundation | Trang chơi 2D trên trình duyệt, taxi nhìn từ trên xuống, tăng tốc/phanh/rẽ, đường và va chạm. | Lái từ A đến B, dừng ổn định; không mắc kẹt ngoài ý muốn. | 3–5 ngày |
| CP2 — Taxi Simulator | Nhận/chấp nhận cuốc, đón/trả khách, tiền thưởng, GPS đơn giản, ngày–đêm. | Hoàn tất một cuốc ban ngày từ đầu đến cuối và nhận tiền. | 3–4 ngày |
| CP3 — Entity Recognition | The Lost, The Mimic, quan sát, gương, camera, câu hỏi, bằng chứng/sổ tay. | Có ít nhất ba cách thu thập bằng chứng; người chơi suy luận thay vì được lộ đáp án. | 5–7 ngày |
| CP4 — Survival and Consequences | Hành vi theo lựa chọn, hậu quả lên xe/tài nguyên/sống sót; fear chỉ khi phù hợp. | Ít nhất một quyết định thay đổi rõ trạng thái/diễn biến; hậu quả dễ hiểu. | 4–5 ngày |
| CP5 — Horror Polish | Ánh sáng ngày/đêm, sương mù, âm thanh, hoạt ảnh và tối ưu. | Đêm khác ngày; hiệu ứng hỗ trợ quan sát và build chạy ổn định trên mục tiêu. | 3–5 ngày |
| CP6 — Playtest | Thử nghiệm không hướng dẫn miệng, thu phản hồi và chỉnh sửa. | Người mới hoàn thành cuốc ban ngày, gặp hai tình huống đêm, hiểu mixed behavior và nêu lý do lựa chọn. | 2–3 ngày |

**Tổng ước tính prototype:** khoảng 20–29 ngày làm việc, phụ thuộc kinh nghiệm và tài nguyên sẵn có.

## Trình tự và cổng

`CP1 → CP2 → CP3 → CP4 → CP5 → CP6`. Mỗi cổng cần bản chạy được trong trình duyệt hoặc bằng chứng kiểm thử tương đương; ghi lại lỗi chặn và quyết định chưa giải quyết trước khi chuyển tiếp.

## Ngoài roadmap prototype

Multiplayer, thế giới mở lớn, nhiều xe, đầy đủ năm nhóm thực thể, AI/LLM, kinh tế phức tạp, nhánh truyện lớn và thời tiết động. Chỉ đưa vào roadmap sau khi có kết quả playtest chứng minh nhu cầu.

## Đo lường playtest

Theo dõi tỷ lệ suy luận đúng, công cụ được dùng, thời gian ra quyết định, lựa chọn đón/từ chối, lỗi lái và ý định chơi tiếp. Nếu người chơi chỉ đoán bằng ngoại hình, cần cải thiện bằng chứng; nếu họ không thể suy luận vì thiếu thông tin, cần cải thiện độ rõ của dấu hiệu. Mục tiêu là bất định có căn cứ, không phải ngẫu nhiên.

## Điều kiện cập nhật

Cập nhật roadmap khi checkpoint đạt/trễ, phạm vi thay đổi hoặc playtest làm thay đổi ưu tiên. Không ghi phần trăm tiến độ hay ngày ra mắt nếu chưa có dữ liệu xác nhận.
