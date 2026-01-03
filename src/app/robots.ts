import { MetadataRoute } from 'next';
 
// Base URL from environment variable or direct URL

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/_next/',
        '/server-sitemap.xml',
        '/admin/',
        '/private/'
      ],
    },
    sitemap: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://tibbim.az'}/sitemap.xml`,
    host: process.env.NEXT_PUBLIC_SITE_URL || 'https://tibbim.az',
  };
}