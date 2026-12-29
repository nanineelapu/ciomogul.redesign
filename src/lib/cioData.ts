import snapshot from '@/data/snapshot.json';

export interface MagazineItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image: string;
  thumbnail_url: string;
  publish_date: string;
  category: string;
  is_featured: boolean;
  is_trending: boolean;
  is_hall_of_fame: boolean;
  is_spotlight: boolean;
  is_special_edition: boolean;
  display_order: number | null;
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  author: string;
  read_time: string;
  featured_image: string;
  excerpt: string;
  published_at: string;
  category: string;
  is_featured: boolean;
}

export interface PodcastItem {
  id: string;
  title: string;
  youtube_url: string;
  thumbnail_url: string;
  description: string;
  category: string;
  published_at: string;
  is_featured: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  quote: string;
  image: string;
  display_order: number;
}

export interface BrandItem {
  id: string;
  name: string;
  logo_url: string;
  link_url: string;
}

export interface HomeStats {
  readers: number;
  visitors: number;
  clients: number;
  countries: number;
}

function cleanTitle(raw?: string | null): string {
  if (!raw) return '';
  return raw.trim().replace(/^["“]+|["”]+$/g, '').trim();
}

function stripHtml(html?: string | null): string {
  if (!html) return '';
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&rsquo;|&lsquo;/gi, "'")
    .replace(/&rdquo;|&ldquo;/gi, '"')
    .replace(/&mdash;/gi, '—')
    .replace(/&ndash;/gi, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getYoutubeId(url: string): string {
  const value = url.trim();
  if (/^[\w-]{11}$/.test(value)) return value;
  try {
    const normalizedUrl = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
    const parsedUrl = new URL(normalizedUrl);
    const hostname = parsedUrl.hostname.toLowerCase().replace(/^www\./, '');
    if (hostname === 'youtu.be') {
      const id = parsedUrl.pathname.split('/').filter(Boolean)[0] || '';
      return /^[\w-]{11}$/.test(id) ? id : '';
    }
    if (hostname.endsWith('youtube.com') || hostname.endsWith('youtube-nocookie.com')) {
      const v = parsedUrl.searchParams.get('v') || '';
      if (/^[\w-]{11}$/.test(v)) return v;
      const [route, id] = parsedUrl.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live', 'v'].includes(route || '') && /^[\w-]{11}$/.test(id || '')) {
        return id;
      }
    }
    return '';
  } catch {
    return '';
  }
}

const rawSettings = (snapshot.site_settings?.[0] ?? {}) as Record<string, unknown>;
const rawHomeStats = (rawSettings.home_stats ?? {}) as Record<string, unknown>;

