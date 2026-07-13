import { t as queryOptions } from "../_libs/react+tanstack__react-query.mjs";
import { t as getInsights } from "./eltra.functions-Cp4_9zqM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/insights-1ajqf24Q.js
var insightsQuery = queryOptions({
	queryKey: ["insights"],
	queryFn: () => getInsights()
});
//#endregion
export { insightsQuery as t };
