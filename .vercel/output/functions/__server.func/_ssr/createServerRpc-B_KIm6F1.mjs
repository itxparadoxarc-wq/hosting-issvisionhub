import { i as TSS_SERVER_FUNCTION } from "./server-DbZ7BwFc.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createServerRpc-B_KIm6F1.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createServerRpc as t };
