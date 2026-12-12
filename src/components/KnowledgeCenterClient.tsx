"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArticleMetadata } from "@/lib/articles";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

interface KnowledgeCenterClientProps {
  articles: ArticleMetadata[];
}

const PRINTHEAD_OPTIONS = [
  "Tất cả đầu in",
  "Ricoh",
  "Kyocera",
  "Konica",
  "Epson",
  "CIJ",
  "TIJ",
  "Đa Dòng",
];

const CATEGORY_OPTIONS = [
  "Tất cả danh mục",
  "Quy Trình Cứu Hộ Đầu In",
  "Case Study Thực Tế",
  "Chẩn Đoán Điện Tử & Mạch Piezo",
  "Hướng Dẫn Kỹ Thuật & Xử Lý Lỗi",
  "Bảo Dưỡng & Vật Tư Phòng Lab",
  "Bảng Giá & Chính Sách Lab",
];

const ITEMS_PER_PAGE = 12;

export default function KnowledgeCenterClient({ articles }: KnowledgeCenterClientProps) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedPrinthead, setSelectedPrinthead] = useState("Tất cả đầu in");
  const [selectedCategory, setSelectedCategory] = useState("Tất cả danh mục");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const qParam = searchParams?.get("q") || "";
    if (qParam) {
      setSearchQuery(qParam);
      setCurrentPage(1);
    }
  }, [searchParams]);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = article.title.toLowerCase().includes(q);
        const matchesDesc = article.description.toLowerCase().includes(q);
        const matchesCat = article.category.toLowerCase().includes(q);
        const matchesPrinthead = (article.printhead || "").toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCat && !matchesPrinthead) {
          return false;
        }
      }

      if (selectedPrinthead !== "Tất cả đầu in") {
        if (article.printhead !== selectedPrinthead) {
          return false;
        }
      }

      if (selectedCategory !== "Tất cả danh mục") {
        if (article.category !== selectedCategory) {
          return false;
        }
      }

      return true;
    });
  }, [articles, searchQuery, selectedPrinthead, selectedCategory]);

  const totalPages = Math.ceil(filteredArticles.length / ITEMS_PER_PAGE) || 1;
  const currentArticles = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredArticles.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredArticles, currentPage]);

  const handlePrintheadChange = (ph: string) => {
    setSelectedPrinthead(ph);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  return (
    <main className="font-sans text-slate-700 bg-slate-50 antialiased min-h-screen">
      <SiteHeader active="kien-thuc" />

      {/* Breadcrumb */}
      <div className="bg-navy-950/75 border-b border-navy-800 text-xs text-navy-300 py-2.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center gap-2">
          <Link href="/" className="hover:text-amber-400">Trang Chủ</Link>
          <span>&rsaquo;</span>
          <span className="text-white font-semibold">Kho Kiến Thức Cứu Hộ Đầu In</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-navy-900 py-12 sm:py-16 text-center text-white border-b border-navy-800">
        <div className="max-w-4xl mx-auto px-4">
          <span className="px-4 py-1.5 bg-navy-800 text-amber-400 text-xs font-bold rounded-full uppercase tracking-wider border border-navy-700">
            Cẩm Nang Kỹ Thuật Phòng Lab • Biên Soạn Bởi Kỹ Sư Trưởng VNPIS
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-5 leading-tight">
            Kho Kiến Thức Chuyên Sâu Cứu Hộ Đầu In
          </h1>
          <p className="mt-4 text-navy-200 text-base sm:text-lg max-w-2xl mx-auto font-light">
            Tổng hợp {articles.length} chuyên đề kỹ thuật thực chiến và Case Study phục hồi đầu in Ricoh Gen5/6, Kyocera KJ4A/B, Konica 1024i, Epson I3200/DX5/XP600, CIJ &amp; TIJ.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-2xl mx-auto relative">
            <div className="relative flex items-center">
              <span className="absolute left-4 text-slate-400 text-lg">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Tìm theo dòng đầu in (Ricoh Gen5, Epson I3200, Kyocera, CIJ...) hoặc sự cố..."
                className="w-full pl-12 pr-10 py-4 rounded-2xl bg-white text-navy-950 placeholder-slate-400 text-sm font-medium shadow-xl focus:outline-none focus:ring-4 focus:ring-amber-400"
              />
              {searchQuery && (
                <button
                  onClick={() => handleSearchChange("")}
                  className="absolute right-4 text-slate-400 hover:text-navy-900 font-bold text-sm"
                  title="Xóa tìm kiếm"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs Section */}
      <section className="py-6 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <span>🏷️ Lọc Theo Dòng Đầu In:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {PRINTHEAD_OPTIONS.map((ph) => {
                const isSelected = selectedPrinthead === ph;
                return (
                  <button
                    key={ph}
                    onClick={() => handlePrintheadChange(ph)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? "bg-navy-900 text-amber-400 shadow-md"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {ph}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
              <span>📂 Lọc Theo Chuyên Đề:</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORY_OPTIONS.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      isSelected
                        ? "bg-amber-400 text-navy-950 font-bold shadow-sm"
                        : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-sm text-slate-600">
            <div>
              Đang hiển thị <strong className="text-navy-900">{filteredArticles.length}</strong> bài viết chuyên ngành
            </div>
            {(selectedPrinthead !== "Tất cả đầu in" || selectedCategory !== "Tất cả danh mục" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedPrinthead("Tất cả đầu in");
                  setSelectedCategory("Tất cả danh mục");
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-amber-700 hover:underline"
              >
                ↺ Đặt lại bộ lọc
              </button>
            )}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center my-8">
              <div className="text-5xl mb-4">🔍</div>
              <h2 className="text-xl font-bold text-navy-900 mb-2">Không tìm thấy bài viết phù hợp</h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto mb-6">
                Thử thay đổi từ khóa tìm kiếm hoặc chọn dòng đầu in khác để xem tài liệu kỹ thuật tương ứng.
              </p>
              <button
                onClick={() => {
                  setSelectedPrinthead("Tất cả đầu in");
                  setSelectedCategory("Tất cả danh mục");
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="px-6 py-3 bg-navy-900 text-white font-bold text-sm rounded-xl hover:bg-navy-800 transition-colors shadow-md"
              >
                Xem Toàn Bộ {articles.length} Bài Viết
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentArticles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/kien-thuc/${article.slug}`}
                  className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden bg-navy-900">
                      <img
                        src={article.image}
                        alt={article.title}
                        width={1200}
                        height={675}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 pb-3">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                        <span className="px-2.5 py-1 bg-navy-50 text-navy-800 text-[11px] font-bold rounded-full">
                          {article.category}
                        </span>
                        <span className="px-2.5 py-0.5 bg-amber-50 text-amber-800 text-[11px] font-bold rounded-md border border-amber-200">
                          🏷️ {article.printhead}
                        </span>
                      </div>
                      <h2 className="text-base font-bold text-navy-900 mb-2.5 group-hover:text-amber-600 transition-colors leading-snug line-clamp-2">
                        {article.title}
                      </h2>
                      <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                        {article.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <time className="text-slate-400 font-medium">
                      {new Date(article.date).toLocaleDateString("vi-VN")}
                    </time>
                    <span className="text-navy-700 font-bold group-hover:text-amber-600">
                      Đọc bài viết &rarr;
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-navy-900 disabled:opacity-40 hover:bg-slate-50"
              >
                &larr; Trước
              </button>
              <span className="px-4 py-2 text-xs font-bold text-slate-600">
                Trang {currentPage} / {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-bold text-navy-900 disabled:opacity-40 hover:bg-slate-50"
              >
                Sau &rarr;
              </button>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
