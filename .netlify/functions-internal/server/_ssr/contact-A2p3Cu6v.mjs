import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-A2p3Cu6v.js
var $$splitComponentImporter = () => import("./contact-C_RzjUVf.mjs");
var searchSchema = objectType({ track: stringType().optional() });
var Route = createFileRoute("/contact")({
	head: () => ({ meta: [
		{ title: "Contact ELTRA Group — Request Consultation" },
		{
			name: "description",
			content: "Route your request to the right ELTRA division: procurement, sourcing, IT, software, digital transformation or BidOS."
		},
		{
			property: "og:title",
			content: "Contact ELTRA Group"
		},
		{
			property: "og:description",
			content: "Reach ELTRA's specialized divisions for procurement, technology and digital transformation engagements."
		}
	] }),
	validateSearch: (raw) => searchSchema.parse(raw),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
