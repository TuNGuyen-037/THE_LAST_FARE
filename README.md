# THE LAST FARE

Prototype game taxi kinh dị tâm lý, nơi người chơi lái xe, quan sát hành khách và tự quyết định nên đón, từ chối hay điều tra thêm.

## Hướng phát triển hiện tại

- JavaScript thuần chạy trong trình duyệt desktop.
- Màn chơi 2D nhìn từ trên xuống; dự kiến dùng Canvas 2D.
- Không cần Unity, C# hay framework ngoài cho prototype ban đầu.
- Làm theo từng cổng: lái xe → cuốc taxi → điều tra → hậu quả → hoàn thiện → playtest.

Đây là quyết định cho prototype hiện tại. GDD trước đây có đề xuất Unity/3D; hướng đó đã được thay bằng lựa chọn JavaScript/trình duyệt/2D. Các thư mục và file `.gitkeep` hiện mới là scaffold, chưa phải gameplay đã chạy.

## Trạng thái hiện tại

Repository có `index.html` với canvas trống và một số file JavaScript scaffold trong `Engine/`. Gameplay chưa được triển khai, nên hiện chỉ mở được khung trang.

## Mở trang hiện tại

Nhấp đúp `run.bat` để mở `index.html` bằng trình duyệt mặc định. Không cần cài Unity, Node.js hay công cụ build để mở canvas scaffold này. Khi game chuyển sang dùng JavaScript modules, cách chạy có thể cần đổi sang local server.

## Bắt đầu phát triển

Checkpoint đầu tiên là **CP1 — Driving Foundation**:

1. Tạo `index.html` làm trang vào game và một `<canvas>` cho màn chơi.
2. Tạo khu vực đường thử nhỏ nhìn từ trên xuống, cùng xe taxi tạm bằng hình khối.
3. Đọc bàn phím để tăng tốc, phanh và rẽ; thêm va chạm đơn giản với mép đường.
4. Chạy trong trình duyệt và kiểm tra lái từ điểm A tới B, dừng xe và không mắc kẹt.

Nếu game dùng JavaScript module, cần mở qua local server; khi đó cập nhật `run.bat` theo cách chạy mới. Hiện chưa có lệnh build/test.

## Lộ trình prototype

| Mốc | Mục tiêu |
|---|---|
| CP1 | Taxi 2D điều khiển ổn định trên một đoạn đường nhỏ. |
| CP2 | Nhận và hoàn tất một cuốc taxi ban ngày, nhận tiền. |
| CP3 | Gặp The Lost và The Mimic; thu bằng chứng qua gương, camera và hỏi chuyện. |
| CP4 | Quyết định tạo hậu quả dễ hiểu cho xe, tài nguyên hoặc diễn biến. |
| CP5 | Tạo khác biệt ngày/đêm bằng hình ảnh và âm thanh mà vẫn đọc được bằng chứng. |
| CP6 | Cho người mới chơi thử và điều chỉnh dựa trên phản hồi. |

Chỉ chuyển mốc khi đạt tiêu chí trong [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md). Prototype tập trung vào một tuyến đường, một taxi, một cuốc ban ngày và hai cuộc gặp ban đêm; chưa làm thế giới mở, multiplayer hoặc AI/LLM.

## Nguyên tắc gameplay

- Danh tính thật của hành khách là dữ liệu nội bộ, không hiện sẵn trên giao diện.
- Bằng chứng ghi điều người chơi quan sát được, kèm nguồn và độ tin cậy; bằng chứng không tự kết luận danh tính.
- Loại thực thể cần tách khỏi disposition/trạng thái; không mặc định một loại luôn thân thiện hoặc nguy hiểm.
- Hậu quả phải gắn với lựa chọn và có phản hồi dễ hiểu.

## Tài liệu

- [GDD — thiết kế game](THE_LAST_FARE_GDD.md)
- [PRD — mục tiêu và phạm vi](PRD.md)
- [SPEC — hành vi cần có](SPEC.md)
- [Architecture — cấu trúc kỹ thuật](ARCHITECTURE.md)
- [Development checkpoints — tiêu chí từng mốc](DEVELOPMENT_CHECKPOINTS.md)
- [Roadmap — thứ tự phát triển](ROADMAP.md)
- [Contributing — quy trình đóng góp](CONTRIBUTING.md)
