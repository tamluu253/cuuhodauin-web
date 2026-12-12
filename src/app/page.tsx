import HomeClient from "@/components/HomeClient";
import { getAllArticles } from "@/lib/articles";

const HOME_FAQS = [
  {
    q: "Chính sách No Cure - No Pay tại VNPIS Lab là gì?",
    a: "Cam kết No Cure - No Pay nghĩa là: nếu VNPIS Lab không phục hồi được đầu in đạt chuẩn thông tia (tối thiểu từ 85%-95% tùy loại), khách hàng hoàn toàn không phải thanh toán bất kỳ chi phí cứu hộ nào. Quý khách chỉ thanh toán khi nghiệm thu video bắn test xung Waterfall thực tế đạt yêu cầu.",
  },
  {
    q: "VNPIS Lab tiếp nhận cứu hộ những dòng đầu in nào?",
    a: "VNPIS Lab tiếp nhận cứu hộ chuyên sâu tất cả các dòng đầu in công nghiệp: Ricoh Gen5 (MH5420/5440), Ricoh Gen6 (MH5320/5340), Kyocera KJ4A/KJ4B, Konica Minolta 1024i/512i, Epson I3200/DX5/DX7/XP600, béc phun máy in date công nghiệp CIJ (Videojet, Domino, Linx, Markem-Imaje) và hộp mực nhiệt TIJ.",
  },
  {
    q: "Thời gian chẩn đoán và cứu hộ một đầu in mất bao lâu?",
    a: "Thời gian chẩn đoán soi Nozzle 4K và đo trở kháng Piezo diễn ra trong vòng 2-4 giờ làm việc. Quy trình sục rửa vi tuần hoàn áp âm và chạy siêu âm gia nhiệt thường kéo dài từ 24 đến 48 giờ tùy theo mức độ khô cứng của mực UV hoặc cặn mực.",
  },
  {
    q: "Khách hàng ở các tỉnh xa ngoài TP.HCM gửi đầu in cứu hộ như thế nào?",
    a: "Khách hàng chỉ cần đóng gói đầu in cẩn thận (giữ ẩm bề mặt bằng dung môi chuyên dụng, chèn xốp chống va đập) và gửi qua các đơn vị chuyển phát nhanh như Viettel Post, Kerry, EMS hoặc gửi nhà xe về địa chỉ Lab Center 1: 62 Trần Thị Nơi, Phường Chánh Hưng, TP. Hồ Chí Minh (Hotline/Zalo tiếp nhận: 0987 453 866). Lab sẽ quay video mở hộp và cập nhật mã tra cứu QR cho khách hàng theo dõi trực tuyến.",
  },
  {
    q: "Tỷ lệ cứu hộ thành công đầu in tại VNPIS Lab đạt bao nhiêu phần trăm?",
    a: "Đối với các đầu in bị nghẹt mực UV, mực dầu hoặc để khô lâu ngày không bị chập cháy mạch điện tử, tỷ lệ phục hồi thành công tại VNPIS Lab đạt từ 90% đến 98%. Trường hợp đầu in bị chập IC điều khiển hoặc trầy xước nặng bề mặt Nozzle Plate, kỹ sư Lab sẽ thông báo trung thực ngay sau khi soi 4K để tránh phát sinh chi phí lãng phí cho khách hàng.",
  },
];

export default function Home() {
  const articles = getAllArticles();
  const latestArticles = articles.slice(0, 6);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.cuuhodauin.com/#faq",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeClient latestArticles={latestArticles} totalArticles={articles.length} />
    </>
  );
}
