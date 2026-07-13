import { a as require_jsx_runtime, n as useSuspenseQuery } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { i as ArrowLeft, r as ArrowRight, t as Check } from "../_libs/lucide-react.mjs";
import { n as solutionsQuery, t as Route } from "./solutions._slug-B31vX8XC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/solutions._slug-CE-0X-ii.js
var import_jsx_runtime = require_jsx_runtime();
function SolutionDetail() {
	const { data: solutions } = useSuspenseQuery(solutionsQuery);
	const { slug } = Route.useParams();
	const solution = solutions.find((s) => s.slug === slug);
	const others = solutions.filter((s) => s.slug !== slug);
	const accentText = solution.accent === "gold" ? "text-accent" : solution.accent === "navy" ? "text-foreground" : "text-primary";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative overflow-hidden pt-32 pb-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 z-0 nexus-grid-bg opacity-30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -top-40 left-1/2 z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-7xl px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/",
						hash: "ecosystem",
						className: "inline-flex items-center gap-2 text-eyebrow text-muted-foreground hover:text-accent",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-3.5" }), " Back to Nexus"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.header, {
						initial: {
							opacity: 0,
							y: 16
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							duration: .5,
							ease: [
								.19,
								1,
								.22,
								1
							]
						},
						className: "mt-8 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `font-display text-xs tracking-widest ${accentText}`,
								children: [
									"MODULE ",
									solution.code,
									" — ",
									solution.category.toUpperCase()
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-4 font-display text-5xl font-light leading-[1.05] md:text-6xl",
								children: solution.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground",
								children: solution.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-10 flex flex-wrap gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									search: { track: solution.slug },
									className: "group inline-flex items-center gap-3 bg-primary px-8 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground shadow-glow-primary hover:brightness-110",
									children: [solution.cta, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									hash: "ecosystem",
									className: "inline-flex items-center gap-3 border border-border px-8 py-4 font-display text-sm font-bold uppercase tracking-widest hover:bg-white/5",
									children: "Compare Modules"
								})]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "glass-panel-strong relative aspect-square w-full overflow-hidden p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 nexus-grid-bg opacity-30" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 opacity-60",
									style: { background: solution.accent === "gold" ? "radial-gradient(circle at 30% 30%, oklch(0.88 0.09 75 / 0.25), transparent 60%)" : solution.accent === "navy" ? "radial-gradient(circle at 30% 30%, oklch(0.32 0.06 255 / 0.5), transparent 60%)" : "radial-gradient(circle at 30% 30%, oklch(0.42 0.22 25 / 0.3), transparent 60%)" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative flex h-full flex-col justify-between",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "text-eyebrow text-muted-foreground",
											children: "Capability signature"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `font-display text-[9rem] leading-none font-light ${accentText}`,
											children: solution.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-3 gap-1",
											children: Array.from({ length: 24 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-1.5",
												style: { background: (i + solution.code.length) % 4 === 0 ? "oklch(0.42 0.22 25 / 0.7)" : (i + solution.code.length) % 3 === 0 ? "oklch(0.88 0.09 75 / 0.5)" : "oklch(1 0 0 / 0.08)" }
											}, i))
										})
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-24 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-eyebrow text-accent",
							children: "Capabilities"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-3xl font-medium",
							children: "What this module delivers"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
							children: solution.features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
								initial: {
									opacity: 0,
									y: 8
								},
								whileInView: {
									opacity: 1,
									y: 0
								},
								viewport: { once: true },
								transition: {
									delay: i * .04,
									duration: .4
								},
								className: "glass-panel flex items-start gap-3 p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: `mt-0.5 size-4 shrink-0 ${accentText}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm text-foreground/90",
									children: f
								})]
							}, f))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-24 border-y border-border py-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-6 text-eyebrow text-muted-foreground",
							children: "Industries served"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-x-8 gap-y-3",
							children: solution.industries.map((ind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-sm font-medium tracking-tight",
								children: ind
							}, ind))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-24",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-10 flex items-end justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-medium",
								children: "Explore adjacent modules"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								hash: "ecosystem",
								className: "text-eyebrow text-accent hover:brightness-110",
								children: "View all →"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: others.slice(0, 3).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/solutions/$slug",
								params: { slug: s.slug },
								className: "glass-panel group flex flex-col p-6 transition-all hover:border-primary/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-eyebrow text-muted-foreground",
										children: s.code
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 font-display text-lg font-medium",
										children: s.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 text-xs text-muted-foreground line-clamp-2",
										children: s.tagline
									})
								]
							}, s.slug))
						})]
					})
				]
			})
		]
	});
}
//#endregion
export { SolutionDetail as component };
