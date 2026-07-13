import { t as getServerFnById } from "../__23tanstack-start-server-fn-resolver-DN1Et42B.mjs";
import { c as createServerFn, i as TSS_SERVER_FUNCTION } from "./createServerFn-CIHAFgYl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/eltra.functions-Cp4_9zqM.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getInsights = createServerFn({ method: "GET" }).handler(createSsrRpc("2f609f2638bc9bd1f1fd3fdd58ef239e31dc411884ce50eeb35ff867d4b8d12c"));
var getSiteLogo = createServerFn({ method: "GET" }).handler(createSsrRpc("80d4b51cbf516404fb7d75996e6e3e4f799d02acbd14ed03c7cdb561d4a24ee0"));
var getSolutions = createServerFn({ method: "GET" }).handler(createSsrRpc("6bd14ecaf17a94f9818f1d418fde13d151cf459786f6aa6774671537cd90560d"));
//#endregion
export { getSiteLogo as n, getSolutions as r, getInsights as t };
