
import type { MetadataRoute } from 'next';
import { cities } from '@/app/data/cities';

export const dynamic = 'force-static';

const SITE_URL = 'https://sarayahangalborz.ir';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    ...cities.map((c) => ({
      url: `${SITE_URL}/komp-tark-etiyad/${c.slug}/`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
