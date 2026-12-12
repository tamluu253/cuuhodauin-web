import { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/articles';
import { PRINTHEAD_SERVICES } from '@/lib/services';

const DOMAIN = 'https://www.cuuhodauin.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const now = new Date();

  const serviceEntries: MetadataRoute.Sitemap = PRINTHEAD_SERVICES.map((svc) => ({
    url: `${DOMAIN}/dich-vu/${svc.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.95,
  }));

  const blogEntries: MetadataRoute.Sitemap = articles.map((post) => ({
    url: `${DOMAIN}/kien-thuc/${post.slug}`,
    lastModified: new Date(post.date || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [
    {
      url: `${DOMAIN}`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${DOMAIN}/dich-vu`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${DOMAIN}/bang-gia`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    ...serviceEntries,
    {
      url: `${DOMAIN}/kien-thuc`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...blogEntries,
  ];
}
