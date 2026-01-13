'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { initMetaPixel, trackPageView } from '@/utils/metaPixel';

export default function MetaPixel() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize pixel on mount
  useEffect(() => {
    initMetaPixel();
  }, []);

  // Track page views on route change
  useEffect(() => {
    trackPageView();
  }, [pathname, searchParams]);

  return null;
}
