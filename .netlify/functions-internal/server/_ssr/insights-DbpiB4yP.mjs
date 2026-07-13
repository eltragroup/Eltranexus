import { a as require_jsx_runtime, n as useSuspenseQuery } from "../_libs/react+tanstack__react-query.mjs";
import { n as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as insightsQuery } from "./insights-1ajqf24Q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/insights-DbpiB4yP.js
var import_jsx_runtime = require_jsx_runtime();
function InsightsPage() {
	const { data: insights } = useSuspenseQuery(insightsQuery);
	const items = insights.length ? insights : Array.from({ length: 3 }).map((_, i) => ({
		id: -i,
		slug: `placeholder-${i}`,
		title: [
			"Modernizing procurement across the public sector",
			"Building resilient IT infrastructure for regulated industries",
			"From paper to platform: a records digitization playbook"
		][i],
		excerpt: "Insights and case studies from ELTRA engagements. Published editorial coming soon.",
		date: (/* @__PURE__ */ new Date()).toISOString(),
		link: "#",
		image: null
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "relative pt-32 pb-20 px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative z-10 mx-auto max-w-7xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "insights",
				className: "mb-32 scroll-mt-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-eyebrow text-accent",
						children: "Insights"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-3xl font-medium md:text-4xl",
						children: "Intelligence from the field"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-[54ch] text-sm text-muted-foreground md:text-base",
						children: "Case briefings, sector research and platform notes from ELTRA engagements — published from the ELTRA WordPress editorial system."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid grid-cols-1 gap-6 md:grid-cols-3",
					children: items.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: post.link,
						target: post.link.startsWith("http") ? "_blank" : void 0,
						rel: "noreferrer",
						className: "glass-panel group flex flex-col overflow-hidden transition-all hover:border-primary/40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative aspect-video w-full overflow-hidden bg-surface-2",
							children: [post.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: post.image,
								alt: post.title,
								loading: "lazy",
								className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 nexus-grid-bg opacity-50" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-eyebrow mb-3 text-muted-foreground",
									children: new Date(post.date).toLocaleDateString()
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-lg font-medium leading-snug",
									children: post.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 line-clamp-3 text-sm text-muted-foreground",
									children: post.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-auto pt-6 flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-primary",
									children: ["Read briefing", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-3.5" })]
								})
							]
						})]
					}, post.id))
				})]
			})
		})
	});
}
//#endregion
export { InsightsPage as component };
