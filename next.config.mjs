/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
  async redirects() {
    // 1. Legacy HTML URLs indexed on Google Search Console -> exact Pillar / Flagship targets (Zero 404s!)
    const legacyHtmlRedirects = [
      { source: '/kien-thuc/index', destination: '/kien-thuc', permanent: true },
      { source: '/kien-thuc/index.html', destination: '/kien-thuc', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/index', destination: '/', permanent: true },
      { source: '/tin-tuc.html', destination: '/kien-thuc', permanent: true },
      { source: '/dich-vu.html', destination: '/dich-vu', permanent: true },
      { source: '/quy-trinh.html', destination: '/#quy-trinh-lab', permanent: true },
      { source: '/vat-tu.html', destination: '/kien-thuc/dung-dich-vnpis-flush-solution-ngam-dau-in', permanent: true },
      { source: '/chinh-sach.html', destination: '/bang-gia', permanent: true },
      { source: '/bang-gia.html', destination: '/bang-gia', permanent: true },
      { source: '/sitemap.html', destination: '/sitemap.xml', permanent: true },
      { source: '/articles', destination: '/kien-thuc', permanent: true },
      { source: '/blog', destination: '/kien-thuc', permanent: true },
      { source: '/blog/:slug', destination: '/kien-thuc/:slug', permanent: true },
      // GSC Top Pages returning 404 previously:
      {
        source: '/blog-cuu-ho-dau-phun-ricoh-gen5-lech-tia.html',
        destination: '/dich-vu/cuu-ho-dau-in-ricoh-gen5-gen6',
        permanent: true,
      },
      {
        source: '/ricoh-gen5-4-loi-pho-bien.html',
        destination: '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5',
        permanent: true,
      },
      {
        source: '/khac-phuc-loi-lech-tia-ricoh-gen5-quy-trinh-soi-4k.html',
        destination: '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5',
        permanent: true,
      },
      {
        source: '/kiem-tra-xung-waterfall-ricoh-gen5-tia-phun.html',
        destination: '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5',
        permanent: true,
      },
      {
        source: '/blog-phuc-hoi-dau-in-epson-i3200-nghet-muc.html',
        destination: '/dich-vu/cuu-ho-dau-in-epson-i3200-dx5',
        permanent: true,
      },
      {
        source: '/bao-duong-epson-i3200.html',
        destination: '/kien-thuc/khac-phuc-loi-epson-i3200-lech-tia-thong-kenh',
        permanent: true,
      },
      {
        source: '/blog-thong-vach-dau-in-kyocera-cong-nghiep.html',
        destination: '/dich-vu/cuu-ho-dau-in-kyocera-kj4a-kj4b',
        permanent: true,
      },
    ];

    // 2. Pruned duplicate week_01..52 articles -> single-hop 301 directly to Flagship articles (NO redirect chains!)
    const weekTargetMap = {
      '01_01': '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5',
      '01_02': '/kien-thuc/phuc-hoi-dau-in-ricoh-gen6-kho-muc-uv',
      '01_03': '/kien-thuc/xu-ly-dau-in-konica-1024i-dut-tia-mat-ap',
      '02_01': '/kien-thuc/case-study-cuu-ho-dau-in-kyocera-kj4a',
      '02_02': '/dich-vu/cuu-ho-dau-in-konica-1024i',
      '02_03': '/kien-thuc/khac-phuc-loi-epson-i3200-lech-tia-thong-kenh',
      '03_01': '/kien-thuc/phuc-hoi-dau-in-epson-xp600-fa09050',
      '03_02': '/kien-thuc/cuu-ho-dau-in-epson-dx5-dx7-nghet-muc',
      '03_03': '/dich-vu/cuu-ho-dau-in-epson-i3200-dx5',
      '04_01': '/kien-thuc/dung-dich-vnpis-flush-solution-ngam-dau-in',
      '04_02': '/kien-thuc/tinh-chinh-waveform-drive-voltage-dau-in',
      '04_03': '/kien-thuc/quy-trinh-xa-muc-ngam-bao-duong-dau-in',
      '05_01': '/kien-thuc/khac-phuc-loi-heater-cam-bien-nhiet-ricoh-gen5',
      '05_02': '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5',
      '05_03': '/kien-thuc/khac-phuc-loi-epson-i3200-lech-tia-thong-kenh',
      '06_01': '/kien-thuc/danh-gia-bec-phun-kinh-hien-vi-500x',
    };

    const weekSpecificRedirects = Object.entries(weekTargetMap).map(([key, destination]) => {
      const [w, idx] = key.split('_');
      return {
        source: `/kien-thuc/week_${w}_cuuhodauin_${idx}`,
        destination,
        permanent: true,
      };
    });

    // Catch-all single-hop redirects for week_06_02 .. week_52_03
    const weekCatchAllRedirects = [
      { source: '/kien-thuc/week_:w(\\d+)_cuuhodauin_01', destination: '/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5', permanent: true },
      { source: '/kien-thuc/week_:w(\\d+)_cuuhodauin_02', destination: '/kien-thuc/case-study-cuu-ho-dau-in-kyocera-kj4a', permanent: true },
      { source: '/kien-thuc/week_:w(\\d+)_cuuhodauin_03', destination: '/kien-thuc/khac-phuc-loi-epson-i3200-lech-tia-thong-kenh', permanent: true },
    ];

    // 3. Pruned 116 thin programmatic chi-tiet-* articles -> single-hop 301 directly to their exact Pillar Page!
    const prunedChitietRedirects = [
      { source: '/kien-thuc/:slug(chi-tiet-.*ricoh.*)', destination: '/dich-vu/cuu-ho-dau-in-ricoh-gen5-gen6', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*kyocera.*)', destination: '/dich-vu/cuu-ho-dau-in-kyocera-kj4a-kj4b', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*konica.*)', destination: '/dich-vu/cuu-ho-dau-in-konica-1024i', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*epson.*)', destination: '/dich-vu/cuu-ho-dau-in-epson-i3200-dx5', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*cij.*)', destination: '/dich-vu/thong-bec-phun-cij-tij', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*tij.*)', destination: '/dich-vu/thong-bec-phun-cij-tij', permanent: true },
      { source: '/kien-thuc/:slug(chi-tiet-.*)', destination: '/dich-vu', permanent: true },
    ];

    return [
      ...legacyHtmlRedirects,
      ...weekSpecificRedirects,
      ...weekCatchAllRedirects,
      ...prunedChitietRedirects,
    ];
  },
};

export default nextConfig;
