import Link from "next/link";
import { Metadata } from "next";
import { PRINTHEAD_SERVICES } from "@/lib/services";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Bảng Giá Cứu Hộ Đầu In Công Nghiệp 2026 – Cam Kết No Cure No Pay | VNPIS Lab",
  description:
    "Bảng giá phục hồi & cứu hộ đầu in Ricoh Gen5/Gen6, Kyocera KJ4A/KJ4B, Konica 1024i, Epson I3200/DX5/XP600, CIJ & TIJ mới nhất tại VNPIS Lab. Miễn phí soi Nozzle 4K, không thông tia không thu phí.",
  keywords: [
    "bảng giá cứu hộ đầu in",
    "báo giá phục hồi đầu in công nghiệp",
    "giá sửa đầu in ricoh gen5",
    "giá súc rửa đầu in epson i3200",
    "cứu hộ đầu in no cure no pay",
  ],
  alternates: {
    canonical: "https://www.cuuhodauin.com/bang-gia",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://www.cuuhodauin.com/bang-gia",
    siteName: "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
    title: "Bảng Giá Cứu Hộ Đầu In Công Nghiệp – No Cure No Pay | VNPIS Lab",
    description:
      "Tiết kiệm 75%–90% chi phí thay đầu in mới. Chẩn đoán soi Nozzle 4K & đo trở kháng Piezo miễn phí.",
    images: [{ url: "/images/printheads/printhead-ultrasonic-cleaning-lab-vnpis.jpg", width: 1200, height: 675, alt: "Bảng Giá Cứu Hộ Đầu In VNPIS Lab" }],
  },
};

const PRICING_FAQS = [
  {
    q: "Chẩn đoán soi Nozzle 4K và đo trở kháng Piezo ban đầu có mất phí không?",
    a: "Hoàn toàn MIỄN PHÍ 100%. Sau khi nhận đầu in tại VNPIS Lab, kỹ sư sẽ soi hiển vi 4K và đo điện trở màng Piezo, gửi video hiện trạng và báo giá chính xác trước khi tiến hành súc rửa.",
  },
  {
    q: "Nếu đầu in không thể phục hồi đạt chuẩn thì khách hàng có phải trả phí không?",
    a: "KHÔNG. Theo cam kết No Cure - No Pay của VNPIS Lab, nếu đầu in không đạt tỷ lệ thông tia cam kết trên video bắn test Waterfall nghiệm thu, chúng tôi hoàn trả nguyên vẹn đầu in và không thu bất kỳ chi phí dịch vụ nào.",
  },
  {
    q: "Xưởng ở Hà Nội, Bình Dương, Đồng Nai hay các tỉnh gửi đầu in về Lab bằng cách nào?",
    a: "Quý xưởng chỉ cần giữ ẩm mặt béc bằng dung dịch vệ sinh/bông tẩm ẩm chuyên dụng, bọc chống sốc cẩn thận và gửi chuyển phát nhanh (Viettel Post, EMS, nhà xe) về Lab Center 1: 62 Trần Thị Nơi, Phường Chánh Hưng, TP.HCM — Người nhận: Mr. Tâm (0987 453 866).",
  },
];

