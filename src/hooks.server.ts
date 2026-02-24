import type { Handle } from "@sveltejs/kit";
import { redirect } from "@sveltejs/kit";
import { redirects } from "$lib/index";

export const handle: Handle = async ({ event, resolve }) => {
  const currentPath = event.url.pathname;
  const match = Object.values(redirects).find((r) => r.path === currentPath);

  if (match) {
    throw redirect(301, match.link);
  }

  const response = await resolve(event);

  response.headers.set(
    "Content-Security-Policy",
    "frame-ancestors 'self'"
  );

  return response;
};