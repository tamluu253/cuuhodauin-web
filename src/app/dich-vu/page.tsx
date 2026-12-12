import Link from "next/link";
import { Metadata } from "next";
import { PRINTHEAD_SERVICES } from "@/lib/services";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Công Nghiệp | VNPIS Lab",
  description:
    "Danh mục dịch vụ cứu hộ đầu in phun công nghiệp Ricoh Gen5/Gen6, Kyocera KJ4A/KJ4B, Konica 1024i, Epson I3200/DX5/XP600, CIJ & TIJ tại VNPIS Lab. Soi Nozzle 4K, đo Piezo, No Cure - No Pay.",
  alternates: {
    canonical: "https://www.cuuhodauin.com/dich-vu",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://www.cuuhodauin.com/dich-vu",
    siteName: "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
    title: "Dịch Vụ Cứu Hộ & Phục Hồi Đầu In Công Nghiệp | VNPIS Lab",
    description:
      "Phục hồi 90%–98% tia in cho Ricoh, Kyocera, Konica, Epson, CIJ & TIJ. Cam kết No Cure - No Pay.",
    images: [{ url: "/images/og-vnpis-lab.jpg", width: 1200, height: 630, alt: "Dịch Vụ Cứu Hộ Đầu In VNPIS Lab" }],
  },
};

export default function ServicesHubPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang Chủ", item: "https://www.cuuhodauin.com" },
      { "@type": "ListItem", position: 2, name: "Dịch Vụ Cứu Hộ Đầu In", item: "https://www.cuuhodauin.com/dich-vu" },
    ],
  };

  return (
    <main className="font-sans text-slate-700 bg-slate-50 antialiased min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <SiteHeader active="dich-vu" />

      {/* Breadcrumb */}
      <div className="bg-navy-950/75 border-b border-navy-800 text-xs text-navy-300 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">Trang Chủ</Link>
          <span>&rsaquo;</span>
          <span className="text-white font-semibold">Dịch Vụ Cứu Hộ Đầu In</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy-900 text-white py-14 sm:py-20 border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="px-4 py-1.5 bg-navy-800 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider border border-navy-700">
            Tiêu Chuẩn Phòng Lab ISO • No Cure - No Pay
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">
            Dịch Vụ Cứu Hộ &amp; Phục Hồi Đầu In Công Nghiệp VNPIS Lab
          </h1>
          <p className="mt-4 text-navy-200 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-light">
            Chọn đúng dòng đầu in của xưởng bạn bên dưới để xem thông số chẩn đoán Piezo, tỷ lệ phục hồi thực tế, quy trình sục rửa siêu âm tần số kép và báo giá tham khảo.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRINTHEAD_SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/dich-vu/${svc.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
              >
                <div>
                  <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900 relative">
                    <img
                      src={svc.image}
                      alt={svc.h1}
                      width={1200}
                      height={675}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className={`absolute top-3 left-3 px-3 py-1 text-xs font-bold rounded-full shadow-sm ${svc.badgeClass}`}>
                      {svc.badge}
                    </span>
                  </div>
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-navy-900 group-hover:text-amber-600 transition-colors leading-snug">
                      {svc.shortName}
                    </h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {svc.heroSummary}
                    </p>
                    <div className="mt-4 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <div className="flex justify-between">
                        <span>Tỷ lệ phục hồi:</span>
                        <strong className="text-emerald-700">{svc.recoveryRate}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Chi phí tham khảo:</span>
                        <strong className="text-navy-900">{svc.priceRange}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Thời gian Lab:</span>
                        <strong className="text-navy-900">{svc.turnaround}</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center justify-between text-sm font-bold text-navy-800 group-hover:text-amber-600">
                  <span>Xem quy trình &amp; báo giá chi tiết</span>
                  <span>&rarr;</span>
                </div>
              </Link>
            ))}

            {/* Card to Pricing */}
            <Link
              href="/bang-gia"
              className="group bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-2xl border border-navy-700 p-7 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                <span className="px-3 py-1 bg-amber-400 text-navy-950 text-xs font-extrabold rounded-full uppercase">
                  Chính Sách Minh Bạch
                </span>
                <h2 className="text-2xl font-extrabold mt-4 leading-snug">
                  Bảng Giá Cứu Hộ Đầu In &amp; Cam Kết No Cure - No Pay
                </h2>
                <p className="mt-3 text-navy-200 text-sm leading-relaxed">
                  So sánh chi tiết chi phí phục hồi chỉ bằng 10%–20% so với thay đầu in mới. Miễn phí 100% soi Nozzle 4K và đo trở kháng Piezo chẩn đoán ban đầu.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-navy-700 flex items-center justify-between font-bold text-amber-400 text-sm">
                <span>Xem Bảng Giá Đầy Đủ</span>
                <span>&rarr;</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
