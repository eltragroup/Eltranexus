// Server-only WordPress REST helper. This version calls WordPress directly
// via the REST API so you no longer need the Lovable connector gateway.
// Set `WORDPRESS_BASE_URL` in your environment to your site origin
// (e.g. https://cms.example.com). If your WP install requires auth,
// set either `WORDPRESS_API_KEY` for a bearer token, or use
// `WORDPRESS_API_KEY=username:application-password` for WordPress application passwords.
// You can also set `WORDPRESS_USERNAME` and `WORDPRESS_PASSWORD` to use Basic auth.

const WP_BASE = process.env.WORDPRESS_BASE_URL || "https://eltragroup.com";

export type WPPost = {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content?: { rendered: string };
  featured_media?: number;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string; alt_text?: string }>;
  };
};

async function wpFetch<T>(
  path: string,
  query: Record<string, string | number> = {},
): Promise<T> {
  const wpKey = process.env.WORDPRESS_API_KEY;
  const wpUser = process.env.WORDPRESS_USERNAME;
  const wpPassword = process.env.WORDPRESS_PASSWORD;

  const qs = new URLSearchParams(
    Object.entries(query).map(([k, v]) => [k, String(v)]),
  ).toString();

  // WordPress REST endpoints are typically under /wp-json/wp/v2
  const url = `${WP_BASE.replace(/\/$/, "")}/wp-json/wp/v2${path}${qs ? `?${qs}` : ""}`;

  const headers: Record<string, string> = {};
  if (wpKey) {
    // Support bearer-style tokens, raw Authorization headers, or
    // username:application-password application passwords.
    if (/^Bearer\s+/i.test(wpKey) || /^Basic\s+/i.test(wpKey)) {
      headers["Authorization"] = wpKey;
    } else if (wpKey.includes(":")) {
      const encoded = Buffer.from(wpKey, "utf8").toString("base64");
      headers["Authorization"] = `Basic ${encoded}`;
    } else {
      headers["Authorization"] = `Bearer ${wpKey}`;
    }
  } else if (wpUser && wpPassword) {
    const encoded = Buffer.from(`${wpUser}:${wpPassword}`, "utf8").toString("base64");
    headers["Authorization"] = `Basic ${encoded}`;
  }

  const res = await fetch(url, {
    method: "GET",
    headers,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`WordPress ${res.status}: ${body.slice(0, 200)}`);
  }
  return (await res.json()) as T;
}

export async function fetchLatestPosts(perPage = 3): Promise<WPPost[]> {
  try {
    return await wpFetch<WPPost[]>("/posts", {
      per_page: perPage,
      status: "publish",
      _embed: "wp:featuredmedia",
    });
  } catch (err) {
    console.warn("[wp] fetchLatestPosts failed:", (err as Error).message);
    return [];
  }
}

// Attempts to load a custom post type; returns [] if the CPT isn't
// registered on the site yet, so the app degrades to bundled defaults.
export async function fetchCPT<T = unknown>(
  restBase: string,
  query: Record<string, string | number> = {},
): Promise<T[]> {
  try {
    return await wpFetch<T[]>(`/${restBase}`, { per_page: 20, ...query });
  } catch (err) {
    console.warn(`[wp] fetchCPT(${restBase}) failed:`, (err as Error).message);
    return [];
  }
}

// Fetches the site logo URL from WordPress. Editors set this under
// Appearance → Customize → Site Identity → Logo. Returns null if
// unavailable so the header falls back to the wordmark.
export async function fetchSiteLogo(): Promise<{
  url: string;
  alt: string;
} | null> {
  try {
    const settings = await wpFetch<{
      title?: string;
      site_logo?: number;
      site_icon?: number;
      site_icon_url?: string;
    }>("/settings");
    const mediaId = settings.site_logo || settings.site_icon;
    if (mediaId) {
      const media = await wpFetch<{
        source_url: string;
        alt_text?: string;
        media_details?: {
          sizes?: Record<string, { source_url: string }>;
        };
      }>(`/media/${mediaId}`);
      const url =
        media.media_details?.sizes?.medium?.source_url ?? media.source_url;
      return { url, alt: media.alt_text || settings.title || "Site logo" };
    }
    if (settings.site_icon_url) {
      return { url: settings.site_icon_url, alt: settings.title || "Site logo" };
    }
    return null;
  } catch (err) {
    console.warn("[wp] fetchSiteLogo failed:", (err as Error).message);
    return null;
  }
}

