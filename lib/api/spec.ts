import { CONTACT_EMAIL, LEGAL_NAME, SITE_URL } from '@/lib/constants';
import { absoluteUrl } from '@/lib/md/format';
import { MARKDOWN_PAGES } from '@/lib/md/registry';
import { DOCS_AUTH, DOCS_SCOPE, ERROR_EXAMPLE } from './docs';

const ERROR_REF = { $ref: '#/components/schemas/Error' };

/** `{page}` values: `index` for the homepage, otherwise the path without its slash. */
export function apiPageNames() {
  return MARKDOWN_PAGES.map((page) => (page.path === '/' ? 'index' : page.path.slice(1)));
}

function textOperation(operationId: string, summary: string) {
  return {
    get: {
      operationId,
      summary,
      tags: ['Site index'],
      responses: {
        '200': {
          description: 'The file.',
          content: { 'text/plain': { schema: { type: 'string' } } },
        },
      },
    },
  };
}

// Describes only endpoints that exist. Update it with the routes in
// app/api/md, app/llms.txt, and app/llms-full.txt.
export function buildOpenApiDocument() {
  return {
    openapi: '3.1.0',
    info: {
      title: 'Orbitra Tech API',
      version: '1.0.0',
      summary: 'Read-only access to orbitratech.net pages as markdown, with a JSON catalog.',
      description: `${DOCS_SCOPE}\n\n${DOCS_AUTH}`,
      termsOfService: absoluteUrl('/ai.txt'),
      contact: { name: LEGAL_NAME, url: absoluteUrl('/docs'), email: CONTACT_EMAIL },
    },
    externalDocs: { description: 'Orbitra Tech API documentation', url: absoluteUrl('/docs') },
    servers: [{ url: SITE_URL, description: 'Production' }],
    security: [],
    tags: [
      { name: 'Pages', description: 'Site pages, including the GemFort product page.' },
      { name: 'Site index', description: 'Text files that describe the whole site.' },
    ],
    paths: {
      '/api/md/_catalog': {
        get: {
          operationId: 'listPages',
          summary: 'List every page',
          description: 'Returns every page available as markdown, and the pages that are HTML only.',
          tags: ['Pages'],
          responses: {
            '200': {
              description: 'The page catalog.',
              content: {
                'application/json': { schema: { $ref: '#/components/schemas/Catalog' } },
              },
            },
          },
        },
      },
      '/api/md/{page}': {
        get: {
          operationId: 'getPage',
          summary: 'Get one page as markdown',
          tags: ['Pages'],
          parameters: [
            {
              name: 'page',
              in: 'path',
              required: true,
              description: 'Page name. Use index for the homepage.',
              schema: { type: 'string', enum: apiPageNames() },
              example: 'gemfort',
            },
          ],
          responses: {
            '200': {
              description: 'The page as markdown.',
              content: { 'text/markdown': { schema: { type: 'string' } } },
            },
            '404': {
              description:
                'No such page. The body is markdown unless the Accept header prefers application/json.',
              content: {
                'text/markdown': { schema: { type: 'string' } },
                'application/json': { schema: ERROR_REF, example: ERROR_EXAMPLE },
              },
            },
          },
        },
      },
      '/llms.txt': textOperation('getLlmsTxt', 'Get the short site guide for language models'),
      '/llms-full.txt': textOperation('getLlmsFullTxt', 'Get every page joined into one file'),
    },
    components: {
      schemas: {
        Catalog: {
          type: 'object',
          required: ['site', 'routes', 'skipped'],
          properties: {
            site: { type: 'string', format: 'uri' },
            routes: { type: 'array', items: { $ref: '#/components/schemas/Page' } },
            skipped: {
              type: 'array',
              description: 'Public pages with no markdown version.',
              items: {
                type: 'object',
                required: ['path', 'reason'],
                properties: { path: { type: 'string' }, reason: { type: 'string' } },
              },
            },
          },
        },
        Page: {
          type: 'object',
          required: ['path', 'title', 'description', 'group', 'html', 'markdown', 'lastModified'],
          properties: {
            path: { type: 'string', examples: ['/gemfort'] },
            title: { type: 'string' },
            description: { type: 'string' },
            group: { type: 'string', enum: [...new Set(MARKDOWN_PAGES.map((page) => page.group))] },
            html: { type: 'string', format: 'uri' },
            markdown: { type: 'string', format: 'uri' },
            lastModified: { type: 'string', format: 'date' },
          },
        },
        Error: {
          type: 'object',
          required: ['error'],
          properties: {
            error: {
              type: 'object',
              required: ['code', 'status', 'message', 'hint', 'documentation_url'],
              properties: {
                code: {
                  type: 'string',
                  description: 'Stable identifier for the error.',
                  enum: ['not_found', 'method_not_allowed'],
                },
                status: { type: 'integer', description: 'The HTTP status code.' },
                message: { type: 'string', description: 'What went wrong.' },
                hint: { type: 'string', description: 'How to fix the request.' },
                documentation_url: { type: 'string', format: 'uri' },
              },
            },
          },
        },
      },
    },
  };
}

export const API_CATALOG_CONTENT_TYPE =
  'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"';

/** RFC 9727 API catalog, in the RFC 9264 linkset format. */
export function buildApiCatalog() {
  return {
    linkset: [
      {
        anchor: absoluteUrl('/.well-known/api-catalog'),
        item: [{ href: absoluteUrl('/api/md/_catalog') }],
      },
      {
        anchor: absoluteUrl('/api/md/_catalog'),
        'service-desc': [{ href: absoluteUrl('/openapi.json'), type: 'application/json' }],
        'service-doc': [
          { href: absoluteUrl('/docs'), type: 'text/html' },
          { href: absoluteUrl('/docs.md'), type: 'text/markdown' },
        ],
      },
    ],
  };
}
