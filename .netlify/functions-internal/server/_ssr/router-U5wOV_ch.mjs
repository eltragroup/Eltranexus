import { o as __toESM } from "../_runtime.mjs";
import { n as SOLUTIONS } from "./eltra-data-C951u6j4.mjs";
import { a as require_jsx_runtime, i as QueryClientProvider, o as require_react, r as useQuery } from "../_libs/react+tanstack__react-query.mjs";
import { c as HeadContent, d as Outlet, f as lazyRouteComponent, g as useRouter, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$6 } from "./contact-A2p3Cu6v.mjs";
import { n as getSiteLogo } from "./eltra.functions-Cp4_9zqM.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as solutionsQuery } from "./ecosystem-DjaZvVpn.mjs";
import { t as insightsQuery } from "./insights-1ajqf24Q.mjs";
import { t as solutionsQuery$1 } from "./routes-DVZAa1ty.mjs";
import { t as Route$7 } from "./solutions._slug-B31vX8XC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-U5wOV_ch.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D5o1Zu0L.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-eyebrow text-accent mb-4",
					children: "Signal lost"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-display font-light text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-display font-medium text-foreground",
					children: "This node is off the grid"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for is not part of the ELTRA Nexus."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center gap-3 border border-primary/40 text-primary px-6 py-3 text-xs font-display font-bold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors",
						children: "Return to Nexus"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-eyebrow text-primary mb-4",
					children: "System interrupt"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-display font-medium text-foreground",
					children: "Something disrupted this transmission"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "Refresh to reinitialize the connection, or return to the Nexus."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center bg-primary px-5 py-3 text-xs font-display font-bold uppercase tracking-widest text-primary-foreground hover:brightness-110 transition",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center border border-border px-5 py-3 text-xs font-display font-bold uppercase tracking-widest text-foreground hover:bg-white/5 transition-colors",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$5 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "ELTRA Group — Integrated business solutions for modern organizations" },
			{
				name: "description",
				content: "ELTRA Group is an enterprise solutions ecosystem covering procurement, sourcing, IT infrastructure, software development, digital transformation and tender intelligence."
			},
			{
				name: "author",
				content: "ELTRA Group"
			},
			{
				name: "theme-color",
				content: "#1F3A5F"
			},
			{
				property: "og:title",
				content: "ELTRA Group — Integrated business solutions"
			},
			{
				property: "og:description",
				content: "One partner. Multiple business solutions. Explore the ELTRA Nexus ecosystem for procurement, technology, software and digital transformation."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: "ELTRA Group"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/assets/eltra-logo.png",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/assets/eltra-logo.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "bg-background text-foreground antialiased",
			children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})]
		})]
	});
}
function RootComponent() {
	const { queryClient } = Route$5.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteNav, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
			]
		})
	});
}
function SiteNav() {
	const { data: logo } = useQuery({
		queryKey: ["site-logo"],
		queryFn: () => getSiteLogo(),
		staleTime: 5 * 6e4
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		className: "fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-7xl -translate-x-1/2 border border-border/20 bg-white/95 backdrop-blur-xl shadow-lg rounded-[48px]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid h-20 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 md:flex md:justify-between",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "flex min-w-0 items-center gap-2 font-display text-xl font-bold tracking-tighter",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: logo?.url ?? "/assets/eltra-logo.png",
						alt: logo?.alt ?? "ELTRA Group logo",
						className: "h-9 w-auto max-w-[180px] object-contain"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden gap-8 text-sm font-medium text-[#990000] md:flex",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/ecosystem",
							className: "hover:text-foreground transition-colors",
							children: "Ecosystem"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/platforms",
							className: "hover:text-foreground transition-colors",
							children: "Platforms"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/insights",
							className: "hover:text-foreground transition-colors",
							children: "Insights"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					className: "justify-self-end whitespace-nowrap border border-primary/40 px-4 py-2 text-[11px] font-display font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground transition-all sm:px-5",
					children: "Contact Us"
				})
			]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "mx-auto mt-24 w-[calc(100%-2rem)] max-w-7xl rounded-[50px] border border-border/20 bg-white/95 px-6 py-12 shadow-xl",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-6 md:grid-cols-[1fr_auto] md:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-display text-sm font-bold tracking-tight",
					children: ["ELTRA ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-primary",
						children: "GROUP"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs tracking-wider text-muted-foreground",
					children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ELTRA Group. Integrated business solutions for modern organizations."
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-6 text-[10px] font-display font-bold uppercase tracking-widest text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						className: "hover:text-accent",
						children: "Security"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#",
						className: "hover:text-accent",
						children: "Governance"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "hover:text-accent",
						children: "Contact"
					})
				]
			})]
		})
	});
}
var BASE_URL = "";
var Route$4 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = [
		`<?xml version="1.0" encoding="UTF-8"?>`,
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
		...[
			{
				path: "/",
				changefreq: "weekly",
				priority: "1.0"
			},
			{
				path: "/contact",
				changefreq: "monthly",
				priority: "0.7"
			},
			...SOLUTIONS.map((s) => ({
				path: `/solutions/${s.slug}`,
				changefreq: "monthly",
				priority: "0.8"
			}))
		].map((e) => [
			`  <url>`,
			`    <loc>${BASE_URL}${e.path}</loc>`,
			e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
			e.priority ? `    <priority>${e.priority}</priority>` : null,
			`  </url>`
		].filter(Boolean).join("\n")),
		`</urlset>`
	].join("\n");
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
var $$splitComponentImporter$3 = () => import("./platforms-CzImVl08.mjs");
var Route$3 = createFileRoute("/platforms")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./insights-DbpiB4yP.mjs");
var Route$2 = createFileRoute("/insights")({
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(insightsQuery);
	},
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./ecosystem-DvxTVi_3.mjs");
var Route$1 = createFileRoute("/ecosystem")({
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(solutionsQuery);
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./routes-CqxEC--N.mjs");
var Route = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "ELTRA Group — Building smarter organizations through technology & procurement" },
		{
			name: "description",
			content: "Enter the ELTRA Nexus: procurement, sourcing, IT infrastructure, software development, digital transformation and tender intelligence — one enterprise partner."
		},
		{
			property: "og:title",
			content: "ELTRA Group — The Nexus Experience"
		},
		{
			property: "og:description",
			content: "One partner. Multiple business solutions. Explore ELTRA Procure, Source, Compute, Dev, Digitize and BidOS."
		}
	] }),
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(solutionsQuery$1);
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var SitemapDotxmlRoute = Route$4.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$5
});
var PlatformsRoute = Route$3.update({
	id: "/platforms",
	path: "/platforms",
	getParentRoute: () => Route$5
});
var InsightsRoute = Route$2.update({
	id: "/insights",
	path: "/insights",
	getParentRoute: () => Route$5
});
var EcosystemRoute = Route$1.update({
	id: "/ecosystem",
	path: "/ecosystem",
	getParentRoute: () => Route$5
});
var ContactRoute = Route$6.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$5
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	ContactRoute,
	EcosystemRoute,
	InsightsRoute,
	PlatformsRoute,
	SitemapDotxmlRoute,
	SolutionsSlugRoute: Route$7.update({
		id: "/solutions/$slug",
		path: "/solutions/$slug",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
