import { createServerFn } from "@tanstack/react-start";
import { SOLUTIONS, type Solution } from "./eltra-data";

export type InsightPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  link: string;
  image: string | null;
};

// Fetches editorial insights from WordPress. Falls back to an empty
// array — the page renders a placeholder card grid instead.
export const getInsights = createServerFn({ method: "GET" }).handler(
  async (): Promise<InsightPost[]> => {
    const { fetchLatestPosts } = await import("./wordpress.server");
    const posts = await fetchLatestPosts(3);
    return posts.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: stripHtml(p.title.rendered),
      excerpt: stripHtml(p.excerpt.rendered).slice(0, 180),
      date: p.date,
      link: p.link,
      image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null,
    }));
  },
);

// Fetches the WordPress site logo (Appearance → Customize → Site Identity).
export const getSiteLogo = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ url: string; alt: string } | null> => {
    const { fetchSiteLogo } = await import("./wordpress.server");
    return await fetchSiteLogo();
  },
);


// Fetches ELTRA Solutions from a WordPress CPT (rest_base: "eltra-solutions").
// Falls back to the bundled defaults so the site works before the CMS is
// populated. Content editors override any solution by matching its slug.
export const getSolutions = createServerFn({ method: "GET" }).handler(
  async (): Promise<Solution[]> => {
    const { fetchCPT } = await import("./wordpress.server");
    const remote = await fetchCPT<{
      slug: string;
      title: { rendered: string };
      acf?: Partial<Solution>;
      meta?: Partial<Solution>;
    }>("eltra-solutions");
    if (remote.length === 0) return SOLUTIONS;

    const remoteBySlug = new Map(remote.map((r) => [r.slug, r]));
    const existingSlugs = new Set<string>();

    const merged = SOLUTIONS.map((base) => {
      const match = remoteBySlug.get(base.slug);
      existingSlugs.add(base.slug);
      if (!match) return base;
      const overrides = { ...match.acf, ...match.meta };
      return {
        ...base,
        ...overrides,
        name: stripHtml(match.title.rendered) || base.name,
      };
    });

    const extra = remote
      .filter((r) => !existingSlugs.has(r.slug))
      .map((match) => {
        const overrides = { ...match.acf, ...match.meta };
        return {
          slug: match.slug,
          code: overrides.code ?? "00",
          name: stripHtml(match.title.rendered) || overrides.name || "ELTRA Solution",
          category: overrides.category ?? overrides.tagline ?? "",
          tagline: overrides.tagline ?? overrides.category ?? "",
          description: overrides.description ?? "",
          features: normalizeArray(overrides.features),
          industries: normalizeArray(overrides.industries),
          cta: overrides.cta ?? "Learn more",
          accent: isAccent(overrides.accent) ? overrides.accent : "red",
        };
      });

    return [...merged, ...extra];
  },
);

function normalizeArray(value: string[] | string | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return value
    .split(/\r?\n|,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function isAccent(value: unknown): value is Solution["accent"] {
  return value === "red" || value === "gold" || value === "navy";
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .trim();
}
