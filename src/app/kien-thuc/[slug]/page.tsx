import { getArticleBySlug, getAllArticles } from "@/lib/articles";
import { getServiceByPrinthead } from "@/lib/services";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const dynamicParams = true;

export async function generateStaticParams() {
  // Pre-render ALL published articles at build time for instant CDN TTFB
  const articles = getAllArticles();
  return articles.map((a) => ({
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return { title: "Không Tìm Thấy Bài Viết | VNPIS Lab" };

  const isDraft = article.metadata.draft === true || article.metadata.status === "draft";
  const url = `https://www.cuuhodauin.com/kien-thuc/${params.slug}`;
  const title = `${article.metadata.title} | VNPIS Lab`;
  const description = article.metadata.description;
  const image = article.metadata.image || "/images/printheads/printhead-ultrasonic-cleaning-lab-vnpis.jpg";

  return {
    title,
    description,
    authors: [{ name: article.metadata.author }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url,
      siteName: "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
      title,
      description,
      publishedTime: article.metadata.date,
      authors: [article.metadata.author],
      images: [
        {
          url: image,
          width: 1200,
          height: 675,
          alt: article.metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: isDraft
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  // Return genuine HTTP 404 (fixes Soft 404 penalty!)
  if (!article) {
    notFound();
  }

  const pillarService = getServiceByPrinthead(article.metadata.printhead);
  const allArticles = getAllArticles();
  const relatedArticles = allArticles
    .filter(
      (a) =>
        a.slug !== params.slug &&
        (a.printhead === article.metadata.printhead || a.category === article.metadata.category)
    )
    .slice(0, 3);

  const finalRelated =
    relatedArticles.length >= 3
      ? relatedArticles
      : [
          ...relatedArticles,
          ...allArticles.filter((a) => a.slug !== params.slug && !relatedArticles.includes(a)),
        ].slice(0, 3);

  const cleanContent = article.content.replace(/^#\s+[^\n]+\n*/, "").trim();
  const imageAbsUrl = `https://www.cuuhodauin.com${article.metadata.image}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang Chủ",
        item: "https://www.cuuhodauin.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Kiến Thức Cứu Hộ Đầu In",
        item: "https://www.cuuhodauin.com/kien-thuc",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.metadata.title,
        item: `https://www.cuuhodauin.com/kien-thuc/${params.slug}`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.metadata.title,
    description: article.metadata.description,
    datePublished: article.metadata.date,
    dateModified: article.metadata.date,
    inLanguage: "vi",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.cuuhodauin.com/kien-thuc/${params.slug}`,
    },
    image: [imageAbsUrl],
    author: {
      "@type": "Person",
      name: "Lưu Trọng Tâm",
      jobTitle: "Kỹ Sư Trưởng VNPIS Lab",
      worksFor: {
        "@id": "https://www.cuuhodauin.com/#organization",
      },
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.cuuhodauin.com/#organization",
      name: "VNPIS Lab — CÔNG TY TNHH VNPIS",
      logo: {
        "@type": "ImageObject",
        url: "https://www.cuuhodauin.com/vnpis-logo.png",
      },
    },
    about: {
      "@type": "Thing",
      name: article.metadata.printhead || "Đầu in phun công nghiệp",
    },
    keywords: `${article.metadata.category}, cứu hộ đầu in, phục hồi đầu in, ${article.metadata.printhead}`,
  };

  return (
    <main className="font-sans text-slate-700 bg-white antialiased min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <SiteHeader active="kien-thuc" />

      {/* Breadcrumb Navigation Bar */}
      <div className="bg-navy-950/75 border-b border-navy-800 text-xs text-navy-300 py-2.5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-amber-400 transition-colors">
            Trang Chủ
          </Link>
          <span>&rsaquo;</span>
          <Link href="/kien-thuc" className="hover:text-amber-400 transition-colors">
            Kho Kiến Thức
          </Link>
          <span>&rsaquo;</span>
          <span className="text-navy-100 truncate max-w-[220px] sm:max-w-md">
            {article.metadata.title}
          </span>
        </div>
      </div>

      {/* Article Header */}
      <section className="bg-navy-900 text-white border-b border-navy-800 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex flex-wrap justify-center items-center gap-3 mb-5">
            <span className="px-3.5 py-1 bg-navy-800 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider border border-navy-700">
              {article.metadata.category}
            </span>
            <span className="px-3.5 py-1 bg-navy-800 text-navy-200 text-xs font-bold rounded-full border border-navy-700">
              🏷️ {article.metadata.printhead}
            </span>
            <time className="text-xs text-navy-300 font-medium">
              Cập nhật: {new Date(article.metadata.date).toLocaleDateString("vi-VN")}
            </time>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-snug mb-5">
            {article.metadata.title}
          </h1>
          {article.metadata.description && (
            <p className="text-base sm:text-lg text-navy-200 leading-relaxed max-w-3xl mx-auto font-light">
              {article.metadata.description}
            </p>
          )}
          <div className="mt-5 text-xs text-navy-300">
            ✍️ Tác giả: <strong className="text-white">{article.metadata.author}</strong> &bull; VNPIS Lab (MST: 0318266611)
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="prose prose-lg prose-slate max-w-none prose-headings:font-bold prose-headings:text-navy-900 prose-a:text-blue-700 hover:prose-a:text-amber-600 prose-img:rounded-2xl prose-img:shadow-lg prose-table:text-sm">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
            {cleanContent}
          </ReactMarkdown>
        </div>

        {/* Topic Cluster Pillar Banner (Hub & Spoke Link Equity) */}
        {pillarService && (
          <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-amber-50 border-2 border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-5">
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                🎯 Trang Dịch Vụ Chuyên Sâu Dành Cho Dòng Đầu In Này
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-navy-900 mt-1">
                {pillarService.h1}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                Tỷ lệ phục hồi <strong className="text-emerald-700">{pillarService.recoveryRate}</strong> &bull; Chi phí tham khảo{" "}
                <strong>{pillarService.priceRange}</strong> &bull; Cam kết No Cure - No Pay.
              </p>
            </div>
            <Link
              href={`/dich-vu/${pillarService.slug}`}
              className="shrink-0 px-5 py-3 bg-navy-900 text-amber-400 font-bold rounded-xl hover:bg-navy-800 transition-colors text-xs sm:text-sm whitespace-nowrap shadow-md"
            >
              Xem Quy Trình &amp; Báo Giá &rarr;
            </Link>
          </div>
        )}

        {/* CTA Contact Box */}
        <div className="mt-10 pt-8 border-t border-slate-200">
          <div className="bg-navy-900 text-white rounded-2xl p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">
                Bạn cần cứu hộ hoặc soi Nozzle 4K miễn phí?
              </h4>
              <p className="text-navy-200 text-sm">
                Đội ngũ kỹ sư VNPIS Lab sẵn sàng tư vấn 24/7 — Cam kết minh bạch No Cure - No Pay.
              </p>
              <div className="mt-3 text-xs text-navy-300 space-y-1">
                <p>📞 <strong>Hotline / Zalo Kỹ Sư Trưởng:</strong> 0987 453 866 (Mr. Tâm)</p>
                <p>🔬 <strong>Lab Center 1:</strong> 62 Trần Thị Nơi, Phường Chánh Hưng, TP. Hồ Chí Minh</p>
              </div>
            </div>
            <div className="flex flex-col gap-2 shrink-0">
              <Link
                href="/#lien-he"
                className="px-6 py-3 bg-amber-400 text-navy-950 font-extrabold rounded-xl hover:bg-amber-300 transition-colors shadow-md text-sm whitespace-nowrap text-center"
              >
                🚀 Gửi Đầu In Cứu Hộ 24/7
              </Link>
              <Link
                href="/bang-gia"
                className="px-6 py-2.5 bg-navy-800 text-white font-semibold rounded-xl border border-navy-700 hover:bg-navy-700 transition-colors text-xs whitespace-nowrap text-center"
              >
                Xem Bảng Giá Phục Hồi &rarr;
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles Section */}
        {finalRelated.length > 0 && (
          <div className="mt-14 pt-8 border-t border-slate-200">
            <h3 className="text-xl font-bold text-navy-900 mb-6 flex items-center gap-2">
              <span>📖 Bài Viết Kỹ Thuật Liên Quan</span>
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              {finalRelated.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/kien-thuc/${rel.slug}`}
                  className="group bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      🏷️ {rel.printhead}
                    </span>
                    <h4 className="font-bold text-sm text-navy-900 mt-2 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2">
                      {rel.description}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-navy-700 mt-4 group-hover:text-amber-600">
                    Đọc tiếp &rarr;
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <SiteFooter />
    </main>
  );
}
