import type { Metadata } from 'next';

import { GemfortLanding } from '@/components/gemfort/GemfortLanding';
import { createProductMetadata, PRODUCT_DETAILS } from '@/lib/product-data';

export const metadata: Metadata = createProductMetadata(PRODUCT_DETAILS.gemfort);

export default function GemfortPage() {
  return <GemfortLanding />;
}
