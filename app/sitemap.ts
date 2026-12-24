import { MetadataRoute } from 'next'

const BASE = 'https://ashokpasala.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    {
      url: BASE,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE}/resume`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE}/writing/betterleaks-git-stash`,
      lastModified: new Date('2026-12-25'),
      changeFrequency: 'yearly',
      priority: 0.7,
    },
  ]
}
