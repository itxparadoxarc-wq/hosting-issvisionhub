import { i as TSS_SERVER_FUNCTION } from "./server-jAYv-3ma.mjs";
// node_modules/.nitro/vite/services/ssr/assets/createServerRpc-2uWX3aop.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
export { createServerRpc as t };
