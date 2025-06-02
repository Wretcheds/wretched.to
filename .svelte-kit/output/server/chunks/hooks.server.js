import { r as redirect } from "./index.js";
const redirects = {
  "YouTube": {
    path: "/youtube",
    link: "https://www.youtube.com/channel/UCyJ1fpLNDy9Y6bC9hYOnjqg"
  },
  "X": {
    path: "/x",
    link: "https://x.com/IxWretched"
  }
};
const handle = async ({ event, resolve }) => {
  const currentPath = event.url.pathname;
  const match = Object.values(redirects).find((r) => r.path === currentPath);
  if (match) {
    throw redirect(301, match.link);
  }
  return resolve(event);
};
export {
  handle
};
