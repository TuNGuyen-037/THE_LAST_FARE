# THE LAST FARE
## GAME DESIGN DOCUMENT (GDD)

**Version:** 1.0  
**Date:** 11/12/2026  
**Genre:** Taxi Driving · Psychological Horror · Decision-based Survival
**Platform:** Trình duyệt desktop (prototype)
**Công nghệ prototype:** JavaScript thuần, Canvas 2D với POV tài xế cách điệu và minimap nhìn từ trên xuống
**Mode:** Single-player

---

# MỤC LỤC

1. Tổng quan dự án
2. Thế giới và bối cảnh
3. Gameplay Loop
4. Hệ thống nhận diện thực thể
5. Hệ thống sinh tồn và tài nguyên
6. Cốt truyện và tiến trình
7. Giao diện và điều khiển
8. Kế hoạch Prototype
9. Kiến trúc kỹ thuật
10. Thiết kế kiểm thử
11. Những tính năng chưa nên làm
12. Định nghĩa thành công của Prototype

---

# 1. TỔNG QUAN DỰ ÁN

## 1.1. High Concept

THE LAST FARE là một trò chơi mô phỏng lái taxi kết hợp kinh dị tâm lý và sinh tồn.

Người chơi vào vai một tài xế taxi làm việc tại một vùng quê hẻo lánh. Ban ngày, công việc tương đối bình thường: nhận cuốc xe, tìm khách, đưa khách đến địa điểm yêu cầu và kiếm tiền.

Nhưng khi màn đêm buông xuống, những cuốc xe bắt đầu trở nên bất thường.

Một người đứng bên đường có thể là người thật đang cần giúp đỡ. Một người trông giống hệt khách quen có thể là thứ gì đó đang bắt chước họ. Có những thực thể nguy hiểm nhưng biết giả vờ vô hại; cũng có những thực thể đáng sợ nhưng thực sự chỉ muốn được đưa về nhà.

Người chơi không được cung cấp câu trả lời trực tiếp. Họ phải tự nhận diện thông qua dấu hiệu, lời nói, hành vi và thiết bị trong xe.

**Mục tiêu cuối cùng:** Kiếm đủ tiền để tiếp tục hoạt động, sống sót qua các ca đêm và khám phá bí mật của vùng quê.

## 1.2. Định hướng thiết kế đã chốt

- **Bối cảnh:** Nông thôn hẻo lánh, đường làng, cánh đồng, rừng, cầu nhỏ và khu dân cư thưa thớt.
- **Hành vi thực thể:** Mixed Behavior. Không phải thực thể nào cũng ác; hành vi phụ thuộc vào danh tính, trạng thái và tình huống.
- **Hậu quả nhận diện sai:** Ảnh hưởng đến khả năng sống sót, tình trạng xe, tài nguyên và diễn biến câu chuyện.
- **Trải nghiệm:** Người chơi phải quan sát, điều tra, suy luận và quyết định trong điều kiện thiếu thông tin.

## 1.3. Ba trụ cột gameplay

### 1. Driving — Lái xe

- Điều khiển xe taxi.
- Quản lý nhiên liệu, phanh, đèn và tình trạng xe.
- Lựa chọn tuyến đường.
- Đối phó với địa hình và thời tiết.

### 2. Identification — Nhận diện

- Quan sát hành khách.
- Kiểm tra gương chiếu hậu.
- Sử dụng camera hành trình.
- Đặt câu hỏi.
- Đối chiếu thông tin với sổ tay thực thể.

### 3. Survival — Sinh tồn

- Quyết định đón khách, từ chối hoặc điều tra thêm.
- Quản lý tài nguyên.
- Đối phó với thực thể nguy hiểm.
- Chịu hậu quả từ những quyết định sai lầm.

## 1.4. Triết lý thiết kế

Người chơi không chỉ lái taxi trong một thế giới kinh dị. Họ phải học cách quan sát, thu thập bằng chứng và đưa ra quyết định khi không thể chắc chắn 100% hành khách là ai.

---

# 2. THẾ GIỚI VÀ BỐI CẢNH

## 2.1. Khu vực chính: Hollow Creek

Thế giới game là một vùng nông thôn hư cấu nằm cách thành phố gần nhất nhiều giờ lái xe.

Khu vực này từng có nhiều người sinh sống, nhưng dân cư dần rời đi sau hàng loạt sự kiện kỳ lạ.

Không gian cần tạo cảm giác rộng, vắng, có vẻ bình yên nhưng luôn tồn tại điều gì đó không ổn.

## 2.2. Các khu vực bản đồ

| Khu vực | Đặc điểm | Vai trò gameplay |
|---|---|---|
| Village Center | Làng chính, nhà dân, cửa hàng | Nhận khách, mua vật tư |
| Rice Fields | Đường xuyên cánh đồng | Tầm nhìn xa, ít nơi trú ẩn |
| Old Forest Road | Đường rừng hẹp, nhiều khúc cua | Dễ gặp sự kiện bất thường |
| Old Bridge | Cây cầu cũ bắc qua sông | Sự kiện đặc biệt, đường vòng |
| Abandoned Station | Trạm xe bỏ hoang | Manh mối cốt truyện |
| Cemetery Road | Đường cạnh nghĩa trang | Khu vực có nhiều dấu hiệu lạ |
| Gas Station | Trạm xăng nhỏ | Tiếp nhiên liệu, sửa xe |

