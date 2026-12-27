import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Future default in the next major: links prefetch the shared App Shell.
  partialPrefetching: true,
  reactCompiler: true,
  experimental: {
    agentUpgrade: 'latest',
  },
  async headers() {
    return [
      {
        // HTML pages only. Markdown responses set their own canonical Link
        // header, and a config header would overwrite it, so skip .md URLs,
        // /api/*, and requests that ask for markdown.
        source: '/((?!api/|.*\\.md$).*)',
        missing: [{ type: 'header', key: 'accept', value: '.*text/markdown.*' }],
        headers: [
          {
            key: 'Link',
            value: [
              '</llms.txt>; rel="describedby"; type="text/plain"',
              '</llms-full.txt>; rel="describedby"; type="text/plain"',
              '</ai.txt>; rel="describedby"; type="text/plain"',
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
              '</openapi.json>; rel="service-desc"; type="application/json"',
              '</docs>; rel="service-doc"; type="text/html"',
              '</sitemap.xml>; rel="sitemap"; type="application/xml"',
              '</robots.txt>; rel="robots"; type="text/plain"',
            ].join(', '),
          },
        ],
      },
    ]
  },
}

export default nextConfig;
