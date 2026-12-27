// Unit tests for what agents receive: negotiated 404s, JSON errors, and the
// published API description. Run with: bun run test

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NextRequest } from 'next/server';

import * as api from '@/app/api/[[...path]]/route';
import * as md from '@/app/api/md/[[...path]]/route';
import { GET as getCatalogFile } from '@/app/.well-known/api-catalog/route';
import { GET as getOpenApi } from '@/app/openapi.json/route';
import sitemap from '@/app/sitemap';
import { DOCS_ENDPOINTS, ERROR_EXAMPLE } from '@/lib/api/docs';
import { apiPageNames, buildOpenApiDocument } from '@/lib/api/spec';
import { SITE_URL } from '@/lib/constants';
import { buildLlmsTxt } from '@/lib/md/agent-files';
import { prefersJson } from '@/lib/md/http';
import { PAGE_PATHS, listMarkdownRoutes } from '@/lib/md/registry';
import { proxy } from '@/proxy';

const BROWSER_ACCEPT = 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8';

function visit(path: string, accept?: string) {
  return proxy(new NextRequest(`${SITE_URL}${path}`, { headers: accept ? { accept } : {} }));
}

function callMd(path: string[], accept?: string) {
  return md.GET(
    new Request(`${SITE_URL}/api/md/${path.join('/')}`, { headers: accept ? { accept } : {} }),
    { params: Promise.resolve({ path }) },
  );
}

const passesThrough = (response: Response) => response.headers.get('x-middleware-next') === '1';

async function assertJsonError(response: Response, status: number, code: string) {
  assert.equal(response.status, status);
  assert.match(response.headers.get('content-type') ?? '', /^application\/json/);
  const { error } = await response.json();
  assert.deepEqual(Object.keys(error).sort(), Object.keys(ERROR_EXAMPLE.error).sort());
  assert.equal(error.code, code);
  assert.equal(error.status, status);
  assert.ok(error.message && error.hint);
}

async function assertMarkdown404(response: Response) {
  assert.equal(response.status, 404);
  assert.match(response.headers.get('content-type') ?? '', /^text\/markdown/);
  assert.match(response.headers.get('vary') ?? '', /Accept/);
  const body = await response.text();
  assert.ok(body.startsWith('# 404'));
  for (const path of ['/llms.txt', '/docs', '/sitemap.xml']) assert.ok(body.includes(SITE_URL + path));
}

test('an unknown page is a markdown 404 when markdown is preferred', async () => {
  await assertMarkdown404(visit('/no-such-page', 'text/markdown'));
  await assertMarkdown404(visit('/no/such/page', 'text/markdown, text/html;q=0.8'));
});

test('an unknown page is a JSON 404 when JSON is preferred', async () => {
  await assertJsonError(visit('/no-such-page', 'application/json'), 404, 'not_found');
});

test('browsers, curl, and link previews still get the HTML 404', () => {
  for (const accept of [undefined, '*/*', BROWSER_ACCEPT]) {
    assert.ok(passesThrough(visit('/no-such-page', accept)), String(accept));
  }
});

test('no live page is ever turned into a 404', () => {
  for (const path of PAGE_PATHS) {
    for (const accept of [undefined, '*/*', BROWSER_ACCEPT, 'application/json', 'text/markdown']) {
      assert.equal(visit(path, accept).status, 200, `${path} with ${accept}`);
    }
  }
});

test('a URL cannot inject markdown into the 404 body', async () => {
  const response = await callMd(['`\n[x](https://evil.example)'], 'text/markdown');
  assert.ok(!(await response.text()).includes('[x](https://evil.example)'));
});

test('unknown API paths return structured errors for every method', async () => {
  for (const method of ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'] as const) {
    await assertJsonError(api[method](new Request(`${SITE_URL}/api/nope`, { method })), 404, 'not_found');
  }
  await assertMarkdown404(
    api.GET(new Request(`${SITE_URL}/api/nope`, { headers: { accept: 'text/markdown' } })),
  );
});

test('the page endpoint negotiates its 404 and rejects writes', async () => {
  await assertMarkdown404(await callMd(['nope']));
  await assertJsonError(await callMd(['nope'], 'application/json'), 404, 'not_found');
  const post = md.POST(new Request(`${SITE_URL}/api/md/gemfort`, { method: 'POST' }));
  assert.equal(post.headers.get('allow'), 'GET, HEAD, OPTIONS');
  await assertJsonError(post, 405, 'method_not_allowed');
});

test('HTML-only pages say where to read them', async () => {
  const body = await (await callMd(['gemfort', 'privacy-policy'])).text();
  assert.ok(body.includes(`${SITE_URL}/gemfort/privacy-policy`));
});

test('every page in the OpenAPI enum exists', async () => {
  assert.ok(apiPageNames().includes('gemfort'));
  for (const name of apiPageNames()) {
    const response = await callMd([name]);
    assert.equal(response.status, 200, name);
    assert.match(response.headers.get('content-type') ?? '', /^text\/markdown/);
  }
});

test('the catalog matches its OpenAPI schema', () => {
  const { required, properties } = buildOpenApiDocument().components.schemas.Page;
  for (const route of listMarkdownRoutes()) {
    assert.deepEqual(Object.keys(route).sort(), [...required].sort());
    assert.ok(properties.group.enum.includes(route.group));
  }
});

test('the OpenAPI document is served as JSON with unique operation ids', async () => {
  const response = getOpenApi();
  assert.match(response.headers.get('content-type') ?? '', /^application\/json/);
  const spec = await response.json();
  assert.equal(spec.openapi, '3.1.0');
  const operations = Object.values(spec.paths as Record<string, { get: { operationId: string } }>);
  assert.equal(new Set(operations.map((item) => item.get.operationId)).size, operations.length);
  const documented: string[] = DOCS_ENDPOINTS.map((item) => item.path);
  for (const path of Object.keys(spec.paths)) assert.ok(documented.includes(path), path);
});

test('the API catalog follows RFC 9727', async () => {
  const response = getCatalogFile();
  assert.equal(
    response.headers.get('content-type'),
    'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
  );
  const { linkset } = await response.json();
  assert.equal(linkset[1]['service-desc'][0].href, `${SITE_URL}/openapi.json`);
  assert.equal(linkset[1]['service-doc'][0].href, `${SITE_URL}/docs`);
});

test('the docs and specification are discoverable', () => {
  const llms = buildLlmsTxt();
  for (const path of ['/openapi.json', '/docs.md', '/.well-known/api-catalog']) {
    assert.ok(llms.includes(SITE_URL + path), path);
  }
  assert.ok(sitemap().some((entry) => entry.url === `${SITE_URL}/docs`));
});

test('prefersJson only matches an explicit preference', () => {
  assert.equal(prefersJson(null), false);
  assert.equal(prefersJson('*/*'), false);
  assert.equal(prefersJson(BROWSER_ACCEPT), false);
  assert.equal(prefersJson('application/json'), true);
  assert.equal(prefersJson('application/json, text/plain, */*'), true);
  assert.equal(prefersJson('application/json;q=0.5, text/markdown'), false);
});
