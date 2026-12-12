import Link from "next/link";
import { PRINTHEAD_SERVICES } from "@/lib/services";

export default function SiteFooter() {
  return (
    <footer className="bg-navy-950 pt-14 pb-10 border-t border-navy-800 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-4 gap-8 pb-10 border-b border-navy-800">
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/images/vnpis-logo.png"
                alt="VNPIS Lab"
                width={100}
                height={36}
                className="h-9 w-auto object-contain bg-white rounded-md px-2 py-0.5"
              />
              <span className="text-white font-bold text-base">VNPIS LAB — CUUHODAUIN.COM</span>
            </Link>
            <p className="text-navy-300 text-xs sm:text-sm leading-relaxed max-w-md">
              CÔNG TY TNHH VNPIS (MST: 0318266611) — Trung tâm cứu hộ, soi hiển vi Nozzle 4K, đo trở kháng Piezo và phục hồi đầu in phun công nghiệp hàng đầu Việt Nam. Cam kết minh bạch <strong className="text-amber-400">No Cure - No Pay</strong>.
            </p>
            <div className="text-xs text-navy-300 space-y-1 pt-1">
              <p>🏛️ <strong>Trụ sở chính:</strong> Tầng 1, 202 Lê Lai, P. Bến Thành, TP.HCM</p>
              <p>🔬 <strong>Lab Center 1:</strong> 62 Trần Thị Nơi, P. Chánh Hưng, TP.HCM</p>
              <p>🏬 <strong>Xưởng KD 2:</strong> 18 Đường số 4, KDC Đại Phúc Green Villas, Bình Hưng, TP.HCM</p>
              <p>
                📞 <strong>Hotline / Zalo 24/7:</strong>{" "}
                <a href="tel:0987453866" className="text-amber-400 font-bold hover:underline">
                  0987 453 866 (Mr. Tâm)
                </a>{" "}
                |{" "}
                <a href="tel:0909718296" className="text-amber-400 font-bold hover:underline">
                  0909 718 296 (Mr. Kevin)
                </a>
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Dịch Vụ Cứu Hộ Đầu In
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-navy-200">
              {PRINTHEAD_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link href={`/dich-vu/${svc.slug}`} className="hover:text-amber-300 transition-colors">
                    {svc.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Tài Nguyên &amp; Bảng Giá
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-navy-200">
              <li>
                <Link href="/bang-gia" className="hover:text-amber-300 transition-colors">
                  Bảng Giá Cứu Hộ Đầu In
                </Link>
              </li>
              <li>
                <Link href="/dich-vu" className="hover:text-amber-300 transition-colors">
                  Tất Cả Dịch Vụ Phòng Lab
                </Link>
              </li>
              <li>
                <Link href="/kien-thuc" className="hover:text-amber-300 transition-colors">
                  Kho Kiến Thức Kỹ Thuật Lab
                </Link>
              </li>
              <li>
                <Link href="/#quy-trinh-lab" className="hover:text-amber-300 transition-colors">
                  Quy Trình Siêu Âm 4 Bước
                </Link>
              </li>
              <li>
                <Link href="/#lien-he" className="hover:text-amber-300 transition-colors">
                  Gửi Đầu In Chẩn Đoán Miễn Phí
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-navy-400">
          <p>&copy; {new Date().getFullYear()} CÔNG TY TNHH VNPIS &mdash; MST 0318266611. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://www.cuuhodauin.com/sitemap.xml" className="hover:text-navy-200">Sitemap</a>
            <a href="https://www.cuuhodauin.com/llms.txt" className="hover:text-navy-200">LLMs.txt</a>
            <a href="https://www.cuuhodauin.com/feed.xml" className="hover:text-navy-200">RSS Feed</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
