import { Suspense } from "react";
import { getAllArticles } from "@/lib/articles";
import KnowledgeCenterClient from "@/components/KnowledgeCenterClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kho Kiến Thức Chuyên Sâu Cứu Hộ Đầu In Kỹ Thuật Số | VNPIS Lab",
  description:
    "Cẩm nang kỹ thuật phòng Lab VNPIS về quy trình cứu hộ, soi Nozzle 4K, đo trở kháng Piezo và bảo dưỡng đầu in Ricoh Gen5/6, Kyocera KJ4A, Konica 1024i, Epson I3200, CIJ & TIJ.",
  alternates: {
    canonical: "https://www.cuuhodauin.com/kien-thuc",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://www.cuuhodauin.com/kien-thuc",
    siteName: "VNPIS Lab — Cứu Hộ Đầu In Kỹ Thuật Số",
    title: "Kho Kiến Thức Chuyên Sâu Cứu Hộ Đầu In Kỹ Thuật Số | VNPIS Lab",
    description:
      "Tài liệu kỹ thuật thực chiến và Case Study phục hồi đầu in Ricoh, Kyocera, Konica, Epson, CIJ & TIJ bởi đội ngũ kỹ sư VNPIS Lab.",
    images: [
      {
        url: "/images/og-vnpis-lab.jpg",
        width: 1200,
        height: 630,
        alt: "Kho Kiến Thức Cứu Hộ Đầu In VNPIS Lab",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kho Kiến Thức Chuyên Sâu Cứu Hộ Đầu In Kỹ Thuật Số | VNPIS Lab",
    description:
      "Tổng hợp giải pháp phục hồi béc phun, cứu hộ đầu in công nghiệp và bảo trì phòng ngừa tại VNPIS Lab.",
    images: ["/images/og-vnpis-lab.jpg"],
  },
};

export default function BlogListingPage() {
  const articles = getAllArticles();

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
        name: "Kho Kiến Thức Cứu Hộ Đầu In",
        item: "https://www.cuuhodauin.com/kien-thuc",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
        <KnowledgeCenterClient articles={articles} />
      </Suspense>
    </>
  );
}
