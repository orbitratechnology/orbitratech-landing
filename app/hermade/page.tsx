import type { Metadata, Viewport } from 'next';

import ProductPage from '@/components/ProductPage';
import { SPACE_VIEWPORT } from '@/lib/page-metadata';
import { createProductMetadata, PRODUCT_DETAILS } from '@/lib/product-data';

export const viewport: Viewport = SPACE_VIEWPORT;

export const metadata: Metadata = createProductMetadata(PRODUCT_DETAILS.hermade);

export default function HermadePage() {
  return <ProductPage product={PRODUCT_DETAILS.hermade} />;
}
