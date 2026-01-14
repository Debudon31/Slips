// Meta Pixel tracking utilities
// App ID: 1539227623859764

declare global {
  interface Window {
    fbq: any;
    _fbq: any;
  }
}

export const META_PIXEL_ID = '2667822000268623';

// Initialize Meta Pixel
export const initMetaPixel = () => {
  if (typeof window === 'undefined') return;

  // Prevent double initialization
  if (window.fbq) return;

  const f = window as any;
  const b = document;
  const e = 'script';

  if (f.fbq) return;
  const n: any = (f.fbq = function (...args: any[]) {
    n.callMethod ? n.callMethod.apply(n, args) : n.queue.push(args);
  });
  if (!f._fbq) f._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];

  const t = b.createElement(e) as HTMLScriptElement;
  t.async = true;
  t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const s = b.getElementsByTagName(e)[0];
  s.parentNode?.insertBefore(t, s);

  window.fbq('init', META_PIXEL_ID);
  window.fbq('track', 'PageView');
};

// Standard Events
export const trackPageView = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'PageView');
  }
};

export const trackViewContent = (params: {
  content_name: string;
  content_category?: string;
  content_ids: string[];
  content_type: string;
  value: number;
  currency: string;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'ViewContent', params);
  }
};

export const trackAddToCart = (params: {
  content_ids: string[];
  content_name: string;
  content_type: string;
  value: number;
  currency: string;
  quantity?: number;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'AddToCart', params);
  }
};

export const trackInitiateCheckout = (params: {
  content_ids: string[];
  contents: Array<{ id: string; quantity: number; item_price?: number }>;
  num_items: number;
  value: number;
  currency: string;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'InitiateCheckout', params);
  }
};

export const trackPurchase = (params: {
  content_ids: string[];
  contents: Array<{ id: string; quantity: number; item_price?: number }>;
  content_type: string;
  value: number;
  currency: string;
  num_items: number;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Purchase', params);
  }
};

export const trackSearch = (params: {
  search_string: string;
  content_category?: string;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Search', params);
  }
};

export const trackLead = (params?: {
  content_name?: string;
  content_category?: string;
  value?: number;
  currency?: string;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Lead', params || {});
  }
};

export const trackCompleteRegistration = (params?: {
  content_name?: string;
  value?: number;
  currency?: string;
  status?: string;
}) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'CompleteRegistration', params || {});
  }
};

export const trackContact = () => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('track', 'Contact');
  }
};

// Custom Events
export const trackCustomEvent = (eventName: string, params?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.fbq) {
    window.fbq('trackCustom', eventName, params || {});
  }
};

// Helper to track add to cart with product details
export const trackProductAddedToCart = (
  productId: string | number,
  productName: string,
  price: number,
  quantity: number = 1
) => {
  trackAddToCart({
    content_ids: [String(productId)],
    content_name: productName,
    content_type: 'product',
    value: price * quantity,
    currency: 'INR',
    quantity,
  });
};

// Helper to track product view
export const trackProductView = (
  productId: string | number,
  productName: string,
  category: string,
  price: number
) => {
  trackViewContent({
    content_name: productName,
    content_category: category,
    content_ids: [String(productId)],
    content_type: 'product',
    value: price,
    currency: 'INR',
  });
};
