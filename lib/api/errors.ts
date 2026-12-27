import { absoluteUrl, link, list } from '@/lib/md/format';
import { CORS_HEADERS, markdownResponse, prefersJson, prefersMarkdown } from '@/lib/md/http';
import { MARKDOWN_SKIPPED } from '@/lib/md/registry';

// Every error an agent can receive: JSON for API clients, markdown for clients
// that ask for it. The shape is documented as the Error schema in ./spec.ts.

export type ApiErrorCode = 'not_found' | 'method_not_allowed';

export type ApiError = {
  error: {
    /** Stable, machine-readable identifier. */
    code: ApiErrorCode;
    status: number;
    message: string;
    /** What to do next. */
    hint: string;
    documentation_url: string;
  };
};

export const DOCS_PATH = '/docs';

/** Escapes what could break out of inline code, so a URL cannot inject markdown. */
function safePath(path: string) {
  return path.replace(/[`\s<>[\]()\\]/g, encodeURIComponent);
}

export function jsonErrorResponse(
  error: Omit<ApiError['error'], 'documentation_url'>,
  headers: Record<string, string> = {},
) {
  const body: ApiError = { error: { ...error, documentation_url: absoluteUrl(DOCS_PATH) } };
  return new Response(JSON.stringify(body, null, 2), {
    status: error.status,
    headers: {
      ...CORS_HEADERS,
      'Content-Type': 'application/json; charset=utf-8',
      'X-Robots-Tag': 'noindex',
      'Cache-Control': 'no-store',
      Vary: 'Accept',
      ...headers,
    },
  });
}

export function jsonNotFound(path: string) {
  return jsonErrorResponse({
    code: 'not_found',
    status: 404,
    message: `Nothing exists at ${safePath(path)}.`,
    hint: `List every available page at ${absoluteUrl('/api/md/_catalog')}, or read the API description at ${absoluteUrl('/openapi.json')}.`,
  });
}

export function jsonMethodNotAllowed(method: string) {
  return jsonErrorResponse(
    {
      code: 'method_not_allowed',
      status: 405,
      message: `${method} is not supported. This API is read-only.`,
      hint: 'Repeat the request with GET or HEAD.',
    },
    { Allow: 'GET, HEAD, OPTIONS' },
  );
}

export function markdownNotFound(path: string) {
  const htmlOnly = MARKDOWN_SKIPPED.some((page) => page.path === path);

  const body = `# 404: Page not found

> ${
    htmlOnly
      ? `This page has no markdown version. Read it as HTML at ${absoluteUrl(path)}.`
      : `Nothing exists at \`${safePath(path)}\` on www.orbitratech.net. Check the URL, or start from one of the indexes below.`
  }

${list([
  `${link('llms.txt', '/llms.txt')}: every page, with a one-line description`,
  `${link('Markdown catalog', '/api/md/_catalog')}: the same list as JSON`,
  `${link('API documentation', DOCS_PATH)}: how to request pages as markdown`,
  `${link('Sitemap', '/sitemap.xml')}: every HTML page`,
  link('Home (markdown)', '/index.md'),
])}
`;
  return markdownResponse(body, { status: 404 });
}

/** The 404 a client asked for, or null when it should get the HTML page. */
export function negotiatedNotFound(accept: string | null, path: string) {
  if (prefersMarkdown(accept)) return markdownNotFound(path);
  if (prefersJson(accept)) return jsonNotFound(path);
  return null;
}
