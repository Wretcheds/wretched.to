

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.cwBKX1Oa.js","_app/immutable/chunks/DK3VxfBc.js","_app/immutable/chunks/D0Zul-X_.js","_app/immutable/chunks/nwCB_PTP.js"];
export const stylesheets = ["_app/immutable/assets/0.D8FRWuvA.css"];
export const fonts = [];
