---
title: 'Cách Khắc Phục Lỗi Cụm Gia Nhiệt Heater & Cảm Biến Nhiệt Đầu In Ricoh Gen5'
description: 'Hướng dẫn chẩn đoán và xử lý lỗi cụm gia nhiệt Heater, cảm biến nhiệt Thermistor đầu in Ricoh Gen5 báo sai nhiệt độ, không nóng mực hoặc ngắt in đột ngột.'
date: '2026-11-15'
author: 'Lưu Trọng Tâm - Kỹ Sư Trưởng VNPIS Lab'
category: 'Chẩn Đoán Điện Tử & Mạch Piezo'
printhead: 'Ricoh'
image: '/images/printheads/ricoh-gen5-gen6-recovery-vnpis-lab.jpg'
canonical: 'https://www.cuuhodauin.com/kien-thuc/khac-phuc-loi-heater-cam-bien-nhiet-ricoh-gen5'
status: 'published'
draft: false
---

![Kiểm tra cụm gia nhiệt Heater và cảm biến nhiệt đầu in Ricoh Gen5](/images/printheads/ricoh-gen5-gen6-recovery-vnpis-lab.jpg)

Trên dòng đầu in **Ricoh Gen5 (MH5420 / MH5440)**, độ nhớt mực UV thay đổi cực mạnh theo nhiệt độ. Nếu mực UV nguội xuống 25°C, độ nhớt có thể tăng vọt từ 11 mPa·s lên hơn 22 mPa·s, khiến đầu in lập tức **đứt tia hàng loạt dù lỗ phun không hề bị nghẹt**. Do đó, khi máy báo lỗi nhiệt độ (Heater Error / Temp Sensor Error), xưởng cần chẩn đoán chính xác ngay lập tức.

## 1. Các Biểu Hiện Thường Gặp Của Lỗi Nhiệt Độ Ricoh Gen5

- Phần mềm điều khiển máy in hiển thị nhiệt độ đầu in bất thường: **0°C, -10°C, 99°C hoặc 120°C** ngay khi vừa bật máy.
- Đầu in không tăng nhiệt lên mức cài đặt (42°C–45°C) dù đã chờ hơn 15 phút.
- Đầu in nóng bất thường vượt 55°C gây sôi mực, tạo bọt khí và làm máy tự ngắt bảo vệ.
- Bản in buổi sáng (khi trời lạnh) bị đứt tia liên tục nhưng đến trưa nóng lại đỡ hơn — dấu hiệu thanh gia nhiệt Heater yếu hoặc đứt mạch.

## 2. Bảng Thông Số Đo Kiểm Chuẩn Cụm Heater & Thermistor Ricoh Gen5

Kỹ thuật viên có thể tháo cáp nguồn nhiệt (2 chân Heater và 2 chân Thermistor) ra khỏi bo mạch xe đầu in (Headboard) và dùng đồng hồ vạn năng đo trực tiếp:

| Thành Phần Đo Kiểm | Trị Số Chuẩn (Ở 25°C) | Dấu Hiệu Hỏng Hóc |
| :--- | :--- | :--- |
| **Cảm biến nhiệt (Thermistor NTC)** | **8.5 kΩ – 11.5 kΩ** (chuẩn ~10 kΩ @ 25°C) | Hở mạch (OL) → Báo nhiệt âm/0°C; Chập (0 Ω) → Báo quá nhiệt >99°C |
| **Thanh gia nhiệt (Internal Heater)** | **~24 Ω – 36 Ω** (tùy phiên bản 24V) | Hở mạch (OL) → Không nóng; Chạm vỏ → Gây cháy cầu chì trên Headboard |
| **Cách điện ra vỏ thép đầu in** | **> 10 MΩ (vô cực)** | Có trị số thấp → Rò mực/dung môi vào buồng điện, tuyệt đối không cấp nguồn |

## 3. Phân Biệt Lỗi Do Đầu In Hay Do Bo Mạch Headboard

Một sai lầm tốn kém là vội vàng thay đầu in mới 50 triệu trong khi nguyên nhân chỉ nằm ở bo mạch Headboard hoặc đứt ngầm dây cáp:
1. **Thử hoán đổi cáp nhiệt (Swap Test):** Tắt nguồn hoàn toàn, xả tĩnh điện, đổi giắc cắm Heater/Thermistor của đầu in báo lỗi sang cổng của một đầu in đang hoạt động tốt trên Headboard.
2. **Đọc kết quả:**
   - Nếu lỗi **di chuyển theo đầu in** → Hỏng nằm trên cụm Heater/Thermistor hoặc dây dẫn gắn liền thân đầu Ricoh Gen5.
   - Nếu lỗi **giữ nguyên tại cổng cũ trên bo mạch** → Hỏng chip điều khiển nhiệt/MOSFET trên Headboard (chỉ cần sửa hoặc thay Headboard, đầu in vẫn bình thường).

## 4. Xử Lý Tại VNPIS Lab Khi Cụm Heater / Cảm Biến Nhiệt Ricoh Gen5 Hỏng

Tại **VNPIS Lab**, kỹ sư xử lý dứt điểm các sự cố nhiệt độ cho đầu in Ricoh Gen5 mà không cần thay cả cụm đầu mới:
- Kiểm tra bằng máy đo trở kháng chuyên dụng và kính hiển vi xác định vị trí đứt dây, oxy hóa chân giắc do dung môi UV nhỏ giọt.
- Phục hồi/thay thế cảm biến nhiệt chuẩn đường đặc tuyến NTC gốc và bọc keo epoxy chịu nhiệt kháng dung môi.
- Kết hợp súc rửa siêu âm làm sạch cặn mực đóng bám do thời gian đầu in chạy thiếu nhiệt trước đó.

Xem thêm [Quy trình 5 bước cứu hộ đầu in Ricoh Gen5](/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5) hoặc gửi yêu cầu kiểm tra tại trang [Dịch vụ cứu hộ đầu in Ricoh Gen5 / Gen6](/dich-vu/cuu-ho-dau-in-ricoh-gen5-gen6).
