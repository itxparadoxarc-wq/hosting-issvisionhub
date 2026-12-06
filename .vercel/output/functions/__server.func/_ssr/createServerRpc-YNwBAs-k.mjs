import { i as TSS_SERVER_FUNCTION } from "./server-B__M5a3d.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createServerRpc-YNwBAs-k.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createServerRpc as t };
