import { API_CATALOG_CONTENT_TYPE, buildApiCatalog } from '@/lib/api/spec';
import { jsonResponse } from '@/lib/md/http';

// RFC 9727. The rel="api-catalog" Link header comes from next.config.ts.
export function GET() {
  return jsonResponse(buildApiCatalog(), API_CATALOG_CONTENT_TYPE);
}
