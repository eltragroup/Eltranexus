import { n as SOLUTIONS } from "./eltra-data-C951u6j4.mjs";
import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eltra.functions-DZ9Sip0L.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getInsights_createServerFn_handler = createServerRpc({
	id: "2f609f2638bc9bd1f1fd3fdd58ef239e31dc411884ce50eeb35ff867d4b8d12c",
	name: "getInsights",
	filename: "src/lib/eltra.functions.ts"
}, (opts) => getInsights.__executeServer(opts));
var getInsights = createServerFn({ method: "GET" }).handler(getInsights_createServerFn_handler, async () => {
	const { fetchLatestPosts } = await import("./wordpress.server-C__sYdbx.mjs");
	return (await fetchLatestPosts(3)).map((p) => ({
		id: p.id,
		slug: p.slug,
		title: stripHtml(p.title.rendered),
		excerpt: stripHtml(p.excerpt.rendered).slice(0, 180),
		date: p.date,
		link: p.link,
		image: p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null
	}));
});
var getSiteLogo_createServerFn_handler = createServerRpc({
	id: "80d4b51cbf516404fb7d75996e6e3e4f799d02acbd14ed03c7cdb561d4a24ee0",
	name: "getSiteLogo",
	filename: "src/lib/eltra.functions.ts"
}, (opts) => getSiteLogo.__executeServer(opts));
var getSiteLogo = createServerFn({ method: "GET" }).handler(getSiteLogo_createServerFn_handler, async () => {
	const { fetchSiteLogo } = await import("./wordpress.server-C__sYdbx.mjs");
	return await fetchSiteLogo();
});
var getSolutions_createServerFn_handler = createServerRpc({
	id: "6bd14ecaf17a94f9818f1d418fde13d151cf459786f6aa6774671537cd90560d",
	name: "getSolutions",
	filename: "src/lib/eltra.functions.ts"
}, (opts) => getSolutions.__executeServer(opts));
var getSolutions = createServerFn({ method: "GET" }).handler(getSolutions_createServerFn_handler, async () => {
	const { fetchCPT } = await import("./wordpress.server-C__sYdbx.mjs");
	const remote = await fetchCPT("eltra-solutions");
	if (remote.length === 0) return SOLUTIONS;
	const remoteBySlug = new Map(remote.map((r) => [r.slug, r]));
	const existingSlugs = /* @__PURE__ */ new Set();
	const merged = SOLUTIONS.map((base) => {
		const match = remoteBySlug.get(base.slug);
		existingSlugs.add(base.slug);
		if (!match) return base;
		const overrides = {
			...match.acf,
			...match.meta
		};
		return {
			...base,
			...overrides,
			name: stripHtml(match.title.rendered) || base.name
		};
	});
	const extra = remote.filter((r) => !existingSlugs.has(r.slug)).map((match) => {
		const overrides = {
			...match.acf,
			...match.meta
		};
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
			accent: isAccent(overrides.accent) ? overrides.accent : "red"
		};
	});
	return [...merged, ...extra];
});
function normalizeArray(value) {
	if (!value) return [];
	if (Array.isArray(value)) return value;
	return value.split(/\r?\n|,\s*/).map((item) => item.trim()).filter(Boolean);
}
function isAccent(value) {
	return value === "red" || value === "gold" || value === "navy";
}
function stripHtml(html) {
	return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&#8217;/g, "'").replace(/&#8220;|&#8221;/g, "\"").trim();
}
//#endregion
export { getInsights_createServerFn_handler, getSiteLogo_createServerFn_handler, getSolutions_createServerFn_handler };
