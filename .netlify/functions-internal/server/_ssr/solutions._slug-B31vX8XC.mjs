import { t as queryOptions } from "../_libs/react+tanstack__react-query.mjs";
import { f as lazyRouteComponent, j as notFound, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as getSolutions } from "./eltra.functions-Cp4_9zqM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/solutions._slug-B31vX8XC.js
var solutionsQuery = queryOptions({
	queryKey: ["solutions"],
	queryFn: () => getSolutions()
});
var $$splitComponentImporter = () => import("./solutions._slug-CE-0X-ii.mjs");
var $$splitNotFoundComponentImporter = () => import("./solutions._slug-B335584M.mjs");
var Route = createFileRoute("/solutions/$slug")({
	head: (ctx) => {
		const s = ctx.loaderData?.solution;
		const title = s ? `${s.name} — ${s.category} | ELTRA Group` : "ELTRA Solution";
		const description = s?.description ?? "ELTRA Group solution.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			...s ? [] : [{
				name: "robots",
				content: "noindex"
			}]
		] };
	},
	loader: async ({ context, params }) => {
		const solution = (await context.queryClient.ensureQueryData(solutionsQuery)).find((s) => s.slug === params.slug);
		if (!solution) throw notFound();
		return { solution };
	},
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { solutionsQuery as n, Route as t };
