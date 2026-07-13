//#region node_modules/.nitro/vite/services/ssr/assets/__23tanstack-start-server-fn-resolver-DN1Et42B.js
var manifest = {
	"2f609f2638bc9bd1f1fd3fdd58ef239e31dc411884ce50eeb35ff867d4b8d12c": {
		functionName: "getInsights_createServerFn_handler",
		importer: () => import("./_ssr/eltra.functions-DZ9Sip0L.mjs")
	},
	"6bd14ecaf17a94f9818f1d418fde13d151cf459786f6aa6774671537cd90560d": {
		functionName: "getSolutions_createServerFn_handler",
		importer: () => import("./_ssr/eltra.functions-DZ9Sip0L.mjs")
	},
	"80d4b51cbf516404fb7d75996e6e3e4f799d02acbd14ed03c7cdb561d4a24ee0": {
		functionName: "getSiteLogo_createServerFn_handler",
		importer: () => import("./_ssr/eltra.functions-DZ9Sip0L.mjs")
	}
};
async function getServerFnById(id, access) {
	const serverFnInfo = manifest[id];
	if (!serverFnInfo) throw new Error("Server function info not found for " + id);
	const fnModule = serverFnInfo.module ?? await serverFnInfo.importer();
	if (!fnModule) throw new Error("Server function module not resolved for " + id);
	const action = fnModule[serverFnInfo.functionName];
	if (!action) throw new Error("Server function module export not resolved for serverFn ID: " + id);
	return action;
}
//#endregion
export { getServerFnById as t };
