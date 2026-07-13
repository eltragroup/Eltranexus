import { o as __toESM } from "../_runtime.mjs";
import { t as CONTACT_TRACKS } from "./eltra-data-C951u6j4.mjs";
import { a as require_jsx_runtime, o as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route } from "./contact-A2p3Cu6v.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { r as ArrowRight, t as Check } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-C_RzjUVf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const { track: initialTrack } = Route.useSearch();
	const [track, setTrack] = (0, import_react.useState)(initialTrack && CONTACT_TRACKS.find((t) => t.id === initialTrack) ? initialTrack : CONTACT_TRACKS[0].id);
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const activeTrack = CONTACT_TRACKS.find((t) => t.id === track) ?? CONTACT_TRACKS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative overflow-hidden pt-32 pb-24 px-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 z-0 nexus-grid-bg opacity-30" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -top-40 left-1/3 z-0 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 mx-auto max-w-6xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-eyebrow text-accent",
							children: "Contact Experience"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-4 font-display text-5xl font-light leading-[1.05] md:text-6xl",
							children: [
								"Route your request to the",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-primary font-medium",
									children: "right division."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-lg text-muted-foreground",
							children: "Select the objective closest to your engagement. An ELTRA specialist will respond within one business day."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-16 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-eyebrow mb-4 text-muted-foreground",
							children: "Select track"
						}), CONTACT_TRACKS.map((t) => {
							const active = t.id === track;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								onClick: () => setTrack(t.id),
								className: `group flex w-full items-center justify-between border p-4 text-left text-sm transition-all ${active ? "border-primary/60 bg-primary/5 text-foreground" : "border-border bg-white/[0.02] hover:border-primary/30"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "truncate font-medium",
										children: t.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-eyebrow mt-1 text-muted-foreground",
										children: t.division
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `shrink-0 h-2 w-2 rounded-full transition-colors ${active ? "bg-primary animate-pulse-dot" : "bg-white/20"}` })]
							}, t.id);
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.form, {
						initial: {
							opacity: 0,
							y: 12
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .4 },
						onSubmit: (e) => {
							e.preventDefault();
							setSubmitted(true);
						},
						className: "glass-panel-strong p-8 md:p-10 shadow-glow-primary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-8 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-eyebrow text-accent",
								children: "Routing to"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 font-display text-xl",
								children: activeTrack.division
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-eyebrow text-muted-foreground hidden sm:block",
								children: "Secure channel"
							})]
						}), submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col items-start gap-4 py-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid size-12 place-items-center border border-accent/40 bg-accent/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5 text-accent" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-display text-2xl",
									children: "Request received."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "max-w-sm text-sm text-muted-foreground",
									children: [
										"A specialist from the ",
										activeTrack.division,
										" team will reach out within one business day."
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/",
									className: "mt-4 inline-flex items-center gap-2 text-eyebrow text-accent",
									children: ["Return to the Nexus ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5" })]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-6 md:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Full name",
									name: "name",
									required: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Corporate email",
									name: "email",
									type: "email",
									required: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Organization",
									name: "org",
									required: true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
									label: "Role",
									name: "role"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Country",
										name: "country"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "block",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-eyebrow text-muted-foreground",
											children: "Briefing"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											name: "message",
											rows: 4,
											required: true,
											className: "mt-2 w-full border-b border-input bg-transparent py-2 text-sm text-foreground focus:border-primary focus:outline-none",
											placeholder: "Describe the engagement, timeline and key outcomes you're pursuing."
										})]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2 mt-2 flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "By submitting you agree to ELTRA's contact policy."
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										className: "inline-flex items-center gap-3 bg-primary px-6 py-3 font-display text-xs font-bold uppercase tracking-widest text-primary-foreground hover:brightness-110",
										children: ["Initialize consultation", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
									})]
								})
							]
						})]
					}, activeTrack.id)]
				})]
			})
		]
	});
}
function Field({ label, name, type = "text", required }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-eyebrow text-muted-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			name,
			type,
			required,
			className: "mt-2 w-full border-b border-input bg-transparent py-2 text-sm text-foreground focus:border-primary focus:outline-none"
		})]
	});
}
//#endregion
export { ContactPage as component };