### Nguyên tắc thiết kế bản đồ

- Không cần thế giới quá rộng trong giai đoạn đầu.
- Mỗi con đường phải có lý do để người chơi đi qua.
- Đường tắt có thể tiết kiệm thời gian nhưng tiềm ẩn rủi ro.
- Địa hình ảnh hưởng đến việc lái xe: đường đất, ổ gà, cầu hẹp, sương mù.
- Ban ngày và ban đêm phải tạo ra cảm giác khác nhau dù sử dụng cùng một bản đồ.

## 2.3. Chu kỳ thời gian

| Thời gian game | Giai đoạn | Hoạt động |
|---|---|---|
| 06:00–17:00 | Day Shift | Chạy taxi bình thường |
| 17:00–21:00 | Preparation | Đổ xăng, sửa xe, mua vật tư |
| 21:00–05:00 | Night Shift | Nhận diện hành khách và sinh tồn |
| 05:00–06:00 | Debrief | Tổng kết tiền, thiệt hại, manh mối |

Ban ngày không nên chỉ là khoảng thời gian chờ đến tối. Đây là phần gameplay giúp người chơi kiếm tiền, khám phá bản đồ, gặp NPC và thu thập thông tin có ích cho ca đêm.

---

# 3. GAMEPLAY LOOP

## 3.1. Vòng lặp gameplay tổng thể

```text
DAY SHIFT
    |
    v
Nhận cuốc xe
    |
    v
Đón khách
    |
    v
Chở khách đến nơi
    |
    v
Nhận tiền
    |
    v
PREPARATION
    |
    v
Kiểm tra xe và mua vật tư
    |
    v
NIGHT SHIFT
    |
    v
Gặp hành khách bất thường
    |
    v
Quan sát và điều tra
    |
    v
Phân tích bằng chứng
    |
    v
Đưa ra quyết định
    |
    v
SURVIVAL
    |
    v
DEBRIEF
    |
    v
Tổng kết và cập nhật sổ tay
    |
    v
Lặp lại
```

## 3.2. Ban ngày — Taxi Simulator

Gameplay ban ngày đóng vai trò xây dựng nhịp độ và tài nguyên.

### Quy trình một cuốc xe

1. Điện thoại nhận thông báo yêu cầu chuyến đi.
2. Người chơi xem điểm đón, điểm đến và tiền dự kiến.
3. Người chơi chấp nhận hoặc bỏ qua cuốc xe.
4. Lái đến vị trí khách hàng.
5. Dừng xe đúng vị trí và đón khách.
6. Điều khiển xe đến địa điểm yêu cầu.
7. Hoàn thành chuyến đi và nhận tiền.

### Các yếu tố thử thách

- Đường xấu làm xe rung và giảm tốc.
- Khách hàng có thể yêu cầu đi đường vòng.
- Một số tuyến đường bị ngập hoặc đang sửa chữa.
- Khách có thể đánh giá thấp nếu lái xe nguy hiểm.
- Thời gian đến nơi ảnh hưởng đến tiền thưởng.

Ban ngày cũng có thể xuất hiện những dấu hiệu bất thường nhỏ: khách kể về một người mất tích, một con đường không có trên bản đồ hoặc một địa điểm đã bị bỏ hoang.

## 3.3. Buổi chuẩn bị — Preparation

Đây là giai đoạn người chơi chuyển từ công việc bình thường sang sinh tồn.

Các hoạt động:

- Đổ xăng.
- Sửa động cơ, lốp, phanh và đèn.
- Kiểm tra camera hành trình.
- Mua pin dự phòng cho đèn pin.
- Xem lại sổ tay nhận diện.
- Đọc tin nhắn hoặc thông báo về sự kiện trong vùng.

Người chơi không thể mua tất cả mọi thứ. Họ phải lựa chọn nên đầu tư vào xe, thiết bị điều tra hay vật dụng hỗ trợ sinh tồn.

Ví dụ: Có 150 tiền, người chơi có thể mua thêm xăng để chạy xa hơn hoặc nâng cấp camera để có thêm bằng chứng khi gặp thực thể.

## 3.4. Ban đêm — Night Shift

Đây là gameplay chính của THE LAST FARE.

Một tình huống gặp khách ban đêm:

**Tình huống:** Một người đứng bên trạm xe buýt bỏ hoang. Điện thoại nhận được yêu cầu đón khách nhưng hồ sơ không có ảnh đại diện.

Người chơi có thể:

1. Bật đèn pha và quan sát.
2. Dùng gương chiếu hậu kiểm tra.
3. Hạ kính và hỏi chuyện.
4. Dùng camera hành trình ghi hình.
5. Từ chối và rời khỏi khu vực.
6. Mời khách lên xe.

