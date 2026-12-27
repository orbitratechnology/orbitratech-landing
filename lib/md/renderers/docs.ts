import {
  DOCS_AUTH,
  DOCS_DESCRIPTION,
  DOCS_ENDPOINTS,
  DOCS_ERRORS_INTRO,
  DOCS_ERROR_CODES,
  DOCS_EXAMPLES,
  DOCS_NEGOTIATION,
  DOCS_SCOPE,
  DOCS_SUPPORT,
  DOCS_TITLE,
  DOCS_USAGE,
  ERROR_EXAMPLE,
} from '@/lib/api/docs';
import { DOCS_UPDATED, SITE_URL } from '@/lib/constants';
import { markdownDocument, section, table } from '../format';

const fence = (language: string, code: string) => `\`\`\`${language}\n${code}\n\`\`\``;

// Mirrors app/docs/page.tsx section by section.
export function renderDocs() {
  return markdownDocument({
    title: DOCS_TITLE,
    summary: DOCS_DESCRIPTION,
    path: '/docs',
    lastModified: DOCS_UPDATED,
    sections: [
      section('What the API covers', DOCS_SCOPE),
      section('Base URL and authentication', `Base URL: ${SITE_URL}`, DOCS_AUTH),
      section(
        'Endpoints',
        table(
          ['Endpoint', 'Returns', 'Description'],
          DOCS_ENDPOINTS.map((item) => [`\`GET ${item.path}\``, item.returns, item.description]),
        ),
        DOCS_NEGOTIATION,
      ),
      section(
        'Example requests',
        DOCS_EXAMPLES.map((item) => `### ${item.title}\n\n${fence('sh', item.code)}`).join('\n\n'),
      ),
      section(
        'Errors',
        DOCS_ERRORS_INTRO,
        fence('json', JSON.stringify(ERROR_EXAMPLE, null, 2)),
        table(
          ['Code', 'Status', 'Meaning'],
          DOCS_ERROR_CODES.map((item) => [`\`${item.code}\``, item.status, item.meaning]),
        ),
      ),
      section('Usage and support', DOCS_USAGE, DOCS_SUPPORT),
    ],
    related: [
      { text: 'OpenAPI specification', href: '/openapi.json' },
      { text: 'GemFort', href: '/gemfort' },
      { text: 'ai.txt usage policy', href: '/ai.txt' },
    ],
  });
}
