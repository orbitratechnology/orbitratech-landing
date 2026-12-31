'use client';

import type { ReactNode } from 'react';

import { openConsentSettings } from '@/lib/analytics-consent';

export default function CookieSettingsButton({
  className,
  children = 'Cookie settings',
}: {
  className?: string;
  children?: ReactNode;
}) {
  return (
    <button type='button' className={className} onClick={openConsentSettings}>
      {children}
    </button>
  );
}