Không có hành động nào luôn đúng. Một người trông đáng sợ có thể vô hại, còn một người rất bình thường có thể nguy hiểm.

## 3.5. Sau mỗi chuyến đi — Debrief

Người chơi nhận báo cáo:

- Tiền kiếm được.
- Tiền nhiên liệu tiêu thụ.
- Chi phí sửa chữa.
- Tình trạng xe.
- Những dấu hiệu đã quan sát.
- Độ chính xác của nhận diện nếu sự thật đã được xác minh.
- Manh mối cốt truyện mới.

Không phải lúc nào game cũng xác nhận người chơi đúng hay sai ngay lập tức. Một số hậu quả chỉ xuất hiện vào ngày hôm sau.

---

# 4. HỆ THỐNG NHẬN DIỆN THỰC THỂ

Đây là hệ thống quan trọng nhất của game.

Nếu hệ thống này không thú vị, game sẽ chỉ còn là một trò lái xe có jumpscare.

## 4.1. Mô hình nhận diện

Mỗi hành khách được xây dựng từ nhiều nhóm thuộc tính.

| Nhóm thuộc tính | Ví dụ |
|---|---|
| Appearance | Ngoại hình, trang phục, khuôn mặt |
| Shadow | Có bóng, không có bóng, bóng sai hướng |
| Reflection | Hình ảnh trong gương có bình thường không |
| Voice | Giọng nói, nhịp nói, âm sắc |
| Behavior | Cử chỉ, ánh mắt, phản ứng |
| Knowledge | Kiến thức về địa điểm, con người |
| Physical | Hơi thở, nhiệt độ, dấu chân |
| Context | Thời gian, vị trí, thời tiết |

Một thực thể không nhất thiết có tất cả dấu hiệu. Nó có thể có hai dấu hiệu rõ ràng, một dấu hiệu yếu và một dấu hiệu đánh lạc hướng.

## 4.2. Quy trình nhận diện

```text
OBSERVE
   |
   v
Quan sát ngoại hình, tư thế,
bóng và phản chiếu
   |
   v
INVESTIGATE
   |
   v
Hỏi chuyện, dùng camera,
kiểm tra thiết bị
   |
   v
ANALYZE
   |
   v
Đối chiếu dấu hiệu với sổ tay
   |
   v
DECIDE
   |
   v
Chấp nhận / Từ chối /
Tiếp tục điều tra / Bỏ chạy
   |
   v
CONSEQUENCE
   |
   v
Kết quả phụ thuộc vào danh tính thật,
hành động và điều kiện tình huống
```

## 4.3. Công cụ điều tra

### Gương chiếu hậu

- Kiểm tra bóng.
- Kiểm tra khuôn mặt.
- Quan sát tư thế và phản chiếu của hành khách.
- Có thể cho kết quả không rõ khi trời tối hoặc kính bẩn.

### Camera hành trình

- Ghi lại hình ảnh.
- Phát hiện một số hiện tượng bất thường.
- Có thể bị nhiễu, mất tín hiệu hoặc hết pin.

### Đèn pin

- Quan sát quần áo.
- Kiểm tra bàn tay, dấu chân và vật thể gần xe.
- Pin có giới hạn.

### Điện thoại

- Xem hồ sơ khách.
- Xem địa điểm.
- Đọc tin nhắn.
- Xem thông tin cuốc xe và ghi chú.

### Đặt câu hỏi

- Kiểm tra phản ứng.
- Kiểm tra kiến thức.
- Kiểm tra tính nhất quán trong lời nói.
- Không có câu trả lời nào tự động xác nhận danh tính.

## 4.4. Hệ thống bằng chứng và độ tin cậy

Không nên thiết kế kiểu:

- Không có bóng = quái vật.
- Có phản chiếu = người bình thường.
- Nói chuyện kỳ lạ = thực thể nguy hiểm.

Như vậy người chơi chỉ cần học thuộc công thức.

Thay vào đó, mỗi dấu hiệu có ba thuộc tính:

1. **Observation:** Người chơi thực sự nhìn thấy hoặc nghe thấy gì.
2. **Reliability:** Độ tin cậy của dấu hiệu.
3. **Interpretation:** Ý nghĩa mà người chơi suy luận.

Ví dụ:

| Bằng chứng | Quan sát | Độ tin cậy |
|---|---|---|
| Bóng | Bóng xuất hiện nhưng lệch hướng | Trung bình |
| Gương | Không thấy khuôn mặt trong một lần quan sát | Thấp |
| Giọng nói | Lặp lại câu cuối của người chơi | Cao |
| Hồ sơ | Tên khách không khớp | Trung bình |
| Dấu chân | Không có dấu chân trên bùn | Cao |

Độ tin cậy không đồng nghĩa với mức độ nguy hiểm.

Một thực thể vô hại có thể có nhiều dấu hiệu kỳ lạ, trong khi một thực thể nguy hiểm có thể giả dạng rất tốt.

Người chơi cần phân biệt hai câu hỏi:

