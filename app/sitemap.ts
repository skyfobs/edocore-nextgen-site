import type { MetadataRoute } from 'next';

const BASE_URL = 'https://educorenextgen.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes = [
    '',
    '/about',
    '/partners',
    '/study-abroad',
    '/contact',
    '/resources/blog',
    '/resources/case-study',
    '/courses/finance-management',
    '/courses/health-safety',
    '/courses/ai-consultancy',
    '/courses/cloud-consultancy',
    '/courses/german-language',
    '/courses/multimedia',
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.startsWith('/courses/') ? 0.9 : 0.8,
  }));
}
