import { CONTACT_EMAIL, SITE_URL } from '@/lib/constants';
import type { ApiError } from './errors';

// Copy shared by the /docs page and its markdown twin.

export const DOCS_TITLE = 'Orbitra Tech API documentation';
export const DOCS_DESCRIPTION =
  'Reference for the Orbitra Tech API: a free, read-only HTTP API that returns GemFort, Worknet, and other orbitratech.net pages as markdown, with a JSON catalog. No key needed.';

export const DOCS_SCOPE =
  'This API covers the public content of this website, including the GemFort product page. It does not read or change data inside the GemFort app. GemFort, Worknet, Callnet, and Hermade have no public API, SDK, CLI, or MCP server.';

export const DOCS_AUTH =
  'No API key or account is needed. Every endpoint is public and can be called from a browser on any origin. The API is read-only: use GET or HEAD.';

export const DOCS_NEGOTIATION =
  'You can also skip the API paths. Add .md to a page URL, or request the page itself with an Accept header of text/markdown. Legal pages are HTML only.';

export const DOCS_ENDPOINTS = [
  { path: '/api/md/_catalog', returns: 'JSON', description: 'Every page, with its title, summary, and URLs. Start here.' },
  { path: '/api/md/{page}', returns: 'Markdown', description: 'One page. Use index for the homepage, or a page name such as gemfort.' },
  { path: '/llms.txt', returns: 'Text', description: 'A short guide to the site for language models.' },
  { path: '/llms-full.txt', returns: 'Text', description: 'Every page above joined into one file.' },
  { path: '/openapi.json', returns: 'JSON', description: 'The OpenAPI 3.1 specification for this API.' },
  { path: '/.well-known/api-catalog', returns: 'JSON linkset', description: 'The RFC 9727 catalog that points to the specification and this page.' },
] as const;

export const DOCS_EXAMPLES = [
  { title: 'List every page', code: `curl ${SITE_URL}/api/md/_catalog` },
  { title: 'Read the GemFort page as markdown', code: `curl ${SITE_URL}/api/md/gemfort` },
  { title: 'Ask the page itself for markdown', code: `curl -H 'Accept: text/markdown' ${SITE_URL}/gemfort` },
] as const;

export const DOCS_ERRORS_INTRO =
  'Errors use the matching HTTP status. Under /api, unknown paths return JSON; missing pages under /api/md return markdown unless you send an Accept header of application/json. Elsewhere on the site, send application/json or text/markdown to get a 404 in that format instead of HTML.';

export const ERROR_EXAMPLE: ApiError = {
  error: {
    code: 'not_found',
    status: 404,
    message: 'Nothing exists at /api/md/unknown.',
    hint: `List every available page at ${SITE_URL}/api/md/_catalog, or read the API description at ${SITE_URL}/openapi.json.`,
    documentation_url: `${SITE_URL}/docs`,
  },
};

export const DOCS_ERROR_CODES = [
  { code: 'not_found', status: '404', meaning: 'Nothing exists at that path. Use the catalog to find valid pages.' },
  { code: 'method_not_allowed', status: '405', meaning: 'The endpoint exists, but only accepts GET and HEAD.' },
] as const;

export const DOCS_USAGE =
  'Content may be summarised and quoted with attribution. Link to the HTML page when you cite it. The full terms are in ai.txt.';

export const DOCS_SUPPORT = `Questions about the API? Email ${CONTACT_EMAIL}.`;