- Đây là loại thực thể nào?
- Thực thể này sẽ làm gì trong tình huống hiện tại?

Đó là hai bài toán khác nhau.

## 4.5. Mixed Behavior — Hành vi hỗn hợp

Mỗi loại thực thể không nên có một phản ứng cố định.

Hành vi phụ thuộc vào:

- Danh tính.
- Trạng thái.
- Thời điểm.
- Cách người chơi tương tác.
- Những hành động trước đó.

| Thực thể | Có thể thân thiện | Có thể nguy hiểm |
|---|---|---|
| The Lost | Cần được đưa về nhà | Hoảng loạn và phản ứng mạnh khi bị bỏ rơi |
| The Mimic | Bắt chước người khác để giao tiếp | Dụ người chơi đến địa điểm nguy hiểm |
| The Wanderer | Dẫn người chơi đến manh mối | Đưa xe vào khu vực không thể quay đầu |
| The Hollow | Không chủ động tấn công nếu được đối xử đúng cách | Trở nên hung hãn khi bị khiêu khích |
| The Passenger | Có thể tiết lộ sự thật | Có thể thao túng người chơi |

Đây là hướng thiết kế hành vi, không phải quy tắc bắt buộc. Cần xây dựng từng tình huống cụ thể để tránh việc người chơi hiểu rằng một nhóm luôn có một kết quả duy nhất.

## 4.6. Các nhóm thực thể

### THE HOLLOW — Kẻ rỗng

- Dấu hiệu: ánh mắt thiếu tự nhiên, bóng bất thường, hơi thở khó nghe.
- Hành vi: có thể im lặng, quan sát hoặc phản ứng khi bị soi xét.
- Nguy cơ: cao nhưng không phải lúc nào cũng tấn công.
- Gameplay: người chơi cần xác định trạng thái của nó trước khi quyết định.

### THE LOST — Kẻ lạc đường

- Dấu hiệu: không nhớ chính xác đường về, kể câu chuyện rời rạc.
- Hành vi: cầu cứu, sợ hãi, đôi khi phản ứng bất thường.
- Nguy cơ: thấp đến trung bình, tùy tình huống.
- Gameplay: giúp đỡ có thể mở khóa manh mối hoặc một tuyến truyện.

### THE MIMIC — Kẻ bắt chước

- Dấu hiệu: bắt chước giọng nói, cử chỉ hoặc thông tin cá nhân.
- Hành vi: cố tạo lòng tin, có thể thay đổi cách nói giữa cuộc trò chuyện.
- Nguy cơ: cao nếu người chơi làm theo chỉ dẫn sai.
- Gameplay: kiểm tra tính nhất quán giữa nhiều bằng chứng.

### THE WANDERER — Kẻ lang thang

- Dấu hiệu: xuất hiện ở những nơi không có lối đi, biết các tuyến đường không tồn tại trên bản đồ.
- Hành vi: chỉ đường, đưa ra lời đề nghị, dẫn người chơi đến địa điểm lạ.
- Nguy cơ: thay đổi tùy lựa chọn.
- Gameplay: lựa chọn giữa lợi ích trước mắt và sự an toàn.

### THE PASSENGER — Hành khách cuối

- Dấu hiệu: không có hồ sơ, điểm đến kỳ lạ, biết những điều không thể biết.
- Hành vi: có thể hợp tác hoặc thao túng.
- Nguy cơ: chưa xác định.
- Gameplay: gắn với cốt truyện chính và những bí mật của Hollow Creek.

## 4.7. Quyết định và hậu quả nhận diện sai

| Hành động sai | Hậu quả có thể xảy ra |
|---|---|
| Đón nhầm thực thể nguy hiểm | Hành khách phá hoại xe hoặc tấn công |
| Từ chối nhầm người cần giúp | Mất manh mối, mất cơ hội hoặc ảnh hưởng cốt truyện |
| Tin vào lời chỉ dẫn sai | Đi lạc, hết xăng, mắc kẹt |
| Điều tra quá lâu | Tốn thời gian, tăng nguy cơ |
| Bỏ chạy không đúng lúc | Va chạm, hỏng xe hoặc bị truy đuổi |
| Đối xử thô bạo với thực thể vô hại | Tạo hậu quả ở các sự kiện sau |

### Các mức hậu quả

- **Nhẹ:** Mất tiền, giảm đánh giá, mất cơ hội nhận thưởng.
- **Trung bình:** Xe hư hỏng, mất thiết bị, mất nhiên liệu, phải đổi tuyến.
- **Nặng:** Bị thương, mắc kẹt, mất khả năng tiếp tục ca đêm.
- **Nghiêm trọng:** Game Over hoặc kết thúc một nhánh cốt truyện.

Không nên phạt người chơi chỉ vì một lần đoán sai nếu game chưa cung cấp đủ bằng chứng. Người chơi phải có khả năng học từ thất bại.

---

# 5. HỆ THỐNG SINH TỒN VÀ TÀI NGUYÊN

## 5.1. Tình trạng xe

