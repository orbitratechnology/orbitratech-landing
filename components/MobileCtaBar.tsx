import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { WHATSAPP_URL } from '@/lib/constants';
import { WhatsAppIcon } from './ui/whatsapp-icon';

/**
 * Phone-only action bar. It slides in once the hero has scrolled away and
 * fades out when the contact section arrives, both as CSS scroll-driven
 * animations (`.mobile-cta-bar` in app/home.css), so it ships no JavaScript.
 * Browsers without scroll timelines never show it; the nav menu and the
 * in-page buttons cover the same actions.
 */
export function MobileCtaBar() {
  return (
    <div className='mobile-cta-bar' role='region' aria-label='Quick contact'>
      <Link href='#contact' className='btn-cta btn-brand min-w-0 flex-1 gap-2'>
        Discuss your project
        <ArrowRight className='h-4 w-4 shrink-0' aria-hidden />
      </Link>
      <a
        href={WHATSAPP_URL}
        target='_blank'
        rel='noopener noreferrer'
        className='btn-cta btn-whatsapp shrink-0 gap-2'>
        <WhatsAppIcon className='h-4 w-4' aria-hidden />
        WhatsApp
      </a>
    </div>
  );
}
