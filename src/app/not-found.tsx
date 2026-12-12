import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <main className="font-sans text-slate-700 bg-slate-50 antialiased min-h-screen flex flex-col">
      <SiteHeader />
      <section className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-xl mx-auto text-center bg-white rounded-3xl border border-slate-200 p-10 shadow-sm">
          <div className="text-6xl font-extrabold text-navy-900 mb-3">404</div>
          <h1 className="text-2xl font-bold text-navy-900 mb-3">
            Không Tìm Thấy Trang Bạn Yêu Cầu
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-8">
            Đường dẫn có thể đã thay đổi hoặc bài viết đã được gộp vào trang chuyên đề mới hơn tại VNPIS Lab. Vui lòng chọn một trong các mục chính bên dưới:
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto px-6 py-3 bg-navy-900 text-white font-bold rounded-xl hover:bg-navy-800 transition-colors text-sm"
            >
              Về Trang Chủ
            </Link>
            <Link
              href="/dich-vu"
              className="w-full sm:w-auto px-6 py-3 bg-amber-400 text-navy-950 font-bold rounded-xl hover:bg-amber-300 transition-colors text-sm"
            >
              Xem Dịch Vụ Cứu Hộ
            </Link>
            <Link
              href="/kien-thuc"
              className="w-full sm:w-auto px-6 py-3 bg-slate-100 text-navy-900 font-bold rounded-xl hover:bg-slate-200 transition-colors text-sm"
            >
              Kho Kiến Thức Lab
            </Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
