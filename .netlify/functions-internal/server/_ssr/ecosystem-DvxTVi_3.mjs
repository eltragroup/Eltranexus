import { a as require_jsx_runtime, n as useSuspenseQuery } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { n as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as solutionsQuery } from "./ecosystem-DjaZvVpn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ecosystem-DvxTVi_3.js
var import_jsx_runtime = require_jsx_runtime();
function EcosystemPage() {
	const { data: solutions } = useSuspenseQuery(solutionsQuery);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "relative pt-32 pb-20 px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative z-10 mx-auto max-w-7xl",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-32 scroll-mt-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-eyebrow text-accent",
						children: "Ecosystem / 06 Modules"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-3xl font-medium md:text-4xl",
						children: "The ELTRA Divisions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-[54ch] text-sm text-muted-foreground md:text-base",
						children: "Each module operates independently, yet together they form a single business ecosystem. Click any module to enter its capability."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: solutions.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolutionCard, {
						solution: s,
						index: i
					}, s.slug))
				})]
			})
		})
	});
}
function SolutionCard({ solution, index }) {
	const accentClass = solution.accent === "gold" ? "text-accent" : solution.accent === "navy" ? "text-foreground" : "text-primary";
	const barClass = solution.accent === "gold" ? "group-hover:bg-accent/40" : solution.accent === "navy" ? "group-hover:bg-navy/60" : "group-hover:bg-primary/50";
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
			className: `banner-card group relative flex h-full flex-col p-8 transition-all rounded-[32px] border border-white/10 shadow-lg hover:border-primary/40 hover:shadow-glow-primary`,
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
//#endregion
export { EcosystemPage as component };