| Bộ phận | Ảnh hưởng |
|---|---|
| Engine | Khả năng tăng tốc và vận hành |
| Fuel | Quãng đường có thể di chuyển |
| Tires | Độ bám đường |
| Brakes | Khả năng phanh |
| Headlights | Tầm nhìn ban đêm |
| Windows | Khả năng quan sát và bảo vệ |
| Camera | Khả năng ghi lại bằng chứng |

Xe là nơi trú ẩn quan trọng nhưng không phải vùng an toàn tuyệt đối.

Cửa có thể bị phá, kính có thể nứt và động cơ có thể chết giữa đường.

## 5.2. Tài nguyên

- Tiền: kiếm từ các cuốc xe.
- Nhiên liệu: duy trì khả năng di chuyển.
- Pin: sử dụng cho đèn pin và thiết bị.
- Tình trạng xe: ảnh hưởng đến khả năng sinh tồn.
- Manh mối: giúp nhận diện và mở khóa nội dung.
- Thể trạng tài xế: ảnh hưởng đến khả năng xử lý tình huống.

## 5.3. Fear System — Hệ thống sợ hãi

Fear không chỉ là một thanh máu thứ hai. Nó ảnh hưởng đến cảm nhận của người chơi.

Khi mức sợ hãi tăng:

- Âm thanh môi trường có thể bị bóp méo.
- Hình ảnh có thể rung nhẹ.
- Nhịp thở nhân vật thay đổi.
- Tay lái có thể thiếu ổn định ở mức cao.
- Một số âm thanh hoặc hình ảnh có thể là ảo giác.

**Lưu ý:** Ảo giác không được tùy tiện biến bằng chứng thật thành sai. Người chơi phải có phương pháp kiểm tra lại thông tin, ví dụ sử dụng camera hoặc quan sát ở một góc khác.

## 5.4. Điều kiện thất bại

Game Over có thể xảy ra khi:

- Tài xế bị thực thể tấn công.
- Xe bị phá hủy hoặc mắc kẹt không thể thoát.
- Người chơi không còn tài nguyên để tiếp tục trong tình huống bắt buộc.
- Người chơi đưa ra lựa chọn sai trong một sự kiện có hậu quả nghiêm trọng.

Có thể bổ sung checkpoint theo ngày để tránh việc người chơi mất toàn bộ tiến trình chỉ vì một quyết định.

---

# 6. CỐT TRUYỆN VÀ TIẾN TRÌNH

## 6.1. Tiền đề

Người chơi chuyển đến Hollow Creek để làm tài xế taxi.

Ban đầu, đây chỉ là công việc kiếm sống tại một vùng quê ít khách.

Sau vài ca đêm, người chơi nhận ra một số hành khách có liên hệ với những người mất tích trong vùng. Các chuyến xe dẫn đến những địa điểm không tồn tại trên bản đồ. Một số người dân dường như biết chuyện nhưng không muốn nhắc đến.

Dần dần, người chơi phát hiện công việc lái taxi có liên quan đến một sự kiện đã xảy ra nhiều năm trước.

## 6.2. Cấu trúc chương

| Chương | Nội dung | Gameplay mới |
|---|---|---|
| 1. The Ordinary Shift | Làm quen nghề taxi | Lái xe, nhận cuốc |
| 2. The First Night | Cuộc gặp bất thường đầu tiên | Quan sát và nhận diện |
| 3. The Unlisted Passenger | Hành khách không có hồ sơ | Điều tra bằng chứng |
| 4. The Rules | Khám phá các nhóm thực thể | Sổ tay và lựa chọn |
| 5. Hollow Creek | Các tuyến đường bắt đầu thay đổi | Sự kiện động |
| 6. The Last Fare | Đối mặt bí mật chính | Kết thúc phân nhánh |

## 6.3. Kết thúc phân nhánh

### The Driver
Người chơi sống sót và rời khỏi Hollow Creek.

### The Keeper
Người chơi ở lại, tiếp tục làm tài xế và bảo vệ những người còn sống.

### The Lost
Người chơi bị mắc kẹt trong vùng quê, trở thành một phần của những câu chuyện kỳ lạ.

### The Last Passenger
Người chơi phát hiện sự thật về hành khách cuối cùng nhưng phải trả giá.

Các kết thúc được quyết định bởi hành vi tích lũy, những người đã giúp đỡ, những thực thể đã đối xử sai và các manh mối người chơi tìm được.

---

# 7. GIAO DIỆN VÀ ĐIỀU KHIỂN

## 7.1. Giao diện trong xe

| Thành phần | Chức năng |
|---|---|
| Speedometer | Tốc độ xe |
| Fuel Gauge | Nhiên liệu |
| Engine Indicator | Tình trạng động cơ |
| Phone | Nhận và quản lý cuốc xe |
| GPS | Bản đồ và tuyến đường |
| Rear-view Mirror | Quan sát phía sau |
| Dashcam | Ghi hình |
| Fear Indicator | Biểu thị trạng thái tinh thần |

