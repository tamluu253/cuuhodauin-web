export interface PrintheadService {
  slug: string;
  shortName: string;
  printheadKey: string; // matches ArticleMetadata.printhead
  badge: string;
  badgeClass: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroSummary: string;
  models: string[];
  recoveryRate: string;
  turnaround: string;
  priceRange: string;
  newHeadCost: string;
  savingsNote: string;
  image: string;
  specs: { label: string; value: string }[];
  commonIssues: { title: string; cause: string; solution: string }[];
  labChecklist: string[];
  faqs: { q: string; a: string }[];
}

export const PRINTHEAD_SERVICES: PrintheadService[] = [
  {
    slug: "cuu-ho-dau-in-ricoh-gen5-gen6",
    shortName: "Ricoh Gen5 / Gen6 / GH2220",
    printheadKey: "Ricoh",
    badge: "Ricoh UV Printhead",
    badgeClass: "bg-blue-100 text-blue-800",
    h1: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Ricoh Gen5 / Gen6 / GH2220",
    metaTitle: "Cứu Hộ Đầu In Ricoh Gen5, Gen6 (MH5420 / MH5320) – No Cure No Pay",
    metaDescription:
      "Chuyên cứu hộ, phục hồi 95%–98% tia in đầu Ricoh Gen5 (MH5420/MH5440), Ricoh Gen6 (MH5320/MH5340), GH2220 nghẹt mực UV khô. Soi Nozzle 4K, đo Piezo, cam kết No Cure - No Pay.",
    keywords: [
      "cứu hộ đầu in ricoh gen5",
      "phục hồi đầu in ricoh gen6",
      "sửa đầu in ricoh mh5420",
      "sửa đầu in ricoh mh5320",
      "đầu in ricoh gen5 bị nghẹt mực uv",
      "súc rửa đầu in ricoh",
      "phục hồi đầu in gh2220",
    ],
    heroSummary:
      "Khôi phục 95%–98% vòi phun cho các dòng đầu in công nghiệp Ricoh Gen5 (MH5420/MH5440), Gen6 (MH5320/MH5340) và GH2220 bị tắc mực UV đóng rắn, lệch tia hoặc mất kênh. Tiết kiệm 75%–85% chi phí so với mua đầu mới 45–65 triệu đồng.",
    models: ["Ricoh Gen5 MH5420", "Ricoh Gen5 MH5440", "Ricoh Gen6 MH5320", "Ricoh Gen6 MH5340", "Ricoh GH2220"],
    recoveryRate: "95% – 98%",
    turnaround: "24 – 48 giờ (có gói hỏa tốc trong ngày)",
    priceRange: "3.500.000đ – 7.500.000đ",
    newHeadCost: "42.000.000đ – 68.000.000đ",
    savingsNote: "Tiết kiệm 35 – 60 triệu đồng / đầu in",
    image: "/images/printheads/ricoh-gen5-gen6-recovery-vnpis-lab.jpg",
    specs: [
      { label: "Mã đầu in hỗ trợ", value: "MH5420 / MH5440 (Gen5), MH5320 / MH5340 (Gen6), GH2220" },
      { label: "Số lượng vòi phun (Nozzles)", value: "1.280 nozzles (4 hàng × 320 vòi) / 384 nozzles (GH2220)" },
      { label: "Thể tích giọt mực (Drop Volume)", value: "7–35 pL (Gen5) | 5–15 pL (Gen6) | 3–21 pL (GH2220)" },
      { label: "Nhiệt độ gia nhiệt hoạt động", value: "40°C – 45°C (tích hợp cụm Heater & Thermistor)" },
      { label: "Tần số sóng siêu âm súc rửa", value: "Tần số kép 28kHz / 40kHz kết hợp vi tuần hoàn áp âm" },
      { label: "Chính sách nghiệm thu", value: "Video soi Nozzle 4K + Bắn test Waterfall + No Cure - No Pay" },
    ],
    commonIssues: [
      {
        title: "Nghẹt mực UV đóng rắn do phản xạ ánh sáng đèn LED UV",
        cause:
          "Ánh sáng UV phản xạ ngược từ vật liệu bóng (mica, kính, kim loại, màng BOPP) làm mực polyme hóa ngay miệng lỗ phun 20–25 µm.",
        solution:
          "Ngâm hòa tan liên kết polyme bằng dung môi chuyên biệt VNPIS UV-Flush gia nhiệt 45°C, kết hợp sục siêu âm xung mềm 40kHz bóc tách cặn cứng mà không làm bong lớp phủ chống dính (anti-wetting coating).",
      },
      {
        title: "Đứt tia từng mảng, xước hạt mực trắng (White Ink Sedimentation)",
        cause:
          "Hạt sắc tố Titan Dioxide (TiO2) trong mực trắng UV có tỷ trọng nặng dễ lắng tụ trong khoang lọc nội bộ và buồng áp lực của đầu Ricoh Gen5/Gen6.",
        solution:
          "Đảo chiều tuần hoàn áp suất âm (Reverse Micro-Circulation) đẩy ngược cặn TiO2 ra khỏi lưới lọc bên trong thân thép không gỉ, khôi phục 100% lưu lượng mực trắng.",
      },
      {
        title: "Lệch tia (Deflected Nozzles) & phun sương (Misting)",
        cause:
          "Mảng bám cặn mực bán khô bám lệch một bên vành lỗ nozzle hoặc điện áp Drive Voltage / Heater sai lệch khiến độ nhớt mực vượt quá 12 mPa·s.",
        solution:
          "Soi hiển vi 4K phóng đại 1000x làm sạch viền miệng lỗ phun, kiểm tra cảm biến nhiệt Thermistor (10kΩ @ 25°C) và test bắn giọt đạn xung Waterfall xác nhận tia thẳng tuyệt đối.",
      },
    ],
    labChecklist: [
      "Đo điện trở từng hàng Piezo & kiểm tra cảm biến nhiệt Heater / Thermistor loại trừ chập bo mạch.",
      "Soi hiển vi 4K toàn bộ 4 hàng × 320 lỗ phun, ghi nhận tỷ lệ thông tia đầu vào.",
      "Sục rửa vi tuần hoàn áp âm đa chu kỳ với dung dịch VNPIS UV-Flush gia nhiệt 45°C.",
      "Siêu âm tần số kép 28kHz/40kHz kiểm soát biên độ tránh nứt màng thạch anh Piezo.",
      "Bắn test xung Waterfall thực tế trên dàn test chuyên dụng Ricoh, quay video 4K nghiệm thu và gắn tem QR.",
    ],
    faqs: [
      {
        q: "Đầu in Ricoh Gen5 bị nghẹt mực UV khô cứng để lâu vài tháng có cứu được không?",
        a: "Có. Với kết cấu thân thép không gỉ toàn phần của Ricoh Gen5/Gen6, nếu màng Piezo và bo mạch IC chưa bị chập điện, VNPIS Lab vẫn có thể ngâm phá liên kết mực UV đóng rắn và phục hồi đạt 90%–98% số tia trong 24–48 giờ.",
      },
      {
        q: "Đầu in Ricoh Gen5 bị lỗi cảm biến nhiệt (Heater Error) có sửa được không?",
        a: "Kỹ sư VNPIS Lab đo kiểm trực tiếp trở kháng thanh gia nhiệt và cảm biến Thermistor. Các lỗi đứt dây cáp Heater hoặc sai trị số cảm biến nhiệt đều được xử lý chuẩn xác trước khi bàn giao.",
      },
      {
        q: "Chi phí cứu hộ đầu in Ricoh Gen5 / Gen6 là bao nhiêu và bảo hành thế nào?",
        a: "Chi phí phục hồi dao động từ 3,5 đến 7,5 triệu đồng tùy dòng Gen5/Gen6 và mức độ tắc (tiết kiệm 80% so với mua đầu mới). Áp dụng 100% chính sách No Cure - No Pay: không thông tia đạt chuẩn nghiệm thu, hoàn toàn không thu phí.",
      },
    ],
  },
  {
    slug: "cuu-ho-dau-in-kyocera-kj4a-kj4b",
    shortName: "Kyocera KJ4A / KJ4B / KJ4C",
    printheadKey: "Kyocera",
    badge: "Kyocera High-Speed",
    badgeClass: "bg-purple-100 text-purple-800",
    h1: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Kyocera KJ4A / KJ4B / KJ4C",
    metaTitle: "Cứu Hộ Đầu In Kyocera KJ4A, KJ4B Single Pass – Phục Hồi 95% Tia",
    metaDescription:
      "Cứu hộ đầu in tốc độ cao Kyocera KJ4A (mực UV), KJ4B (mực nước/vải), KJ4C bị đứt tia, mất kênh, nghẹt mực Single Pass. Đo kiểm trở kháng Piezo, No Cure - No Pay tại VNPIS Lab.",
    keywords: [
      "cứu hộ đầu in kyocera kj4a",
      "phục hồi đầu in kyocera kj4b",
      "sửa đầu in kyocera đứt tia",
      "súc rửa đầu in kyocera single pass",
      "đầu in kyocera mất kênh",
      "bảo trì đầu in kyocera kj4a",
    ],
    heroSummary:
      "Giải pháp cứu hộ chuyên biệt cho siêu đầu in công nghiệp Kyocera KJ4A (UV), KJ4B (mực nước/in vải/bao bì) và KJ4C (gốm sứ) sở hữu 2.656 vòi phun mật độ 600 dpi. Tiết kiệm 65–110 triệu đồng cho nhà máy in Single Pass & VDP.",
    models: ["Kyocera KJ4A-TA / RH / AA", "Kyocera KJ4B-QA / YH / 0300", "Kyocera KJ4C-0360", "Kyocera KJ4B-EX600"],
    recoveryRate: "92% – 96%",
    turnaround: "24 – 72 giờ",
    priceRange: "6.500.000đ – 12.000.000đ",
    newHeadCost: "85.000.000đ – 145.000.000đ",
    savingsNote: "Tiết kiệm 75 – 130 triệu đồng / đầu in",
    image: "/images/printheads/kyocera-kj4a-single-pass-restoration.jpg",
    specs: [
      { label: "Mã đầu in hỗ trợ", value: "Kyocera KJ4A (UV), KJ4B (Water-based / Sublimation), KJ4C" },
      { label: "Số lượng vòi phun (Nozzles)", value: "2.656 nozzles (bề rộng in 108.25 mm)" },
      { label: "Độ phân giải vật lý", value: "600 × 600 dpi (Native Resolution)" },
      { label: "Tần số đánh lửa tối đa", value: "30 kHz – 64 kHz (tốc độ dây chuyền đến 150 m/phút)" },
      { label: "Cấu trúc màng rung", value: "Monolithic Piezo Actuator nguyên khối siêu nhạy áp lực" },
      { label: "Chính sách nghiệm thu", value: "Báo cáo soi 4K + Test Waterfall + Cam kết No Cure - No Pay" },
    ],
    commonIssues: [
      {
        title: "Đứt tia rải rác hoặc sọc trắng cố định khi in dữ liệu biến đổi VDP / Single Pass",
        cause:
          "Bụi giấy carton, xơ vải hoặc hạt cặn mực khô bám vào mặt Nozzle dài 108 mm, gây tắc cụm vòi phun và làm mã QR/Barcode không đọc được.",
        solution:
          "Gá lắp đầu in Kyocera lên bộ khung chuyên dụng VNPIS, chạy chu trình thẩm thấu ngược áp suất thấp chuẩn xác (< 15 kPa) tránh hoàn toàn nguy cơ bong keo dán màng Piezo nguyên khối.",
      },
      {
        title: "Đóng kết tinh muối / cặn mực phân tán trong đầu Kyocera KJ4B mực nước",
        cause:
          "Dừng máy in vải hoặc in bao bì carton qua kỳ nghỉ lễ mà không xả dung dịch giữ ẩm chuẩn, khiến mực gốc nước kết tinh trong ống mao dẫn.",
        solution:
          "Sục rửa luân phiên dung môi hòa tan muối mực gốc nước trung tính (pH 7.0–7.5) kết hợp siêu âm xung ngắn ở 40°C để giải phóng hoàn toàn tinh thể đóng cặn.",
      },
      {
        title: "Lọt khí (Air Entrapment) & mất áp suất âm buồng mực",
        cause:
          "Gioăng cao su cổng cấp mực lão hóa hoặc lọc mực 5 µm bị nghẹt gây sụt áp âm đột ngột khi chạy tốc độ cao.",
        solution:
          "Kiểm tra kín khí buồng mực, thay gioăng Viton kháng dung môi và khử bọt khí bằng hệ thống tuần hoàn degassing phòng Lab.",
      },
    ],
    labChecklist: [
      "Kiểm tra ngoại quan mặt bích 108 mm dưới kính hiển vi 4K tìm vết xước giấy/phôi va quẹt.",
      "Đo kiểm cách điện và trở kháng khối mạch điều khiển Driver IC của Kyocera.",
      "Gá kẹp trên bộ Jig Kyocera chuyên dụng, tuyệt đối không dùng xi-lanh đẩy tay gây rách màng.",
      "Chạy tuần hoàn hóa chất tương thích riêng cho hệ mực UV (KJ4A) hoặc mực nước/chuyển nhiệt (KJ4B).",
      "Kiểm định xả Waterfall đều 2.656 tia, đóng gói hút ẩm chống sốc kèm mã QR nghiệm thu.",
    ],
    faqs: [
      {
        q: "Tại sao tuyệt đối không được dùng xi-lanh bơm tay súc đầu in Kyocera KJ4A / KJ4B?",
        a: "Đầu in Kyocera sử dụng tấm thạch anh áp điện nguyên khối (Monolithic Piezo) rất mỏng trải dài 108 mm. Lực bơm xi-lanh tay dễ vượt quá 40–50 kPa làm bong keo nội bộ hoặc nứt vách kênh dẫn mực vĩnh viễn. VNPIS Lab sử dụng bơm vi tuần hoàn điều khiển áp suất kỹ thuật số dưới 15 kPa đảm bảo an toàn tuyệt đối.",
      },
      {
        q: "Một đầu in Kyocera KJ4A giá hơn 100 triệu bị nghẹt 30% tia có cứu lại chạy Single Pass được không?",
        a: "Có. Thực tế nhiều case study tại VNPIS Lab đã phục hồi đầu Kyocera KJ4A nghẹt 30%–50% tia trở lại đạt 95%–98% tia thông đều, giúp nhà máy tiếp tục vận hành in mã biến đổi VDP/carton mà tiết kiệm hơn 80 triệu đồng.",
      },
    ],
  },
  {
    slug: "cuu-ho-dau-in-konica-1024i",
    shortName: "Konica Minolta KM1024i / KM512i",
    printheadKey: "Konica",
    badge: "Konica Minolta",
    badgeClass: "bg-indigo-100 text-indigo-800",
    h1: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Konica Minolta 1024i / 1024 / 512i",
    metaTitle: "Cứu Hộ Đầu In Konica 1024i, 512i (SHE / MHE / LHE) – VNPIS Lab",
    metaDescription:
      "Chuyên phục hồi đầu in Konica Minolta KM1024i (6pl/13pl/30pl), KM1024, KM512i và Seiko SPT bị đứt tia, mất áp, tắc mực dầu/UV. Tỷ lệ cứu hộ 96%, No Cure - No Pay.",
    keywords: [
      "cứu hộ đầu in konica 1024i",
      "phục hồi đầu in konica 512i",
      "sửa đầu in konica minolta",
      "đầu in konica 1024i bị đứt tia",
      "ngâm rửa đầu in konica 1024",
      "phục hồi đầu in seiko spt 510",
    ],
    heroSummary:
      "Khôi phục hiệu suất phun đạt 95%–98% cho các dòng đầu in Konica Minolta KM1024i (SHE 6pL, MHE 13pL, LHE 30pL), KM1024, KM512i và Seiko SPT 510/1020 chuyên dụng cho máy in UV phẳng, in bạt Hiflex tốc độ cao và in gạch men.",
    models: ["Konica KM1024i SHE (6pL)", "Konica KM1024i MHE (13pL)", "Konica KM1024i LHE / MAE", "Konica KM512i / KM512", "Seiko SPT 510 / 1020"],
    recoveryRate: "94% – 96%",
    turnaround: "24 – 48 giờ",
    priceRange: "2.800.000đ – 5.500.000đ",
    newHeadCost: "24.000.000đ – 42.000.000đ",
    savingsNote: "Tiết kiệm 20 – 36 triệu đồng / đầu in",
    image: "/images/printheads/epson-i3200-precisioncore-microtfp-cleaning.jpg",
    specs: [
      { label: "Mã đầu in hỗ trợ", value: "KM1024i (SHE/MHE/LHE/MAE), KM1024, KM512i, KM1800i, Seiko SPT" },
      { label: "Số lượng vòi phun (Nozzles)", value: "1.024 nozzles (KM1024i) | 512 nozzles (KM512i)" },
      { label: "Công nghệ đánh lửa", value: "Independent Drive Piezo (tất cả 1.024 vòi đánh lửa độc lập)" },
      { label: "Hệ mực tương thích", value: "Mực UV LED, mực Solvent (bạt Hiflex), mực Oil/Ceramic" },
      { label: "Tần số đánh lửa tối đa", value: "45 kHz (KM1024i SHE 6pL)" },
      { label: "Chính sách nghiệm thu", value: "Soi Nozzle 4K + Test Waterfall + Cam kết No Cure - No Pay" },
    ],
    commonIssues: [
      {
        title: "Đứt tia khi chạy tốc độ cao (High-Frequency Dropout) & mất áp buồng mực",
        cause:
          "Cặn mực Solvent hoặc UV tích tụ bán phần trong khoang gia nhiệt nội bộ làm giảm tiết diện dòng chảy, đầu in vẫn phun lúc test chậm nhưng mất tia khi chạy nhanh.",
        solution:
          "Sục rửa tuần hoàn gia nhiệt 45°C kết hợp sóng siêu âm kép 28kHz/40kHz làm sạch triệt để khoang gia nhiệt bên trong, phục hồi áp suất hồi mực chuẩn.",
      },
      {
        title: "Bám màng mực dầu / nhựa bám dày trên mặt bích Nozzle",
        cause:
          "Mực Solvent bay hơi nhanh tạo lớp màng dẻo phủ lên mặt béc khi vận hành trong xưởng nóng, ít vệ sinh cuối ngày.",
        solution:
          "Ngâm làm mềm màng mực bằng dung dịch VNPIS Solvent-Flush công thức không ăn mòn keo liên kết mặt bích Konica, kết hợp vệ sinh vi mô dưới kính hiển vi.",
      },
      {
        title: "Lệch giọt, bản in bạt/UV bị xước sọc ngang",
        cause:
          "Lỗ phun 6pL trên dòng KM1024i SHE cực nhỏ, chỉ cần hạt cặn 2–3 µm bám ở mép lỗ sẽ bẻ lệch góc bay của giọt mực.",
        solution:
          "Sục rửa đẩy ngược áp lực chuẩn kết hợp test xung Waterfall để căn chỉnh và xác nhận 100% tia bay thẳng đồng đều.",
      },
    ],
    labChecklist: [
      "Kiểm tra bo mạch điều khiển & trở kháng các khối Piezo độc lập trên KM1024i / KM512i.",
      "Soi hiển vi 4K đánh giá tình trạng lớp phủ mặt bích và tỷ lệ lỗ phun bị nghẹt.",
      "Ngâm hóa chất đặc trị (UV-Flush hoặc Solvent-Flush) theo đúng hệ mực xưởng đang sử dụng.",
      "Chạy tuần hoàn áp âm gia nhiệt 45°C + siêu âm 28kHz/40kHz nhiều chu kỳ đánh tan cặn lõi.",
      "Bắn test Waterfall, quay video nghiệm thu 4K và hướng dẫn kỹ thuật viên xưởng cài lại áp suất âm chuẩn.",
    ],
    faqs: [
      {
        q: "Đầu Konica 1024i SHE 6pL bị đứt hơn 40% tia mực UV có phục hồi được không?",
        a: "Hoàn toàn có thể. Thực tế tại VNPIS Lab, các ca Konica 1024i đứt 40%–60% tia do nghẹt mực UV khô (chưa cháy IC) đều đạt tỷ lệ phục hồi 92%–96%, giúp xưởng in tiếp tục vận hành ổn định thêm 1–2 năm.",
      },
      {
        q: "Ngâm rửa đầu Konica 1024i có làm bong mặt bích không?",
        a: "Không, nếu dùng đúng dung môi trung tính chuyên dụng VNPIS Flush và kiểm soát nhiệt độ không quá 45°C. Tuyệt đối tránh dùng Acetone hoặc dung môi tẩy rửa mạnh không rõ nguồn gốc vì sẽ ăn mòn keo dán mặt bích Konica.",
      },
    ],
  },
  {
    slug: "cuu-ho-dau-in-epson-i3200-dx5",
    shortName: "Epson I3200 / DX5 / DX7 / XP600",
    printheadKey: "Epson",
    badge: "Epson MicroPiezo",
    badgeClass: "bg-emerald-100 text-emerald-800",
    h1: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Epson I3200 / DX5 / DX7 / XP600",
    metaTitle: "Cứu Hộ Đầu In Epson I3200 (A1/E1/U1), DX5, XP600 – Phục Hồi 92%+",
    metaDescription:
      "Cứu hộ, thông tắc đầu in Epson I3200-A1/E1/U1, DX5, DX7, XP600, TX800 cho máy in DTF, chuyển nhiệt, Eco-Solvent, UV DTF. Chẩn đoán thông kênh, đo Piezo, No Cure - No Pay.",
    keywords: [
      "cứu hộ đầu in epson i3200",
      "phục hồi đầu in epson i3200",
      "sửa đầu in epson dx5",
      "thông nghẹt đầu in xp600",
      "đầu in i3200 bị nghẹt mực trắng dtf",
      "đầu in epson i3200 bị thông kênh",
    ],
    heroSummary:
      "Chuyên trị lỗi nghẹt mực trắng DTF, đóng cặn mực chuyển nhiệt/Eco-Solvent/UV DTF và lệch tia trên các dòng đầu in PrecisionCore Epson I3200 (A1, E1, U1), DX5, DX7, XP600 (FA09050) và TX800.",
    models: ["Epson I3200-A1 (Nước / DTF)", "Epson I3200-E1 (Eco-Solvent)", "Epson I3200-U1 (UV / UV DTF)", "Epson DX5 / DX7", "Epson XP600 / TX800"],
    recoveryRate: "90% – 94%",
    turnaround: "24 – 48 giờ",
    priceRange: "1.200.000đ – 3.500.000đ",
    newHeadCost: "8.500.000đ – 28.000.000đ",
    savingsNote: "Tiết kiệm 70% – 85% chi phí thay đầu mới",
    image: "/images/printheads/epson-i3200-precisioncore-microtfp-cleaning.jpg",
    specs: [
      { label: "Mã đầu in hỗ trợ", value: "I3200-A1 / E1 / U1, S3200, DX5, DX7, XP600 (FA09050), TX800" },
      { label: "Số lượng vòi phun (Nozzles)", value: "3.200 nozzles (8 hàng × 400 vòi trên I3200) | 1.440 nozzles (DX5)" },
      { label: "Công nghệ chip phun", value: "PrecisionCore MicroTFP (vách ngăn silicon siêu mỏng)" },
      { label: "Hệ mực thường gặp sự cố", value: "Mực trắng DTF (TiO2), Mực chuyển nhiệt, Eco-Solvent, UV DTF" },
      { label: "Ngưỡng áp lực sục an toàn", value: "Áp suất vi mô < 10 kPa (tuyệt đối chống rách vách thông kênh)" },
      { label: "Chính sách nghiệm thu", value: "Soi Nozzle 4K + Video test tia thực tế + No Cure - No Pay" },
    ],
    commonIssues: [
      {
        title: "Tắc nặng kênh mực trắng DTF trên Epson I3200-A1 / XP600",
        cause:
          "Mực trắng DTF chứa hàm lượng bột Titan Dioxide cao, dễ vón cục trong damper và buồng chip MicroTFP chỉ sau 2–3 ngày dừng máy không khuấy tuần hoàn.",
        solution:
          "Rã cặn TiO2 bằng dung dịch thủy phân đặc trị cho mực DTF ở nhiệt độ 40°C kết hợp sục vi tuần hoàn áp suất thấp cực êm, mở thông lại toàn bộ 400 vòi/kênh mà không tổn thương màng ngăn.",
      },
      {
        title: "Xước tia, mất tia rải rác do khô mực Eco-Solvent / UV DTF (I3200-E1 / U1)",
        cause:
          "Capping station hở gioăng không hút kín khi đậu đầu in qua đêm khiến mặt béc khô nhanh.",
        solution:
          "Ngâm hòa tan cặn mực trên mặt bích bằng dung môi tương thích chuẩn E1/U1, sục siêu âm tần số cao 40kHz cường độ nhẹ làm sạch lỗ phun 2.5–3.8 pL.",
      },
      {
        title: "Phân biệt chính xác nghẹt tia với rách vách thông kênh (Cross-Contamination)",
        cause:
          "Thợ in dùng xi-lanh đẩy quá mạnh tay làm rách vách ngăn keo mỏng giữa 2 kênh màu liền kề trên chip Epson MicroTFP.",
        solution:
          "Kiểm tra áp suất cách ly từng kênh màu ngay ở Bước 1. Nếu phát hiện rách vách vật lý (không thể phục hồi), VNPIS Lab báo trung thực ngay lập tức và miễn phí 100% kiểm tra.",
      },
    ],
    labChecklist: [
      "Kiểm tra chân cáp FFC tránh oxy hóa, đo kiểm mạch chống chập mainboard trước khi thao tác.",
      "Test cách ly áp suất vi mô giữa 8 kênh màu loại trừ lỗi rách vách thông kênh.",
      "Soi hiển vi 4K bề mặt màng MicroTFP tìm cặn mực khô hoặc vết xước do cọ đầu in vào màng PET.",
      "Sục rửa tuần hoàn dung môi chuyên biệt theo đúng mã A1 (DTF/nước), E1 (dầu), U1 (UV).",
      "Xả kiểm định từng kênh màu, quay video test tia 4K và gửi hướng dẫn bảo trì Cap-top / Wiper.",
    ],
    faqs: [
      {
        q: "Đầu in Epson I3200 bị thông kênh (lẫn màu giữa 2 kênh) có cứu được không?",
        a: "Cần phân biệt 2 nguyên nhân: nếu lẫn màu do Cap-top nghẹt thải hoặc bọt khí hút ngược thì xử lý dứt điểm 100%; nếu lẫn màu do rách vách ngăn vật lý bên trong chip MicroTFP (do bơm xi-lanh quá tay) thì không thể phục hồi vách. VNPIS Lab đo kiểm miễn phí và báo trung thực ngay trong 2 giờ.",
      },
      {
        q: "Có nên gửi cứu hộ đầu in XP600 không hay mua mới?",
        a: "Nếu đầu XP600 mới dùng dưới 6 tháng, chỉ bị khô mực do để nghỉ vài ngày và mạch điện còn nguyên vẹn, chi phí cứu hộ tại VNPIS Lab chỉ từ 1,2 triệu (bằng ~15% giá đầu mới) — cực kỳ kinh tế cho xưởng in DTF & quảng cáo.",
      },
    ],
  },
  {
    slug: "thong-bec-phun-cij-tij",
    shortName: "Béc Phun CIJ & Hộp Mực TIJ HP45",
    printheadKey: "CIJ",
    badge: "CIJ & TIJ Coding",
    badgeClass: "bg-red-100 text-red-800",
    h1: "Dịch Vụ Thông Béc Sapphire CIJ (Videojet, Domino, Linx) & Phục Hồi Hộp Mực TIJ HP45",
    metaTitle: "Thông Béc Phun Máy In Date CIJ (Videojet, Domino, Linx) & Hộp Mực TIJ",
    metaDescription:
      "Chuyên thông béc phun Sapphire 50–70 µm máy in date công nghiệp CIJ (Videojet, Domino, Linx, Markem-Imaje) và phục hồi hộp mực nhiệt TIJ HP45 bị khô tắc. Tỷ lệ cứu hộ 99%, xử lý nhanh.",
    keywords: [
      "thông béc phun cij",
      "sửa đầu in máy in date videojet",
      "thông tắc béc phun domino linx",
      "phục hồi hộp mực tij hp45",
      "sửa hộp mực in date bị khô",
      "vệ sinh béc sapphire cij",
    ],
    heroSummary:
      "Khôi phục dòng tia mực thẳng tắp cho béc phun Sapphire 40–70 µm của máy in phun liên tục CIJ (Videojet, Domino, Linx, Hitachi, Markem-Imaje) và thông nghẹt màng phun 600 dpi cho hộp mực nhiệt TIJ (HP 45, 45si, 45sc, 25.4mm).",
    models: [
      "Videojet 1220 / 1520 / 1580 / 1880",
      "Domino A-Series / Ax-Series",
      "Linx 7900 / 8900",
      "Markem-Imaje 9410 / 9450 / Hitachi",
      "Hộp mực TIJ HP 45 / 45si / 45sc / 25.4mm",
    ],
    recoveryRate: "98% – 100%",
    turnaround: "Trong ngày (4 – 24 giờ)",
    priceRange: "350.000đ – 2.500.000đ",
    newHeadCost: "8.000.000đ – 35.000.000đ (cụm béc CIJ)",
    savingsNote: "Tiết kiệm đến 90% chi phí thay cụm Nozzle CIJ",
    image: "/images/printheads/printhead-ultrasonic-cleaning-lab-vnpis.jpg",
    specs: [
      { label: "Dòng máy CIJ hỗ trợ", value: "Videojet, Domino, Linx, Hitachi, Markem-Imaje, Citronix, Leibinger" },
      { label: "Kích thước lỗ béc Sapphire CIJ", value: "40 µm, 50 µm, 60 µm, 70 µm" },
      { label: "Dòng hộp mực TIJ hỗ trợ", value: "HP 45, HP 45si, HP 45sc (12.7mm) và Cartridge 25.4mm (mực cồn/dung môi)" },
      { label: "Kỹ thuật xử lý CIJ", value: "Siêu âm tần số cao 40kHz trong dung môi MEK/Ethanol + Soi kính hiển vi 1000x" },
      { label: "Kỹ thuật xử lý TIJ", value: "Hồi ẩm thẩm thấu ngược buồng nhiệt 600 dpi + Cân bằng áp suất khí túi mực" },
      { label: "Chính sách nghiệm thu", value: "Kiểm tra điểm ngắt giọt (Break-up Point) + No Cure - No Pay" },
    ],
    commonIssues: [
      {
        title: "Béc phun Sapphire CIJ bị nghẹt cứng hoặc tia mực lệch không vào máng thu (Gutter)",
        cause:
          "Mực in date gốc MEK/Acetone khô cực nhanh (1–3 giây); khi tắt máy đột ngột do mất điện mà không chạy chu trình súc rửa tự động, cặn mực bít chặt lỗ Sapphire 60 µm.",
        solution:
          "Tháo rời đĩa béc Sapphire, soi kính hiển vi 4K xác định vị trí mảng bám, chạy bể siêu âm dung môi MEK tinh khiết kết hợp đẩy áp suất ngược chuyên dụng đến khi tia phun tròn đều, thẳng tâm máng thu.",
      },
      {
        title: "Hỏng điểm tách giọt (Modulation / Break-up) & báo lỗi Charge Error trên đầu in CIJ",
        cause:
          "Cặn mực bám lên tinh thể cộng hưởng (Crystal) hoặc điện cực sạc (Charge Electrode) gây sai tần số rung và nhiễm điện áp cao.",
        solution:
          "Vệ sinh siêu âm toàn cụm Gunbody, kiểm tra tinh thể cộng hưởng và cân chỉnh điện áp sạc giọt theo chuẩn hãng.",
      },
      {
        title: "Hộp mực nhiệt TIJ HP45 mực cồn khô nhanh bị mất nét, mất hàng khi mới dùng còn nhiều mực",
        cause:
          "Quên đậy kẹp bảo vệ (Clip) sau ca làm việc khiến mực dung môi khô kín bề mặt 300 vòi phun nhiệt 600 dpi dù bên trong hộp vẫn còn 70%–90% mực.",
        solution:
          "Hồi ẩm chuyên sâu bề mặt màng nhiệt bằng dung dịch tương thích không làm rộp mạch đồng, hút cân bằng áp suất âm để mở thông lại toàn bộ tia phun sắc nét.",
      },
    ],
    labChecklist: [
      "Soi hiển vi 4K lỗ béc Sapphire CIJ (40–70 µm) kiểm tra mẻ viền đá hoặc đóng cặn MEK.",
      "Sục siêu âm dung môi tinh khiết chuyên dụng đúng hệ mực (MEK / Ethanol / Pigment trắng/vàng).",
      "Kiểm tra đồng trục tia phun, điểm tách giọt (Break-up) và vệ sinh sạch điện cực cao áp.",
      "Đối với hộp mực TIJ: kiểm tra tiếp điểm mạch đồng, cân trọng lượng mực còn lại và thông tia 600 dpi.",
      "Bàn giao nhanh trong ngày giúp dây chuyền đóng gói thực phẩm / dược phẩm không bị dừng chuyền.",
    ],
    faqs: [
      {
        q: "Béc phun CIJ dùng mực sắc tố trắng hoặc vàng (Pigment Ink) bị tắc cứng có thông được không?",
        a: "Được. Mực Pigment trắng/vàng rất dễ lắng cặn trong đầu súng (Gunbody) và béc Sapphire. VNPIS Lab sử dụng dung dịch phân tán sắc tố chuyên dụng kết hợp siêu âm đa tầng giúp thông sạch hoàn toàn với tỷ lệ thành công gần 100%.",
      },
      {
        q: "Hộp mực TIJ HP45 còn nhiều mực nhưng in ra bị sọc trắng có cứu được không?",
        a: "Có. Nếu mạch nhiệt bên trong hộp mực chưa bị cháy đứt do in cạn mực, VNPIS Lab có thể phục hồi hộp mực TIJ in sắc nét trở lại chỉ với chi phí rất thấp, tiết kiệm đáng kể cho xưởng có nhiều hộp mực tồn kho bị khô.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): PrintheadService | undefined {
  return PRINTHEAD_SERVICES.find((s) => s.slug === slug);
}

export function getServiceByPrinthead(printhead?: string): PrintheadService | undefined {
  if (!printhead) return undefined;
  const p = printhead.toLowerCase();
  if (p.includes("ricoh")) return PRINTHEAD_SERVICES[0];
  if (p.includes("kyocera")) return PRINTHEAD_SERVICES[1];
  if (p.includes("konica") || p.includes("seiko")) return PRINTHEAD_SERVICES[2];
  if (p.includes("epson") || p.includes("xp600") || p.includes("dx5") || p.includes("i3200")) return PRINTHEAD_SERVICES[3];
  if (p.includes("cij") || p.includes("tij")) return PRINTHEAD_SERVICES[4];
  return undefined;
}
