export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["background.png","cursor.png","spacecoast.ogg"]),
	mimeTypes: {".png":"image/png",".ogg":"audio/ogg"},
	_: {
		client: {start:"_app/immutable/entry/start.BFIkd950.js",app:"_app/immutable/entry/app.Cnyuxde6.js",imports:["_app/immutable/entry/start.BFIkd950.js","_app/immutable/chunks/3z1Mx8L2.js","_app/immutable/chunks/D0Zul-X_.js","_app/immutable/chunks/QL6mzB6Z.js","_app/immutable/entry/app.Cnyuxde6.js","_app/immutable/chunks/D0Zul-X_.js","_app/immutable/chunks/BR_Ix83V.js","_app/immutable/chunks/DK3VxfBc.js","_app/immutable/chunks/QL6mzB6Z.js","_app/immutable/chunks/agqt05zr.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('../output/server/nodes/0.js')),
			__memo(() => import('../output/server/nodes/1.js')),
			__memo(() => import('../output/server/nodes/2.js'))
		],
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/favicon.png",
				pattern: /^\/favicon\.png\/?$/,
				params: [],
				page: null,
				endpoint: __memo(() => import('../output/server/entries/endpoints/favicon.png/_server.ts.js'))
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();

export const prerendered = new Set([]);

export const base_path = "";