export const siteInfo = {
  siteName: String(rawSettings.site_name || 'CIO Mogul'),
  tagline: String(rawSettings.tagline || 'Powering the minds behind innovation'),
  contactEmail: String(rawSettings.contact_email || 'info@theciomogul.com'),
  whatsappUrl:
    'https://api.whatsapp.com/send?phone=919529203836&text=Hi%21%20I%27d%20like%20to%20submit%20a%20story%20or%20feature%20idea%20for%20The%20CIO%20Mogul%20magazine.%20Could%20you%20please%20guide%20me%20through%20the%20submission%20process%3F',
  googleReviewUrl: 'https://g.page/r/CZWgFHd_fvECEAI/review',
  socials: [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/the-cio-mogul/' },
    { name: 'X (Twitter)', url: 'https://x.com/TheCioMogul' },
    { name: 'Instagram', url: 'https://www.instagram.com/ciomo_gul' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61582943747699' },
  ],
};

export const homeStats: HomeStats = {
  readers: Number(rawHomeStats.readers) || 382580,
  visitors: Number(rawHomeStats.visitors) || 290000,
  clients: Number(rawHomeStats.clients) || 210,
  countries: Number(rawHomeStats.countries) || 37,
};

export const allMagazines: MagazineItem[] = (snapshot.magazines || []).map((m) => ({
  id: m.id,
  title: cleanTitle(m.title),
  slug: m.slug || m.id,
  description: String(m.description || ''),
  cover_image: m.cover_image || m.thumbnail_url || '',
  thumbnail_url: m.thumbnail_url || m.cover_image || '',
  publish_date: String(m.publish_date || ''),
  category: String(m.category || 'Leadership').trim() || 'Leadership',
  is_featured: Boolean(m.is_featured),
  is_trending: Boolean(m.is_trending),
  is_hall_of_fame: Boolean(m.is_hall_of_fame),
  is_spotlight: Boolean(m.is_spotlight),
  is_special_edition: Boolean(m.is_special_edition),
  display_order: m.display_order ?? null,
}));

export const heroMagazines = allMagazines
  .filter((m) => Boolean(m.cover_image))
  .slice(0, 5);

const allHallOfFame = allMagazines.filter((m) => m.is_hall_of_fame && Boolean(m.cover_image));
const allSpotlight = allMagazines.filter((m) => m.is_spotlight && Boolean(m.cover_image));
const allSpecialEditions = allMagazines.filter((m) => m.is_special_edition && Boolean(m.cover_image));

export const hallOfFameMagazines = allHallOfFame.slice(0, 8);

export const featuredMagazines = allMagazines
  .filter((m) => m.is_featured && Boolean(m.cover_image))
  .slice(0, 10);

export const spotlightMagazines = allSpotlight.slice(0, 8);

export const specialEditionMagazines = allSpecialEditions.slice(0, 5);

export const trendingMagazines = allMagazines
  .filter((m) => m.is_trending && Boolean(m.cover_image))
  .slice(0, 10);

function inferEditorialCategory(rawCategory: string | undefined, title: string): string {
  if (rawCategory) return rawCategory;
  const lower = title.toLowerCase();
  if (lower.includes('ai') || lower.includes('tech') || lower.includes('robot')) {
    return 'Technology';
  }
  if (lower.includes('sustainability') || lower.includes('innovation') || lower.includes('climate')) {
    return 'Innovation';
  }
  if (lower.includes('holdings') || lower.includes('services') || lower.includes('srijan')) {
    return 'Press Release';
  }
  return 'Leadership';
}

export const allArticles: ArticleItem[] = (snapshot.articles || [])
  .filter((a) => {
    if (!a.featured_image) return false;
    const text = `${a.title || ''} ${a.slug || ''}`.toLowerCase();
    return (
      !text.includes('pichai') &&
      !text.includes('sundar') &&
      !text.includes('tim cook') &&
      !text.includes('tim-cook')
    );
  })
  .map((a) => {
    const title = cleanTitle(a.title);
    const cleanText = stripHtml(a.content) || String(a.meta_description || '');
    return {
      id: a.id,
      title,
      slug: a.slug,
      author: String(a.author || '').trim() || 'CIO Mogul News Desk',
      read_time: String(a.read_time || '').trim() || '4 min read',
      featured_image: a.featured_image || '',
      excerpt: cleanText.slice(0, 185) + (cleanText.length > 185 ? '...' : ''),
      published_at: String(a.published_at || ''),
      category: inferEditorialCategory(a.article_categories?.name, title),
      is_featured: Boolean(a.is_featured),
    };
  });

// Prioritize Technology, Innovation, and global headline news for the newspaper front page
const NEWS_PRIORITY_SLUGS = [
  'fedex-introduces-ai-digital-employees-redefining-the-future-of-enterprise-work',
  'india-ai-impact-summit-2026-india-takes-the-global-lead-in-responsible-ai-innovation',
  'zerodha-transforms-coin-into-a-passive-wealth-management-hub',
  'japan-bets-on-robots-to-sustain-its-economy-amid-ageing-population',
];

export const frontPageNews: ArticleItem[] = [
  ...NEWS_PRIORITY_SLUGS.map((slug) => allArticles.find((a) => a.slug === slug)).filter(
    (a): a is ArticleItem => Boolean(a)
  ),
  ...allArticles.filter((a) => !NEWS_PRIORITY_SLUGS.includes(a.slug)),
];

export const featuredArticles: ArticleItem[] = frontPageNews.slice(0, 10);

export const allPodcasts: PodcastItem[] = (snapshot.podcasts || []).map((p) => {
  const ytId = getYoutubeId(p.youtube_url || '');
  const thumb =
    String(p.cover_image || '').trim() ||
    (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : '');
  return {
    id: p.id,
    title: cleanTitle(p.title).replace(/^🎙️\s*/, ''),
    youtube_url: p.youtube_url || 'https://theciomogul.com/podcasts',
    thumbnail_url: thumb,
    description: String(p.description || ''),
    category: String(p.category || '').trim() || 'Executive Dialogue',
    published_at: String(p.published_at || ''),
    is_featured: Boolean(p.is_featured),
  };
});

export const featuredPodcasts: PodcastItem[] = allPodcasts.slice(0, 6);
export const todaysPodcast: PodcastItem | null = allPodcasts[0] || null;

export const testimonials: TestimonialItem[] = (snapshot.testimonials || [])
  .filter((t) => Boolean(t.quote))
  .map((t) => ({
    id: t.id,
    author: cleanTitle(t.author),
    role: String(t.role || '').trim() || 'Featured Executive Leader',
    quote: String(t.quote || '').replace(/\u00a0/g, ' ').trim(),
    image: String(t.image || ''),
    display_order: t.display_order ?? 99,
  }));

export const featuredBrands: BrandItem[] = (snapshot.featured_brands || []).map((b) => ({
  id: b.id,
  name: b.name.trim(),
  logo_url: b.logo_url,
  link_url: b.link_url || '#',
}));

export const channelCounts = {
  magazines: allMagazines.length,
  articles: allArticles.length,
  hallOfFame: allHallOfFame.length,
  spotlight: allSpotlight.length,
  specialEditions: allSpecialEditions.length,
  podcasts: allPodcasts.length,
  testimonials: testimonials.length,
};
