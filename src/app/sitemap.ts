import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";
import { routing } from "@/i18n/routing";

// Base URL from environment variable or default
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://tibbim-api.mediamarketinq.az";

// Timeout for API requests in milliseconds
const API_TIMEOUT = 10000; // 10 seconds

// Fayl sistemindən statik səhifələri toplamaq üçün köməkçi funksiyalar
const APP_LOCALE_DIR = path.join(process.cwd(), "src", "app", "[locale]");

function isDynamicSegment(segment: string) {
  return /\[\.\.\.|.*\]|^\[.*\]$/.test(segment);
}

function isPrivateSection(segment: string) {
  // Sitemap-a daxil etmək istəmədiyimiz bölmələr
  return segment === "(auth)" || segment === "dashboard";
}

function normalizeRouteFromSegments(segments: string[]): string {
  // Route groupları (məs: (default)) URL-dən çıxarılır
  const parts = segments.filter((s) => !s.startsWith("(") && !s.endsWith(")"));
  const route = "/" + parts.filter(Boolean).join("/");
  return route === "/" ? "" : route; // Ana səhifə üçün boş string
}

function collectStaticRoutesFromFS(): string[] {
  const routes: Set<string> = new Set();
  if (!fs.existsSync(APP_LOCALE_DIR)) return [""]; // ən azı ana səhifə

  const walk = (dir: string, rel: string[] = []) => {
    // Dinamik və ya private bölmələrdə ümumiyyətlə girməyək
    const last = rel[rel.length - 1];
    if (last && (isDynamicSegment(last) || isPrivateSection(last))) return;

    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const entryPath = path.join(dir, entry.name);
      const nextRel = [...rel, entry.name];

      if (entry.isDirectory()) {
        walk(entryPath, nextRel);
      } else if (entry.isFile() && entry.name === "page.tsx") {
        // page.tsx yerləşən qovşaqda URL-i qur
        const pathSegments = nextRel.slice(0, -1); // page.tsx çıxar
        if (pathSegments.some(isDynamicSegment) || pathSegments.some(isPrivateSection)) {
          continue;
        }
        const route = normalizeRouteFromSegments(pathSegments);
        routes.add(route);
      }
    }
  };

  walk(APP_LOCALE_DIR, []);

  // Əmin olaq ki, ana səhifə mövcuddur
  routes.add("");

  return Array.from(routes).sort((a, b) => a.localeCompare(b));
}

/**
 * Statik səhifənin mövcud olub-olmadığını yoxlayan funksiya
 */
async function checkPageExists(siteUrl: string, locale: string, page: string): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);
  
  try {
    const fullUrl = `${siteUrl}${page}`;
    const response = await fetch(fullUrl, {
      method: 'HEAD', // Yalnız header-ləri yoxla, content yox
      signal: controller.signal,
      redirect: 'follow'
    });
    
    clearTimeout(timeoutId);
    
    // 200-299 aralığı və 3xx redirect-lər OK sayılır
    return (response.status >= 200 && response.status < 300) || 
           (response.status >= 300 && response.status < 400);
           
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn(`Could not check page existence: ${siteUrl}${page}`, error);
    // Yoxlaya bilmirsə mövcud kimi qəbul et (çox strict olmasın)
    return true;
  }
}

/**
 * Bütün statik səhifələri yoxlayıb mövcud olanları qaytaran funksiya
 */
async function getValidStaticPages(): Promise<{ page: string; url: string }[]> {
  const validPages: { page: string; url: string }[] = [];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tibbim.az';
  
  // Kritik səhifələr - bunlar həmişə əlavə edilməlidir
  const criticalPages = ["", "/about", "/contact"];
  
  console.log('Checking static page validity...');
  const discoveredPages = collectStaticRoutesFromFS();

  for (const page of discoveredPages) {
    const fullUrl = `${siteUrl}${page}`;
    try {
      if (criticalPages.includes(page)) {
        validPages.push({ page, url: fullUrl });
        continue;
      }

      if (process.env.NODE_ENV === 'development') {
        validPages.push({ page, url: fullUrl });
      } else {
        const exists = await checkPageExists(siteUrl, routing.defaultLocale, page);
        if (exists) {
          validPages.push({ page, url: fullUrl });
        } else {
          console.warn(`Page does not exist, skipping: ${fullUrl}`);
        }
      }
    } catch (error) {
      console.error(`Error checking page ${fullUrl}:`, error);
      if (criticalPages.includes(page)) {
        validPages.push({ page, url: fullUrl });
      }
    }
    await new Promise(resolve => setTimeout(resolve, 25));
  }

  console.log(`Valid static pages found: ${validPages.length}/${discoveredPages.length}`);
  return validPages;
}

// Google Resimleri üçün genişləndirilmiş sitemap girişi
interface ImageSitemapEntry {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
  images?: string[]; // SADƏ STRING ARRAY - Next.js bunu daha yaxşı handle edir
}

/**
 * API bağlantısını test etmək üçün köməkçi funksiya
 */
