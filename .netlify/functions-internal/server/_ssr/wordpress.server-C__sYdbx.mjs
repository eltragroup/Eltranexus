//#region node_modules/.nitro/vite/services/ssr/assets/wordpress.server-C__sYdbx.js
var WP_BASE = process.env.WORDPRESS_BASE_URL || "https://eltragroup.com";
async function wpFetch(path, query = {}) {
	const wpKey = process.env.WORDPRESS_API_KEY;
	const wpUser = process.env.WORDPRESS_USERNAME;
	const wpPassword = process.env.WORDPRESS_PASSWORD;
	const qs = new URLSearchParams(Object.entries(query).map(([k, v]) => [k, String(v)])).toString();
	const url = `${WP_BASE.replace(/\/$/, "")}/wp-json/wp/v2${path}${qs ? `?${qs}` : ""}`;
	const headers = {};
	if (wpKey) if (/^Bearer\s+/i.test(wpKey) || /^Basic\s+/i.test(wpKey)) headers["Authorization"] = wpKey;
	else if (wpKey.includes(":")) headers["Authorization"] = `Basic ${Buffer.from(wpKey, "utf8").toString("base64")}`;
	else headers["Authorization"] = `Bearer ${wpKey}`;
	else if (wpUser && wpPassword) headers["Authorization"] = `Basic ${Buffer.from(`${wpUser}:${wpPassword}`, "utf8").toString("base64")}`;
	const res = await fetch(url, {
		method: "GET",
		headers
	});
	if (!res.ok) {
		const body = await res.text();
		throw new Error(`WordPress ${res.status}: ${body.slice(0, 200)}`);
	}
	return await res.json();
}
async function fetchLatestPosts(perPage = 3) {
	try {
		return await wpFetch("/posts", {
			per_page: perPage,
			status: "publish",
			_embed: "wp:featuredmedia"
		});
	} catch (err) {
		console.warn("[wp] fetchLatestPosts failed:", err.message);
		return [];
	}
}
async function fetchCPT(restBase, query = {}) {
	try {
		return await wpFetch(`/${restBase}`, {
			per_page: 20,
			...query
		});
	} catch (err) {
		console.warn(`[wp] fetchCPT(${restBase}) failed:`, err.message);
		return [];
	}
}
async function fetchSiteLogo() {
	try {
		const settings = await wpFetch("/settings");
		const mediaId = settings.site_logo || settings.site_icon;
		if (mediaId) {
			const media = await wpFetch(`/media/${mediaId}`);
			return {
				url: media.media_details?.sizes?.medium?.source_url ?? media.source_url,
				alt: media.alt_text || settings.title || "Site logo"
			};
		}
		if (settings.site_icon_url) return {
			url: settings.site_icon_url,
			alt: settings.title || "Site logo"
		};
		return null;
	} catch (err) {
		console.warn("[wp] fetchSiteLogo failed:", err.message);
		return null;
	}
}
//#endregion
export { fetchCPT, fetchLatestPosts, fetchSiteLogo };
