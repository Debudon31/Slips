# 🎯 Meta Pixel Quick Start Guide

## Your Setup
- **Pixel ID:** 1539227623859764
- **App:** OtakuBallerz
- **Status:** ✅ Fully Configured

## What's Tracking

### 📄 Every Page
- **PageView** - Automatic on all pages

### 🛍️ Shopping Journey
1. **ViewContent** - Product page views
2. **AddToCart** - Items added to cart  
3. **InitiateCheckout** - Checkout started
4. **Purchase** - Order completed (💰 Conversion!)

### 👤 User Actions
- **CompleteRegistration** - New sign-ups
- **Search** - Product searches
- **Lead** - Contact form submissions

## Test It Now!

### Quick Test (2 minutes):
1. **Install Meta Pixel Helper** (Chrome):
   https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc

2. **Visit your site** and click the extension icon

3. **Navigate and watch**:
   - Home page → See PageView ✓
   - Product page → See ViewContent ✓
   - Add to cart → See AddToCart ✓
   - Checkout → See InitiateCheckout ✓

### Live Dashboard Test:
1. Go to: https://business.facebook.com/events_manager2
2. Click your pixel (1539227623859764)
3. Click "Test Events" tab
4. Enter your website URL
5. Browse your site - see events appear live!

## Start Your First Campaign

### 1. Create a Lookalike Audience (After 100 purchases)
- Go to Audiences
- Create Lookalike from "Purchase" event
- Target 1-2% similarity
- Use for acquisition campaigns

### 2. Retargeting Campaigns
**Cart Abandoners:**
- Audience: AddToCart but not Purchase (last 7 days)
- Offer: 10% discount code

**Product Viewers:**
- Audience: ViewContent (last 14 days)
- Show: Top picks, new arrivals

**Past Customers:**
- Audience: Purchase (last 90 days)
- Show: Related products, upsells

### 3. Conversion Campaigns
- Objective: Sales
- Optimize for: Purchase event
- Budget: Start with ₹500/day
- Let pixel optimize for 3-7 days

## Dashboard Metrics to Watch

### Key Conversions:
- **Purchase** - Your money maker!
- **ROAS** - Revenue ÷ Ad Spend (aim for 3x+)
- **CPA** - Cost per purchase (aim to decrease)

### Funnel Health:
- ViewContent → AddToCart (aim for 10%+)
- AddToCart → Purchase (aim for 30%+)
- Search → ViewContent (track interest)

## Troubleshooting

**No events showing?**
```
1. Check pixel ID: 1539227623859764
2. Disable ad blockers
3. Wait 20 minutes for first data
4. Use "Test Events" for real-time view
```

**Events firing but no dashboard data?**
```
1. Verify domain added to pixel settings
2. Check pixel isn't in "Test" mode
3. Ensure app is published (not development mode)
```

**Ready to go pro?**
```
1. Set up Conversions API (server-side tracking)
2. Enable Advanced Matching in Events Manager
3. Create Custom Conversions for specific products
4. Set up automated rules and alerts
```

## Files Overview

### Core Files:
- `src/utils/metaPixel.ts` - Tracking functions
- `src/components/MetaPixel.tsx` - Pixel loader

### Tracking Integrated:
- `src/app/layout.tsx` - Pixel initialization
- `src/app/product/[productname]/page.tsx` - Product tracking
- `src/app/checkout/page.tsx` - Purchase tracking  
- `src/app/sign-up/page.tsx` - Registration tracking
- `src/components/Navbar.tsx` - Search tracking
- `src/app/faq/page.tsx` - Lead tracking

## Next Actions

✅ **Today:**
1. Test pixel with Pixel Helper extension
2. Verify events in Test Events tab
3. Set up your first audience

✅ **This Week:**
1. Launch retargeting campaign for cart abandoners
2. Create lookalike from website visitors
3. Monitor Purchase events and ROAS

✅ **This Month:**
1. Optimize campaigns based on pixel data
2. Create custom conversions for high-value products
3. Set up Conversions API for better tracking

## Support Links

- **Events Manager:** https://business.facebook.com/events_manager2
- **Pixel Helper:** Chrome Web Store
- **Documentation:** https://developers.facebook.com/docs/meta-pixel
- **Your Pixel ID:** 1539227623859764

---

**🚀 You're all set! Your pixel is tracking and ready to power your ads.**