async function testApiConnection(baseUrl: string): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 saniye timeout

  try {
    const response = await fetch(`${baseUrl}/api/blogs/?page=1&page_size=1`, {
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Sitemap-Generator/1.0'
      }
    });

    clearTimeout(timeoutId);
    
    // 200-299 aralığında status kodlarını uğurlu say
    return response.status >= 200 && response.status < 300;
  } catch (error) {
    clearTimeout(timeoutId);
    console.warn('API connection test failed:', error);
    return false;
  }
}

/**
 * Təhlükəsiz API sorğusu
 */
async function fetchBlogsData(baseUrl: string, locale: string): Promise<any[]> {
  let allBlogs: any[] = [];
  let maxPages = 10; // Çox sayda səhifəni məhdudlaşdırmaq üçün
  const pageSize = 10; // Kiçik səhifə ölçüsü

  console.log(`Fetching blogs for locale: ${locale}`);

  for (let page = 1; page <= maxPages; page++) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    try {
      const apiUrl = `${baseUrl}/api/blogs/?page=${page}&page_size=${pageSize}`;
      console.log(`Fetching: ${apiUrl}`);

      const response = await fetch(apiUrl, {
        signal: controller.signal,
        headers: {
          'Accept-Language': locale,
          'Accept': 'application/json',
          'User-Agent': 'Sitemap-Generator/1.0',
          'Cache-Control': 'no-cache'
        },
        // Next.js cache ayarları
        next: { 
          revalidate: 3600 // 1 saat cache
        }
      });

      clearTimeout(timeoutId);

      console.log(`Response status: ${response.status} for page ${page}`);

      // 404 xətası alınırsa sonrakı səhifələr yoxdur
      if (response.status === 404) {
        console.log('No more pages available (404)');
        break;
      }

      // Digər xətalar üçün retry mexanizmi
      if (!response.ok) {
        console.warn(`HTTP error ${response.status} for page ${page}`);
        if (response.status >= 500) {
          // Server xətası - bir az gözlə və təkrar cəhd et
          await new Promise(resolve => setTimeout(resolve, 1000));
          continue;
        } else {
          // Client xətası - dayan
          break;
        }
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        console.warn(`Unexpected content type: ${contentType}`);
        break;
      }

      const data = await response.json();
      const results = data?.results || [];

      console.log(`Got ${results.length} blogs for page ${page}`);

      if (results.length === 0) {
        console.log('No more results available');
        break;
      }

      allBlogs = [...allBlogs, ...results];

      // Əgər sonrakı səhifə yoxdursa və ya tam dolu deyilsə dayan
      if (!data.next || results.length < pageSize) {
        console.log('Reached last page');
        break;
      }

    } catch (error: any) {
      clearTimeout(timeoutId);
      
      if (error.name === 'AbortError') {
        console.warn(`Request timeout for page ${page}`);
      } else {
        console.error(`Error fetching page ${page}:`, error.message);
      }
      
      // İlk səhifədə xəta varsa tamamilə dayan
      if (page === 1) {
        console.error('Failed to fetch first page, stopping...');
        break;
      }
      
      // Sonrakı səhifələrdə xəta varsa mövcud nəticələri qaytar
      console.log(`Stopping at page ${page} due to error, returning ${allBlogs.length} blogs`);
      break;
    }

    // API-yə həddindən artıq yükü önləmək üçün pauza
    if (page < maxPages) {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  console.log(`Total blogs fetched for ${locale}: ${allBlogs.length}`);
  return allBlogs;
}

/**
 * URL-lərin düzgün formatda olduğunu yoxlayan funksiya
 */
function validateUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Sitemap məlumatlarını yoxlayan funksiya
 */
function validateSitemapData(entries: ImageSitemapEntry[]): ImageSitemapEntry[] {
  return entries.filter(entry => {
    if (!entry.url || typeof entry.url !== 'string') {
      console.warn('Invalid sitemap entry URL:', entry.url);
      return false;
    }

    if (!validateUrl(entry.url)) {
      console.warn('Malformed URL in sitemap:', entry.url);
      return false;
    }

    // Images artıq sadə string array-dir
    if (entry.images && Array.isArray(entry.images)) {
      // Hər birinin string olduğunu yoxla
      entry.images = entry.images.filter((imgUrl): imgUrl is string => {
        if (typeof imgUrl !== 'string') {
          console.error('Non-string image URL found:', imgUrl);
          return false;
        }
        if (!validateUrl(imgUrl)) {
          console.warn('Invalid image URL:', imgUrl);
          return false;
        }
        return true;
      });

      // Əgər bütün rəsimlər keçərsizdirsə images array-ini sil
      if (entry.images.length === 0) {
        delete entry.images;
      }
    }

    return true;
  });
}

/**
 * Rəsim obyektindən URL çıxaran köməkçi funksiya
 */
function extractImageUrl(img: any, siteUrl: string): string | undefined {
  if (!img) return undefined;
  
  // Əgər string olarsa, birbaşa istifadə et
  if (typeof img === 'string') {
    return img.startsWith('http') ? img : `${siteUrl}${img}`;
  }
  
  // Əgər obyekt olarsa, url sahəsini çıxar
  if (typeof img === 'object' && img !== null && typeof img.url === 'string') {
    return img.url.startsWith('http') ? img.url : `${siteUrl}${img.url}`;
  }
  
  return undefined;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tibbim.az';
  
  try {
    console.log('Starting sitemap generation...');
    const entries: ImageSitemapEntry[] = [];

    // Statik səhifələri əlavə et
    console.log('Adding static pages...');
    const validStaticPages = await getValidStaticPages();
    
    validStaticPages.forEach(({ url, page }) => {
      entries.push({
        url: url,
        lastModified: new Date().toISOString(),
        changeFrequency: page === "" ? "daily" : "weekly",
        priority: page === "" ? 1.0 : 0.8,
      });
    });

    console.log(`Added ${entries.length} valid static pages`);

    // API bağlantısını test et
    console.log('Testing API connection...');
    const apiConnected = await testApiConnection(API_BASE_URL);
    
    if (!apiConnected) {
      console.warn('API connection failed, returning static pages only');
      return validateSitemapData(entries) as unknown as MetadataRoute.Sitemap;
    }

    console.log('API connection successful, fetching blog data...');

    // Bloq məqalələrini yalnız bir dəfə (default locale ilə) əlavə et
    try {
      const locale = routing.defaultLocale;
      console.log(`Fetching blogs for default locale: ${locale}`);
      const blogs = await fetchBlogsData(API_BASE_URL, locale);

      console.log(`Processing ${blogs.length} blogs`);

      blogs.forEach((blog: any, index: number) => {
        try {
          if (!blog.slug) {
            console.warn(`Blog ${index} missing slug:`, blog);
            return;
          }

          const blogUrl = `${siteUrl}/blogs/${blog.slug}`;

          // SADƏ STRING ARRAY - title və caption olmadan
          const imageUrls: string[] = [];
          
          // Blog image əlavə et
          if (blog.image) {
            const url = extractImageUrl(blog.image, siteUrl);
            if (url && typeof url === 'string' && validateUrl(url)) {
              imageUrls.push(url);
              console.log(`✓ Blog ${blog.slug}: Added blog.image = ${url}`);
            } else {
              console.warn(`✗ Blog ${blog.slug}: Invalid blog.image`, blog.image);
            }
          }
          
          // OG image əlavə et
          if (blog.seo?.og_image) {
            const url = extractImageUrl(blog.seo.og_image, siteUrl);
            if (url && typeof url === 'string' && validateUrl(url)) {
              // Dublikat yoxla
              if (!imageUrls.includes(url)) {
                imageUrls.push(url);
                console.log(`✓ Blog ${blog.slug}: Added seo.og_image = ${url}`);
              }
            } else {
              console.warn(`✗ Blog ${blog.slug}: Invalid seo.og_image`, blog.seo.og_image);
            }
          }

          const lastMod = blog.updated || blog.created || new Date().toISOString();
          const lastModified = typeof lastMod === 'string' ? lastMod : new Date(lastMod).toISOString();

          const entry: ImageSitemapEntry = {
            url: blogUrl,
            lastModified,
            changeFrequency: "monthly",
            priority: blog.is_featured ? 0.7 : 0.6,
          };

          // YALNIZ string array əlavə et
          if (imageUrls.length > 0) {
            entry.images = imageUrls;
            console.log(`✓ Blog ${blog.slug}: Total images = ${imageUrls.length}`);
          }

          entries.push(entry);

        } catch (blogError) {
          console.error(`Error processing blog ${index}:`, blogError);
        }
      });
    } catch (localeError) {
      console.error(`Error fetching blogs:`, localeError);
    }

    console.log(`Total sitemap entries: ${entries.length}`);

    // Məlumatları yoxla və qaytar
    const validatedEntries = validateSitemapData(entries);
    console.log(`Valid sitemap entries: ${validatedEntries.length}`);
    return validatedEntries as unknown as MetadataRoute.Sitemap;
  } catch (error) {
    console.error("Critical error in sitemap generation:", error);

    // Kritik xəta halında minimum statik səhifələri qaytar
    try {
      console.log('Attempting to get valid static pages for fallback...');
      const validStaticPages = await getValidStaticPages();
      
      if (validStaticPages.length > 0) {
        const fallbackEntries = validStaticPages.map(({ url, page }) => ({
          url,
          lastModified: new Date().toISOString(),
          changeFrequency: (page === "" ? "daily" : "weekly") as 'daily' | 'weekly',
          priority: page === "" ? 1.0 : 0.8,
        }));
        
        console.log(`Returning ${fallbackEntries.length} validated fallback entries`);
        return fallbackEntries as unknown as MetadataRoute.Sitemap;
      }
    } catch (fallbackError) {
      console.error("Error in fallback static page generation:", fallbackError);
    }

    // Əgər hətta yoxlama da uğursuz olarsa, ən sadə fallback
    const minimumFallback = [{
      url: `${siteUrl}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    }];

    console.log(`Returning ${minimumFallback.length} minimum fallback entries (homepage only)`);
    return minimumFallback as unknown as MetadataRoute.Sitemap;
  }
}