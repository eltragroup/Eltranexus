import { a as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as Route } from "./solutions._slug-B31vX8XC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/solutions._slug-B335584M.js
var import_jsx_runtime = require_jsx_runtime();
function SolutionNotFound() {
	const { slug } = Route.useParams();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-3xl px-6 pt-40 pb-24 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-eyebrow text-accent",
				children: "Module unavailable"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-4 font-display text-3xl font-medium",
				children: [
					"\"",
					slug,
					"\" is not part of the ELTRA Nexus"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				hash: "ecosystem",
				className: "mt-8 inline-flex items-center gap-3 border border-primary/40 px-6 py-3 text-xs font-display font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-primary-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " Back to ecosystem"]
			})
		]
	});
}
//#endregion
export { SolutionNotFound as notFoundComponent };
