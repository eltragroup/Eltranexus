import { a as require_jsx_runtime, n as useSuspenseQuery } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { n as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as solutionsQuery } from "./routes-DVZAa1ty.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CqxEC--N.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const { data: solutions } = useSuspenseQuery(solutionsQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative overflow-hidden pt-32 pb-20 px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 z-0 opacity-40 nexus-grid-bg" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -top-40 left-1/2 z-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute top-1/3 -right-40 z-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-7xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EcosystemGrid, { solutions }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeaturedPlatform, {})]
			})
		]
	});
}
function EcosystemGrid({ solutions }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "ecosystem",
		className: "mb-32 scroll-mt-32",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			eyebrow: "Ecosystem / 06 Modules",
			title: "The ELTRA Divisions",
			description: "Each module operates independently, yet together they form a single business ecosystem. Click any module to enter its capability."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
			children: solutions.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolutionCard, {
				solution: s,
				index: i
			}, s.slug))
		})]
	});
}
function SolutionCard({ solution, index }) {
	const accentClass = "text-white/75";
	const barClass = solution.accent === "gold" ? "group-hover:bg-white/60" : solution.accent === "navy" ? "group-hover:bg-white/60" : "group-hover:bg-white/60";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 16
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-40px"
		},
		transition: {
			duration: .5,
			delay: index * .06,
			ease: [
				.19,
				1,
				.22,
				1
			]
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/solutions/$slug",
			params: { slug: solution.slug },
			className: "banner-card group relative flex h-full flex-col p-8 rounded-[32px] border border-white/10 shadow-lg transition-all hover:border-primary/40 hover:shadow-glow-primary",
			style: {
				backgroundColor: solution.accent === "gold" ? "rgba(232,198,161,0.95)" : solution.accent === "navy" ? "rgba(31,58,95,0.95)" : "rgba(153,0,0,0.95)",
				backgroundImage: `url('/assets/banner-${solution.slug}.png')`
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `font-display text-xs tracking-widest mb-4 ${accentClass}`,
					children: [
						solution.code,
						" — ",
						solution.category.split(" & ")[0].toUpperCase()
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl font-medium mb-3",
					children: solution.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-6 text-sm leading-relaxed text-white/85",
					children: solution.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-px w-full max-w-[60%] bg-white/20 transition-colors ${barClass}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })]
				})
			]
		})
	});
}
function FeaturedPlatform() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "platforms",
		className: "mb-32 grid scroll-mt-32 items-center gap-12 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "glass-panel-strong relative aspect-video w-full overflow-hidden",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 nexus-grid-bg opacity-40" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex h-full flex-col justify-between p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-eyebrow text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "BidOS Interface" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-block h-1.5 w-1.5 bg-accent animate-pulse-dot" }), "Live"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-3",
								children: [
									68,
									82,
									45
								].map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "border border-border bg-black/30 p-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "text-eyebrow text-muted-foreground",
											children: ["Track 0", i + 1]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 font-display text-2xl",
											children: [v, "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 h-1 w-full bg-white/10",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-full bg-primary",
												style: { width: `${v}%` }
											})
										})
									]
								}, i))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-8 gap-1",
								children: Array.from({ length: 32 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-6",
									style: { background: i % 5 === 0 ? "oklch(0.42 0.22 25 / 0.7)" : i % 3 === 0 ? "oklch(0.88 0.09 75 / 0.4)" : "oklch(1 0 0 / 0.06)" }
								}, i))
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute -bottom-6 -left-6 hidden border border-border bg-background/90 p-5 backdrop-blur-xl md:block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-display text-2xl font-medium",
					children: "98.4%"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-eyebrow text-muted-foreground",
					children: "Reporting Accuracy"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-block border border-accent/30 bg-accent/10 px-2.5 py-1 text-eyebrow text-accent",
				children: "Featured Platform"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-6 font-display text-4xl font-medium",
				children: "BidOS — Tender intelligence redefined"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground",
				children: "Our flagship intelligence platform centralizes tender discovery, AI-assisted document review and bid management into a single operational console."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 space-y-4",
				children: [
					"AI-powered tender discovery across public and private markets",
					"Automated compliance and eligibility screening",
					"Bid analytics with win-rate forecasting"
				].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-3 text-sm text-foreground/80",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 inline-block h-1 w-1 shrink-0 bg-accent" }), item]
				}, item))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/solutions/$slug",
				params: { slug: "eltra-bidos" },
				className: "group mt-10 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-widest text-accent",
				children: ["Enter BidOS", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px w-8 bg-accent transition-all group-hover:w-12" })]
			})
		] })]
	});
}
function SectionHeader({ eyebrow, title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 md:grid-cols-[auto_1fr] md:items-end md:gap-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "text-eyebrow text-accent",
			children: eyebrow
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-3 font-display text-3xl font-medium md:text-4xl",
			children: title
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "max-w-[54ch] text-sm text-muted-foreground md:text-base",
			children: description
		})]
	});
}
//#endregion
export { HomePage as component };