Giao diện cần tối giản để người chơi vẫn tập trung vào việc lái xe.

## 7.2. Giao diện nhận diện

Khi người chơi dừng xe và gặp hành khách, có thể mở chế độ điều tra.

Giao diện gồm:

- Hình ảnh hành khách.
- Thông tin cuốc xe.
- Các dấu hiệu đã thu thập.
- Các câu hỏi có thể đặt.
- Sổ tay thực thể.
- Lựa chọn cuối cùng.

Không nên hiện trực tiếp dòng chữ "Đây là The Mimic". Game chỉ cung cấp bằng chứng; người chơi tự kết luận.

## 7.3. Điều khiển đề xuất trên PC

| Phím | Chức năng |
|---|---|
| W / S | Tăng tốc / phanh |
| A / D | Rẽ trái / phải |
| Space | Phanh tay |
| E | Tương tác |
| F | Bật / tắt đèn pin |
| C | Chuyển camera |
| R | Nhìn gương |
| Tab | Mở điện thoại |
| J | Mở sổ tay |
| Q | Chuyển chế độ điều tra |
| Esc | Tạm dừng |

Các phím có thể được tùy chỉnh trong Settings.

---

# 8. KẾ HOẠCH PROTOTYPE

## 8.1. Phạm vi Prototype 0.1

Mục tiêu là tạo một bản chơi thử khoảng 10–15 phút, có thể trải nghiệm được cả lái xe, nhận diện và hậu quả.

| Thành phần | Prototype cần có |
|---|---|
| Bản đồ | Một đoạn đường làng và một khu vực đón khách |
| Xe | Một chiếc taxi |
| Thời gian | Chuyển đổi ngày và đêm |
| Ban ngày | Một cuốc xe bình thường |
| Ban đêm | Hai tình huống gặp khách |
| Thực thể | The Lost và The Mimic |
| Điều tra | Gương, camera, đặt câu hỏi |
| Nhận diện | Đưa ra kết luận và lựa chọn |
| Hậu quả | Một trường hợp đúng và một trường hợp sai |
| UI | Điện thoại, GPS, sổ tay |
| Âm thanh | Động cơ, đường làng, gió, tiếng nói |

Với hai thực thể này, prototype đã có thể chứng minh được điểm đặc biệt của game:

- Một người trông đáng sợ nhưng cần giúp đỡ.
- Một người trông bình thường nhưng đang lừa người chơi.

## 8.2. Các giai đoạn phát triển

### Phase 1 — Driving Foundation

**Thời gian dự kiến: 3–5 ngày**

- Tạo trang chơi 2D chạy trong trình duyệt và khu vực thử nghiệm nhỏ.
- Tạo taxi 2D; trình bày POV cách điệu và minimap nhìn từ trên xuống.
- Điều khiển tăng tốc, phanh, rẽ.
- Camera/viewport theo dõi khu vực chơi.
- Tạo đường làng và va chạm.
- Kiểm tra cảm giác lái.

**Tiêu chí hoàn thành:** Người chơi có thể lái xe từ điểm A đến B, dừng xe và đón khách; POV/dashboard đồng bộ với trạng thái xe.

### Phase 2 — Taxi Simulator

**Thời gian dự kiến: 3–4 ngày**

- Hệ thống điện thoại nhận cuốc xe.
- Hệ thống điểm đón và điểm đến.
- NPC hành khách.
- Tiền thưởng.
- GPS đơn giản.
- Chu kỳ ngày đêm.

**Tiêu chí hoàn thành:** Người chơi hoàn thành được một cuốc xe ban ngày từ đầu đến cuối.

### Phase 3 — Entity Recognition

**Thời gian dự kiến: 5–7 ngày**

- Xây dựng The Lost.
- Xây dựng The Mimic.
- Hệ thống dấu hiệu.
- Gương chiếu hậu.
- Camera hành trình.
- Đặt câu hỏi.
- Sổ tay bằng chứng.
- Đưa ra quyết định.

**Tiêu chí hoàn thành:** Người chơi có thể phân biệt hai tình huống thông qua bằng chứng chứ không phải đoán ngẫu nhiên.

### Phase 4 — Survival and Consequences

**Thời gian dự kiến: 4–5 ngày**

- Hệ thống nguy hiểm.
- Hành vi thực thể.
- Xe hư hỏng.
- Hệ thống sợ hãi.
- Hành vi tấn công hoặc bỏ chạy.
- Kết quả sau khi nhận diện.

**Tiêu chí hoàn thành:** Một lựa chọn sai có thể làm thay đổi tình trạng xe, tài nguyên hoặc khả năng sống sót.

### Phase 5 — Horror Polish

**Thời gian dự kiến: 3–5 ngày**

- Ánh sáng ban đêm.
- Sương mù.
- Âm thanh môi trường.
- Hoạt ảnh hành khách.
- Hiệu ứng camera.
- Tối ưu hiệu năng.

**Tiêu chí hoàn thành:** Người chơi cảm nhận được sự khác biệt giữa ban ngày và ban đêm.

