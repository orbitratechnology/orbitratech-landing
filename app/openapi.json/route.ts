import { buildOpenApiDocument } from '@/lib/api/spec';
import { jsonResponse } from '@/lib/md/http';

// Generated from the markdown registry, so the page list never goes stale.
export function GET() {
  return jsonResponse(buildOpenApiDocument());
}
