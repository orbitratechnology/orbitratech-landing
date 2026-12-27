import { jsonNotFound, markdownNotFound } from '@/lib/api/errors';
import { preflightResponse, prefersMarkdown } from '@/lib/md/http';

// Catches every /api path without its own route, so API clients get a
// structured error instead of the HTML 404 page.
function notFound(request: Request) {
  const { pathname } = new URL(request.url);
  return prefersMarkdown(request.headers.get('accept'))
    ? markdownNotFound(pathname)
    : jsonNotFound(pathname);
}

export {
  notFound as DELETE,
  notFound as GET,
  notFound as PATCH,
  notFound as POST,
  notFound as PUT,
};

export function OPTIONS() {
  return preflightResponse();
}
