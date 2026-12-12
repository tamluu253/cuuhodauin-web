import Link from "next/link";

interface SiteHeaderProps {
  active?: "home" | "dich-vu" | "bang-gia" | "kien-thuc";
}

export default function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <>
      <div className="bg-navy-950 text-navy-300 text-xs py-2 border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>🏛️ Trụ sở: 202 Lê Lai, P. Bến Thành, TP.HCM</span>
            <span className="hidden md:inline">&bull;</span>
            <span className="hidden md:inline">🔬 Lab Center: 62 Trần Thị Nơi, P. Chánh Hưng, TP.HCM</span>
          </div>
          <div className="flex items-center gap-4 font-semibold">
            <a href="tel:0987453866" className="text-amber-400 hover:underline">📞 Hotline/Zalo: 0987 453 866</a>
            <span>&bull;</span>
            <a href="mailto:info@vnpis.com" className="hover:text-white">✉️ info@vnpis.com</a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-navy-900/95 backdrop-blur border-b border-navy-700 shadow-lg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[4.5rem]">
            <Link href="/" className="flex items-center gap-3 group">
              <img
                src="/images/vnpis-logo.png"
                alt="VNPIS Lab — Trung tâm Cứu hộ Đầu in Kỹ thuật số"
                width={120}
                height={44}
                className="h-11 w-auto object-contain bg-white rounded-lg px-2 py-1 shadow-sm group-hover:shadow-md transition-shadow"
              />
              <div className="hidden sm:block text-left">
                <div className="text-white font-bold text-base leading-none">VNPIS LAB</div>
                <div className="text-navy-300 text-xs font-medium">Trung tâm Cứu hộ Đầu in Số 1 VN</div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-6" aria-label="Điều hướng chính">
              <Link
                href="/dich-vu"
                className={`text-sm font-semibold transition-colors ${
                  active === "dich-vu" ? "text-amber-400" : "text-navy-100 hover:text-white"
                }`}
              >
                Dịch Vụ Cứu Hộ
              </Link>
              <Link
                href="/bang-gia"
                className={`text-sm font-semibold transition-colors ${
                  active === "bang-gia" ? "text-amber-400" : "text-navy-100 hover:text-white"
                }`}
              >
                Bảng Giá No Cure - No Pay
              </Link>
              <Link
                href="/kien-thuc"
                className={`text-sm font-bold transition-colors flex items-center gap-1 ${
                  active === "kien-thuc" ? "text-amber-400" : "text-amber-300 hover:text-white"
                }`}
              >
                📚 Kiến Thức Lab
              </Link>
              <Link href="/#lien-he" className="text-navy-100 hover:text-white text-sm font-medium transition-colors">
                Liên Hệ 24/7
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                href="/bang-gia"
                className="md:hidden text-xs font-bold text-amber-300 hover:text-white px-2 py-1"
              >
                Bảng Giá
              </Link>
              <Link
                href="/kien-thuc"
                className="md:hidden text-xs font-bold text-navy-100 hover:text-white px-2 py-1"
              >
                Kiến Thức
              </Link>
              <Link
                href="/#lien-he"
                className="px-4 py-2 bg-amber-400 text-navy-950 font-bold rounded-xl text-xs hover:bg-amber-300 transition-colors shadow-md whitespace-nowrap"
              >
                🚀 Gửi Đầu In
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
