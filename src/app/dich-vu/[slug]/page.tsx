import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PRINTHEAD_SERVICES, getServiceBySlug } from "@/lib/services";
import { getAllArticles } from "@/lib/articles";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export function generateStaticParams() {
  return PRINTHEAD_SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const svc = getServiceBySlug(params.slug);
  if (!svc) return { title: "Dịch Vụ Cứu Hộ Đầu In | VNPIS Lab" };

  const url = `https://www.cuuhodauin.com/dich-vu/${svc.slug}`;
  return {
    title: `${svc.metaTitle} | VNPIS Lab`,
    description: svc.metaDescription,
    keywords: svc.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url,
      siteName: "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
      title: `${svc.metaTitle} | VNPIS Lab`,
      description: svc.metaDescription,
      images: [{ url: svc.image, width: 1200, height: 675, alt: svc.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${svc.metaTitle} | VNPIS Lab`,
      description: svc.metaDescription,
      images: [svc.image],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const svc = getServiceBySlug(params.slug);
  if (!svc) {
    notFound();
  }

  const allArticles = getAllArticles();
  const relatedArticles = allArticles
    .filter((a) => {
      const ph = (a.printhead || "").toLowerCase();
      const key = svc.printheadKey.toLowerCase();
      if (key === "cij") return ph.includes("cij") || ph.includes("tij");
      return ph.includes(key) || ph === "đa dòng";
    })
    .slice(0, 6);

  const otherServices = PRINTHEAD_SERVICES.filter((s) => s.slug !== svc.slug);
  const canonicalUrl = `https://www.cuuhodauin.com/dich-vu/${svc.slug}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang Chủ", item: "https://www.cuuhodauin.com" },
      { "@type": "ListItem", position: 2, name: "Dịch Vụ Cứu Hộ", item: "https://www.cuuhodauin.com/dich-vu" },
      { "@type": "ListItem", position: 3, name: svc.shortName, item: canonicalUrl },
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name: svc.h1,
    description: svc.metaDescription,
    serviceType: `Cứu hộ & phục hồi đầu in ${svc.shortName}`,
    image: `https://www.cuuhodauin.com${svc.image}`,
    provider: { "@id": "https://www.cuuhodauin.com/#organization" },
    areaServed: { "@type": "Country", name: "Việt Nam" },
    termsOfService: "Cam kết No Cure - No Pay: Không phục hồi đạt chuẩn thông tia, không thu phí dịch vụ.",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main className="font-sans text-slate-700 bg-white antialiased min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <SiteHeader active="dich-vu" />

      {/* Breadcrumb */}
      <div className="bg-navy-950/75 border-b border-navy-800 text-xs text-navy-300 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-amber-400">Trang Chủ</Link>
          <span>&rsaquo;</span>
          <Link href="/dich-vu" className="hover:text-amber-400">Dịch Vụ Cứu Hộ</Link>
          <span>&rsaquo;</span>
          <span className="text-white font-semibold">{svc.shortName}</span>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-navy-900 text-white py-12 sm:py-16 border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className={`inline-block px-3.5 py-1 text-xs font-bold rounded-full mb-4 ${svc.badgeClass}`}>
              {svc.badge} &bull; Cam Kết No Cure - No Pay
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              {svc.h1}
            </h1>
            <p className="mt-4 text-navy-200 text-base sm:text-lg leading-relaxed font-light">
              {svc.heroSummary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {svc.models.map((m) => (
                <span key={m} className="px-3 py-1 bg-navy-800 border border-navy-700 rounded-lg text-xs font-semibold text-amber-300">
                  ✓ {m}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:0987453866"
                className="px-6 py-3.5 bg-amber-400 text-navy-950 font-extrabold rounded-xl hover:bg-amber-300 transition-colors text-center shadow-lg text-sm"
              >
                📞 Gọi Kỹ Sư Trưởng: 0987 453 866
              </a>
              <Link
                href="/#lien-he"
                className="px-6 py-3.5 bg-navy-800 text-white font-bold rounded-xl border border-navy-600 hover:bg-navy-700 transition-colors text-center text-sm"
              >
                🚀 Đăng Ký Gửi Đầu In Chẩn Đoán Miễn Phí
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-navy-700 shadow-2xl bg-navy-950">
              <img
                src={svc.image}
                alt={svc.h1}
                width={1200}
                height={675}
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="p-5 grid grid-cols-2 gap-3 text-xs bg-navy-950">
                <div className="bg-navy-900 p-3 rounded-xl border border-navy-800">
                  <div className="text-navy-300">Tỷ lệ phục hồi Lab</div>
                  <div className="text-emerald-400 font-extrabold text-base mt-0.5">{svc.recoveryRate}</div>
                </div>
                <div className="bg-navy-900 p-3 rounded-xl border border-navy-800">
                  <div className="text-navy-300">Thời gian xử lý</div>
                  <div className="text-amber-400 font-extrabold text-base mt-0.5">{svc.turnaround}</div>
                </div>
                <div className="bg-navy-900 p-3 rounded-xl border border-navy-800 col-span-2">
                  <div className="text-navy-300">Chi phí phục hồi tham khảo ({svc.savingsNote})</div>
                  <div className="text-white font-extrabold text-base mt-0.5">{svc.priceRange}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Technical Content */}
      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
          {/* Technical Specs Table */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
              1. Thông Số Kỹ Thuật &amp; Tiêu Chuẩn Đo Kiểm {svc.shortName}
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-navy-900 text-white">
                    <th className="py-3.5 px-5 font-bold w-1/3">Hạng Mục Kỹ Thuật</th>
                    <th className="py-3.5 px-5 font-bold">Tiêu Chuẩn Tại VNPIS Lab</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {svc.specs.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50">
                      <td className="py-3.5 px-5 font-semibold text-navy-900">{row.label}</td>
                      <td className="py-3.5 px-5 text-slate-700">{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Common Failures & Lab Solutions */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
              2. Các Lỗi Phổ Biến &amp; Giải Pháp Xử Lý Tận Gốc Tại VNPIS Lab
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {svc.commonIssues.map((item, idx) => (
                <div key={idx} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-navy-900 text-amber-400 font-extrabold text-sm flex items-center justify-center mb-4">
                      0{idx + 1}
                    </div>
                    <h3 className="font-bold text-navy-900 text-base mb-3 leading-snug">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mb-3 leading-relaxed">
                      <strong className="text-red-700">Nguyên nhân:</strong> {item.cause}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      <strong className="text-emerald-700">Giải pháp VNPIS Lab:</strong> {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5-Step Lab Checklist */}
          <div className="bg-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              3. Quy Trình 5 Bước Phục Hồi {svc.shortName} Chuẩn Phòng Lab
            </h2>
            <p className="text-navy-200 text-sm mb-6">
              Mọi đầu in tiếp nhận đều được gắn mã QR theo dõi, quay video mở hộp và nghiệm thu tia phun 4K trước khi thanh toán.
            </p>
            <ol className="space-y-4">
              {svc.labChecklist.map((step, i) => (
                <li key={i} className="flex items-start gap-4 bg-navy-800/70 p-4 rounded-xl border border-navy-700">
                  <span className="w-8 h-8 rounded-lg bg-amber-400 text-navy-950 font-extrabold text-sm flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm sm:text-base text-navy-100 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 pt-6 border-t border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-navy-200">
                💰 Đầu mới: <span className="line-through text-navy-400">{svc.newHeadCost}</span> &rarr; Phục hồi Lab chỉ{" "}
                <strong className="text-amber-400 text-base">{svc.priceRange}</strong>
              </div>
              <Link
                href="/bang-gia"
                className="px-6 py-3 bg-amber-400 text-navy-950 font-extrabold rounded-xl hover:bg-amber-300 transition-colors text-sm whitespace-nowrap"
              >
                Xem Bảng Giá &amp; Chính Sách No Cure - No Pay &rarr;
              </Link>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
              4. Câu Hỏi Thường Gặp Khi Cứu Hộ {svc.shortName}
            </h2>
            <div className="space-y-4">
              {svc.faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
                  <h3 className="font-bold text-navy-900 text-base sm:text-lg mb-2">
                    ❓ {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Technical Articles (Spokes linking up to Pillar) */}
          {relatedArticles.length > 0 && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-navy-900">
                    📚 Tài Liệu Kỹ Thuật &amp; Case Study Liên Quan
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Chuyên đề kỹ thuật thực chiến được biên soạn bởi đội ngũ kỹ sư VNPIS Lab.
                  </p>
                </div>
                <Link href="/kien-thuc" className="text-sm font-bold text-navy-800 hover:text-amber-600">
                  Xem toàn bộ kho kiến thức &rarr;
                </Link>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/kien-thuc/${art.slug}`}
                    className="group bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between hover:-translate-y-1"
                  >
                    <div>
                      <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-[11px] font-bold rounded border border-amber-200">
                        🏷️ {art.printhead}
                      </span>
                      <h3 className="font-bold text-base text-navy-900 mt-2.5 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                        {art.description}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-bold text-navy-700 group-hover:text-amber-600">
                      Đọc chi tiết &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Other Services Cross-linking */}
          <div className="pt-8 border-t border-slate-200">
            <h2 className="text-xl font-bold text-navy-900 mb-4">Các Dòng Đầu In Khác Được Cứu Hộ Tại VNPIS Lab</h2>
            <div className="flex flex-wrap gap-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/dich-vu/${other.slug}`}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900 font-semibold text-xs sm:text-sm rounded-xl transition-colors"
                >
                  {other.shortName} &rarr;
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