### Phase 6 — Playtest

**Thời gian dự kiến: 2–3 ngày**

- Cho người khác chơi thử.
- Kiểm tra độ khó nhận diện.
- Kiểm tra khả năng hiểu bằng chứng.
- Kiểm tra lỗi điều khiển và va chạm.
- Điều chỉnh hậu quả và thời gian.

**Tiêu chí hoàn thành:** Người chơi hiểu cách điều tra, nhưng vẫn phải suy nghĩ trước khi quyết định.

**Tổng thời gian ước lượng:** Khoảng 20–29 ngày làm việc cho prototype nhỏ, tùy kỹ năng, tài nguyên có sẵn và mức độ hoàn thiện đồ họa.

---

# 9. KIẾN TRÚC KỸ THUẬT

## 9.1. Công nghệ prototype

**JavaScript thuần + HTML/CSS trong trình duyệt; Canvas 2D cho POV tài xế cách điệu và minimap từ trên xuống.** Phạm vi này cho phép bắt đầu mà không cần Unity. Chưa thêm framework hay bước build. Trang HTML, blockout lái xe và kết nối dashboard CP1 đã có; hướng dẫn chạy nằm trong README.

## 9.2. Cấu trúc thư mục

```text
THE_LAST_FARE/
├── index.html
├── run.bat
├── Engine/
│   ├── Core/GameLoop.js
│   └── Input/KeyBoardInput.js
├── Game/
│   ├── main.js
│   ├── Vehicle/Taxi.js, VehicleState.js
│   └── World/RoadData.js, TaxiConfig.js, RoadCollision.js
├── UI/DriverView.js, Dashboard.js, styles/driver-view.css
└── Assets/                 tài nguyên (hiện chủ yếu là placeholder)
```

## 9.3. Thiết kế dữ liệu thực thể

Không nên viết riêng một đoạn code lớn cho từng con quái vật.

Hãy dùng dữ liệu để định nghĩa thực thể và code để điều khiển hành vi.

Ví dụ:

```js
const EntityType = Object.freeze({
  HOLLOW: "Hollow",
  LOST: "Lost",
  MIMIC: "Mimic",
  WANDERER: "Wanderer",
  PASSENGER: "Passenger",
});

const EntityDisposition = Object.freeze({
  FRIENDLY: "Friendly",
  NEUTRAL: "Neutral",
  HOSTILE: "Hostile",
  UNPREDICTABLE: "Unpredictable",
});

const entityData = {
  entityName: "",
  entityType: EntityType.LOST,
  disposition: EntityDisposition.NEUTRAL,
  dangerLevel: 0,
  evidenceTags: [],
  description: "",
};
```

Một thực thể cần có thêm trạng thái hành vi:

```js
const EntityState = Object.freeze({
  WAITING: "Waiting",
  APPROACHING: "Approaching",
  TALKING: "Talking",
  BOARDING: "Boarding",
  RIDING: "Riding",
  SUSPICIOUS: "Suspicious",
  ATTACKING: "Attacking",
  LEAVING: "Leaving",
});
```

Điểm quan trọng là `EntityType` và `EntityDisposition` phải tách riêng.

Ví dụ:

- The Lost + Friendly.
- The Lost + Unpredictable.
- The Mimic + Neutral.
- The Mimic + Hostile.

Nhờ đó, game có thể tạo ra nhiều tình huống khác nhau mà không cần tạo một loại thực thể mới cho mỗi tình huống.

## 9.4. Logic nhận diện cho Prototype

Mô hình:

**Quan sát → Bằng chứng → Suy luận → Quyết định → Kết quả.**

Cấu trúc bằng chứng:

```js
const evidence = {
  evidenceId: "",
  description: "", // Điều người chơi quan sát được, không phải kết luận danh tính.
  category: "",
  reliability: 0, // Giá trị dự kiến trong khoảng 0–1.
  isVerified: false,
};
```

Khi người chơi kiểm tra gương, hệ thống không nên trả về trực tiếp loại thực thể. Nó chỉ thêm bằng chứng vào danh sách.

Ví dụ:

```text
Evidence:
- Reflection mismatch
- Voice repetition
- Passenger profile mismatch
```

Sau đó người chơi tự chọn kết luận trong giao diện.

**Nguyên tắc kỹ thuật quan trọng:** Game có thể biết danh tính thật của NPC, nhưng không được đưa thông tin đó trực tiếp vào giao diện người chơi. Hệ thống nhận diện chỉ sử dụng những bằng chứng mà người chơi đã thu thập.

Điều này giúp tránh tình trạng game vô tình tiết lộ đáp án.

---

# 10. THIẾT KẾ KIỂM THỬ PROTOTYPE

## 10.1. Test Cases

