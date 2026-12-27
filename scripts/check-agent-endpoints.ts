// Checks every public machine-readable endpoint on a running site.
// Run with: bun run check:agents [base URL, default http://localhost:3000]

import { DOCS_ENDPOINTS } from '@/lib/api/docs';
import { apiPageNames } from '@/lib/api/spec';
import { MARKDOWN_PATHS, PAGE_PATHS } from '@/lib/md/registry';

const base = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');
const missing = '/agent-check-no-such-page';

type Check = {
  path: string;
  status: number;
  type: string;
  method?: string;
  accept?: string;
  includes?: string;
};

const HTML = 'text/html';
const MD = 'text/markdown';
const JSON_TYPE = 'application/json';

const checks: Check[] = [
  // 404s in the format each client asked for.
  { path: missing, status: 404, type: MD, accept: MD, includes: '/llms.txt' },
  { path: `${missing}.md`, status: 404, type: MD, includes: '/llms.txt' },
  { path: missing, status: 404, type: JSON_TYPE, accept: JSON_TYPE, includes: '"hint"' },
  { path: missing, status: 404, type: HTML },
  { path: missing, status: 404, type: HTML, accept: 'text/html,*/*;q=0.8' },
  // API errors.
  { path: '/api', status: 404, type: JSON_TYPE, includes: '"code": "not_found"' },
  { path: '/api/nope', status: 404, type: JSON_TYPE, includes: '"code": "not_found"' },
  { path: '/api/nope', status: 404, type: JSON_TYPE, method: 'POST', includes: '"hint"' },
  { path: '/api/md/nope', status: 404, type: MD },
  { path: '/api/md/nope', status: 404, type: JSON_TYPE, accept: JSON_TYPE, includes: '"hint"' },
  { path: '/api/md/gemfort', status: 405, type: JSON_TYPE, method: 'POST', includes: '"method_not_allowed"' },
  // Published files.
  { path: '/openapi.json', status: 200, type: JSON_TYPE, includes: '"openapi": "3.1.0"' },
  { path: '/.well-known/api-catalog', status: 200, type: 'application/linkset+json', includes: 'service-desc' },
  { path: '/.well-known/api-catalog', status: 200, type: 'application/linkset+json', method: 'HEAD' },
  { path: '/ai.txt', status: 200, type: 'text/plain', includes: '/docs' },
  { path: '/robots.txt', status: 200, type: 'text/plain', includes: 'Sitemap:' },
  { path: '/sitemap.xml', status: 200, type: 'application/xml', includes: '/docs</loc>' },
  { path: '/', status: 200, type: HTML, includes: 'href="/docs"' },
  { path: '/gemfort', status: 200, type: HTML, includes: 'href="/docs"' },
  ...DOCS_ENDPOINTS.filter((item) => !item.path.includes('{')).map((item) => ({
    path: item.path,
    status: 200,
    type: '',
  })),
  ...apiPageNames().map((name) => ({ path: `/api/md/${name}`, status: 200, type: MD })),
  // Pages keep serving HTML to browsers, and markdown only where a twin exists.
  ...[...PAGE_PATHS].flatMap((path) => [
    { path, status: 200, type: HTML },
    { path, status: 200, type: MARKDOWN_PATHS.has(path) ? MD : HTML, accept: MD },
  ]),
];

const results = await Promise.all(
  checks.map(async ({ path, status, type, method = 'GET', accept, includes }) => {
    const label = `${method} ${path}${accept ? ` (${accept})` : ''}`;
    try {
      const response = await fetch(base + path, {
        method,
        headers: { Accept: accept ?? '*/*' },
        signal: AbortSignal.timeout(20_000),
      });
      const contentType = response.headers.get('content-type') ?? '';
      const body = await response.text();
      if (response.status !== status) return `${label}: status ${response.status}, expected ${status}`;
      if (!contentType.startsWith(type)) return `${label}: ${contentType}, expected ${type}`;
      if (includes && !body.includes(includes)) return `${label}: body does not include ${includes}`;
      return null;
    } catch (error) {
      return `${label}: ${error}`;
    }
  }),
);

const failures = results.filter(Boolean);
if (failures.length > 0) {
  console.error(failures.map((failure) => `✗ ${failure}`).join('\n'));
  process.exit(1);
}
console.log(`✓ ${checks.length} agent endpoint checks passed on ${base}`);

export {};
