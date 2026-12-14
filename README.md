# THE LAST FARE

Prototype game taxi kinh dị tâm lý, nơi người chơi lái xe, quan sát hành khách và tự quyết định nên đón, từ chối hay điều tra thêm.

## Hướng phát triển hiện tại

- JavaScript thuần chạy trong trình duyệt desktop.
- Màn chơi 2D Canvas gồm POV tài xế cách điệu và minimap đường nhìn từ trên xuống.
- Không cần Unity, C# hay framework game ngoài cho prototype ban đầu.
- Làm theo từng cổng: lái xe → cuốc taxi → điều tra → hậu quả → hoàn thiện → playtest.

Đây là quyết định cho prototype hiện tại. GDD trước đây có đề xuất Unity/3D; hướng đó đã được thay bằng lựa chọn JavaScript/trình duyệt/2D. Một số thư mục vẫn là placeholder; phần lái xe CP1 hiện là blockout đơn giản.

## Trạng thái hiện tại

Repository có màn lái thử CP1 kiểu POV toàn màn hình, minimap dọc nổi ở góc trên bên phải và dashboard HUD ở dưới. Vô lăng là hình minh họa; mũi taxi trên minimap chỉ hướng xe. Taxi chạy trên đường thẳng, điều khiển bằng bàn phím và bị chặn ở biên đường. Tốc độ được đồng bộ với POV/dashboard; nhiên liệu và tình trạng xe hiện là giá trị mẫu, chưa có hệ thống tiêu hao/sửa chữa. Chưa có cuốc taxi, NPC hay điều tra.

## Mở trang hiện tại

Nhấp đúp `run.bat`. Script dùng Python 3 có sẵn để mở local server, sau đó mở game tại `http://127.0.0.1:8765/index.html`. Không cần Unity, Node.js hoặc cài thêm package. Để dừng server, đóng cửa sổ server đang thu nhỏ.

## Bắt đầu phát triển

Checkpoint đầu tiên là **CP1 — Driving Foundation**:

1. Chỉnh thông số đường trong `Game/World/RoadData.js`.
2. Chỉnh kích thước và cảm giác lái trong `Game/World/TaxiConfig.js`.
3. Chạy `run.bat`, lái bằng W/S hoặc phím mũi tên; A/D hoặc trái/phải để rẽ.
4. Quan sát POV, tốc độ trên dashboard và vị trí taxi trên minimap; kiểm tra lái từ A tới B và va chạm biên.

Các file JavaScript dùng ES modules nên cần mở qua local server. Hiện chưa có lệnh build/test riêng.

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