| Test | Tình huống | Kết quả mong đợi |
|---|---|---|
| T01 | Hoàn thành cuốc xe ban ngày | Nhận tiền |
| T02 | Gặp The Lost | Có thể điều tra và giúp đỡ |
| T03 | Gặp The Mimic | Có dấu hiệu mâu thuẫn |
| T04 | Đón The Mimic nguy hiểm | Xuất hiện hậu quả |
| T05 | Từ chối The Lost | Có hậu quả phù hợp |
| T06 | Dùng camera | Thu thập bằng chứng |
| T07 | Kiểm tra gương | Nhận được thông tin quan sát |
| T08 | Hết nhiên liệu | Xe không thể tiếp tục |
| T09 | Fear tăng cao | Âm thanh và hình ảnh thay đổi |
| T10 | Kết thúc ca đêm | Báo cáo kết quả |

## 10.2. Các chỉ số cần theo dõi

- Tỷ lệ nhận diện đúng.
- Số lần người chơi sử dụng công cụ điều tra.
- Thời gian trung bình trước khi quyết định.
- Số lần người chơi từ chối nhầm thực thể vô hại.
- Số lần người chơi chấp nhận nhầm thực thể nguy hiểm.
- Số lần xe bị hỏng hoặc hết nhiên liệu.
- Tỷ lệ người chơi muốn tiếp tục sau lần gặp thực thể đầu tiên.

Nếu người chơi đoán đúng chỉ bằng cách nhìn ngoại hình thì hệ thống nhận diện chưa đủ sâu.

Nếu người chơi thường xuyên không thể phân biệt vì thiếu thông tin thì hệ thống cũng chưa tốt.

Mục tiêu là tạo ra sự không chắc chắn có căn cứ, chứ không phải sự ngẫu nhiên vô lý.

---

# 11. NHỮNG TÍNH NĂNG CHƯA NÊN LÀM

Để tránh prototype bị quá tải, tạm thời chưa triển khai:

| Tính năng | Lý do hoãn |
|---|---|
| Multiplayer | Không cần thiết với gameplay cốt lõi |
| Bản đồ thế giới mở lớn | Tốn thời gian xây dựng |
| 5 nhóm thực thể đầy đủ | Cần kiểm chứng hai nhóm trước |
| Hệ thống AI học máy | Không cần ML để tạo hành vi NPC ban đầu |
| Nhiều loại xe | Một chiếc taxi là đủ |
| Cốt truyện phân nhánh lớn | Chưa cần trước khi gameplay ổn định |
| Hệ thống kinh tế phức tạp | Có thể dùng tiền và vài loại tài nguyên |
| Thời tiết động phức tạp | Chỉ cần sương mù và mưa đơn giản |

**Đặc biệt:** Không cần dùng AI/LLM để điều khiển hành vi thực thể trong phiên bản đầu.

Có thể sử dụng:

- State Machine.
- Plain JavaScript objects cho dữ liệu cấu hình.
- Event System.
- Rule-based Behavior.

Chúng dễ kiểm soát, kiểm thử và cân bằng hơn.

---

# 12. ĐỊNH NGHĨA THÀNH CÔNG CỦA PROTOTYPE

Prototype được xem là thành công khi:

- Người chơi lái được taxi trên một tuyến đường nông thôn.
- Người chơi hoàn thành một chuyến taxi ban ngày.
- Người chơi gặp được hai loại hành khách ban đêm có hành vi khác nhau.
- Người chơi có ít nhất ba cách thu thập bằng chứng.
- Người chơi có thể tự đưa ra kết luận thay vì game tự hiện đáp án.
- Nhận diện sai tạo ra hậu quả nhìn thấy được.
- Người chơi hiểu rằng không phải mọi thực thể đều nguy hiểm.

## 12.1. Checklist phát triển

- [ ] Tạo entry point HTML và màn chơi 2D đầu tiên.
- [ ] Tạo bản đồ đường quê nhỏ.
- [ ] Làm xe taxi có thể điều khiển.
- [ ] Làm hệ thống nhận cuốc xe.
- [ ] Làm chu kỳ ngày đêm.
- [ ] Tạo The Lost và The Mimic.
- [ ] Làm hệ thống điều tra.
- [ ] Làm hệ thống nhận diện và hậu quả.
- [ ] Hoàn thiện âm thanh và kiểm thử.

---

# 13. KẾT LUẬN

THE LAST FARE nên được phát triển theo hướng:

**Driving Simulator kết hợp Psychological Horror và Decision-based Survival.**

Điểm khác biệt không nằm ở việc tạo ra những con quái vật đáng sợ nhất, mà nằm ở việc khiến người chơi phải tự hỏi:

- Người đang đứng trước xe mình thực sự là ai?
- Dấu hiệu mình nhìn thấy có đáng tin không?
- Nếu từ chối họ, liệu mình có đang bỏ mặc một người cần giúp đỡ?
- Nếu đón họ lên xe, liệu mình có còn sống để về nhà?

**Mục tiêu quan trọng nhất của Prototype:** Tạo được một tình huống mà người chơi thực sự phân vân giữa việc mở cửa xe và bỏ chạy.

Khi tạo được cảm giác đó, chúng ta đã chứng minh được gameplay cốt lõi của THE LAST FARE.

---

**END OF DOCUMENT — THE LAST FARE GDD v1.0**