export default function PricingPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang Chủ", item: "https://www.cuuhodauin.com" },
      { "@type": "ListItem", position: 2, name: "Bảng Giá Cứu Hộ Đầu In", item: "https://www.cuuhodauin.com/bang-gia" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PRICING_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="font-sans text-slate-700 bg-slate-50 antialiased min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <SiteHeader active="bang-gia" />

      <div className="bg-navy-950/75 border-b border-navy-800 text-xs text-navy-300 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">Trang Chủ</Link>
          <span>&rsaquo;</span>
          <span className="text-white font-semibold">Bảng Giá Cứu Hộ Đầu In</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy-900 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="px-4 py-1.5 bg-amber-400 text-navy-950 text-xs font-extrabold rounded-full uppercase tracking-wider">
            🛡️ Cam Kết No Cure - No Pay • Không Được Không Tính Tiền
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">
            Bảng Giá Dịch Vụ Cứu Hộ &amp; Phục Hồi Đầu In Công Nghiệp
          </h1>
          <p className="mt-4 text-navy-200 text-base sm:text-lg max-w-3xl mx-auto font-light leading-relaxed">
            Chi phí phục hồi chỉ bằng <strong className="text-amber-400">10% – 20%</strong> giá mua đầu in mới. Miễn phí 100% soi kính hiển vi 4K và đo trở kháng thạch anh Piezo trước khi báo giá.
          </p>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-navy-900">
                  Bảng Giá Tham Khảo Theo Từng Dòng Đầu In (Cập Nhật 2026)
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Đơn giá thực tế phụ thuộc mức độ tắc (nhẹ / khô cứng UV lâu ngày) và sẽ được xác nhận minh bạch sau bước soi 4K miễn phí.
                </p>
              </div>
              <a
                href="tel:0987453866"
                className="shrink-0 px-5 py-3 bg-amber-400 text-navy-950 font-extrabold rounded-xl hover:bg-amber-300 transition-colors text-xs sm:text-sm text-center"
              >
                📞 Nhận Báo Giá Chính Xác: 0987 453 866
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-navy-900 text-white text-xs uppercase tracking-wider">
                    <th className="py-4 px-5">Dòng Đầu In Công Nghiệp</th>
                    <th className="py-4 px-5">Giá Đầu Mới Tham Khảo</th>
                    <th className="py-4 px-5">Phí Phục Hồi VNPIS Lab</th>
                    <th className="py-4 px-5">Tỷ Lệ Phục Hồi</th>
                    <th className="py-4 px-5">Thời Gian</th>
                    <th className="py-4 px-5">Chi Tiết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {PRINTHEAD_SERVICES.map((svc) => (
                    <tr key={svc.slug} className="hover:bg-slate-50 transition-colors">
                      <td className="py-4 px-5">
                        <div className="font-bold text-navy-900">{svc.shortName}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{svc.models.slice(0, 3).join(", ")}</div>
                      </td>
                      <td className="py-4 px-5 text-slate-500 line-through whitespace-nowrap">{svc.newHeadCost}</td>
                      <td className="py-4 px-5 font-extrabold text-emerald-700 whitespace-nowrap">{svc.priceRange}</td>
                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-200 whitespace-nowrap">
                          {svc.recoveryRate}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-700 whitespace-nowrap">{svc.turnaround}</td>
                      <td className="py-4 px-5">
                        <Link
                          href={`/dich-vu/${svc.slug}`}
                          className="text-xs font-bold text-navy-800 hover:text-amber-600 whitespace-nowrap"
                        >
                          Xem quy trình &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3-Card Policy Guarantee */}
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-2xl mb-3">🔬</div>
              <h3 className="font-bold text-navy-900 text-lg mb-2">Miễn Phí Chẩn Đoán 4K</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Gửi đầu in tới Lab để soi hiển vi 1000x và đo trở kháng Piezo hoàn toàn miễn phí. Phát hiện chập mạch hay rách vách thông kênh sẽ thông báo trung thực ngay lập tức.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-2xl mb-3">🛡️</div>
              <h3 className="font-bold text-navy-900 text-lg mb-2">Cam Kết No Cure - No Pay</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Khách hàng chỉ thanh toán khi nhận Video bắn test xung Waterfall 4K đạt chuẩn tỷ lệ thông tia cam kết. Không phục hồi được, hoàn trả nguyên vẹn và 0đ chi phí.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-2xl mb-3">🧾</div>
              <h3 className="font-bold text-navy-900 text-lg mb-2">Hóa Đơn VAT &amp; Hợp Đồng B2B</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                CÔNG TY TNHH VNPIS (MST: 0318266611) xuất hóa đơn VAT đầy đủ, hỗ trợ hợp đồng bảo trì định kỳ cho các nhà máy in bao bì, quảng cáo và OEM trên toàn quốc.
              </p>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl font-bold text-navy-900 mb-6">Câu Hỏi Thường Gặp Về Báo Giá &amp; Gửi Đầu In</h2>
            <div className="space-y-4">
              {PRICING_FAQS.map((item, idx) => (
                <div key={idx} className="p-5 bg-slate-50 rounded-2xl border border-slate-200">
                  <h3 className="font-bold text-navy-900 text-base mb-1.5">❓ {item.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
