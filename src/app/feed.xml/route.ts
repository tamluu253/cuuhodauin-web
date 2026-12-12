import { getAllArticles } from '@/lib/articles';

const DOMAIN = 'https://www.cuuhodauin.com';

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const articles = getAllArticles();

  const items = articles
    .map((a) => {
      const link = `${DOMAIN}/kien-thuc/${a.slug}`;
      const pubDate = new Date(a.date).toUTCString();
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(a.category)}</category>
      <description>${escapeXml(a.description)}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>VNPIS Lab — Kho Kiến Thức Cứu Hộ Đầu In Kỹ Thuật Số</title>
    <link>${DOMAIN}</link>
    <description>Cẩm nang kỹ thuật phục hồi đầu in Ricoh Gen5/6, Kyocera KJ4A, Konica 1024i, Epson I3200, CIJ &amp; TIJ chuẩn phòng Lab VNPIS.</description>
    <language>vi</language>
    <atom:link href="${DOMAIN}/feed.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
