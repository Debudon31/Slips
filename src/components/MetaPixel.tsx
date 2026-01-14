'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView } from '@/utils/metaPixel';

export default function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Track page views on route change (pixel is already initialized in layout.tsx)
  useEffect(() => {
    trackPageView();
  }, [pathname, searchParams]);

  return null;
}
