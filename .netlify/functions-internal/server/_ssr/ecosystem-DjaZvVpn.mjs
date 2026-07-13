import { t as queryOptions } from "../_libs/react+tanstack__react-query.mjs";
import { r as getSolutions } from "./eltra.functions-Cp4_9zqM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ecosystem-DjaZvVpn.js
var solutionsQuery = queryOptions({
	queryKey: ["solutions"],
	queryFn: () => getSolutions()
});
//#endregion
export { solutionsQuery as t };
