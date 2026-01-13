# Meta Pixel Setup Complete ✅

## Configuration
**Meta Pixel ID:** 1539227623859764  
**App Name:** OtakuBallerz  
**Mode:** Development

## Implemented Tracking Events

### 1. **PageView** (Automatic)
- **Location:** All pages via [MetaPixel.tsx](src/components/MetaPixel.tsx)
- **Triggers:** On every page navigation
- **Data:** Automatic page URL tracking

### 2. **ViewContent** (Product Views)
- **Location:** [product/[productname]/page.tsx](src/app/product/[productname]/page.tsx)
- **Triggers:** When a product page loads
- **Data:**
  - Product ID
  - Product name
  - Category (Description)
  - Price
  - Currency (INR)

### 3. **AddToCart**
- **Location:** [product/[productname]/page.tsx](src/app/product/[productname]/page.tsx)
- **Triggers:** When user clicks "Add to Cart"
- **Data:**
  - Product ID
  - Product name
  - Price
  - Quantity
  - Currency (INR)

### 4. **InitiateCheckout**
- **Location:** [checkout/page.tsx](src/app/checkout/page.tsx)
- **Triggers:** When checkout page loads with items
- **Data:**
  - Array of product IDs
  - Product contents (ID, quantity, price per item)
  - Total items count
  - Total value
  - Currency (INR)

### 5. **Purchase** (Conversion Event)
- **Location:** [checkout/page.tsx](src/app/checkout/page.tsx)
- **Triggers:** After successful payment (both regular and COD)
- **Data:**
  - Product IDs
  - Product contents with quantities
  - Final purchase value (after discounts)
  - Total items
  - Currency (INR)

### 6. **CompleteRegistration**
- **Location:** [sign-up/page.tsx](src/app/sign-up/page.tsx)
- **Triggers:** After successful sign-up (Email or Google)
- **Data:**
  - Registration method
  - Status

### 7. **Search**
- **Location:** [Navbar.tsx](src/components/Navbar.tsx)
- **Triggers:** When user searches for products
- **Data:**
  - Search query string

### 8. **Lead** (Contact Forms)
- **Locations:**
  - [faq/page.tsx](src/app/faq/page.tsx)
  - [FAQModal.tsx](src/components/FAQModal.tsx)
- **Triggers:** When contact form is submitted successfully
- **Data:**
  - Form type (FAQ Contact Form / FAQ Modal)
  - Category

## Files Created/Modified

### New Files:
1. **src/utils/metaPixel.ts** - Core tracking utilities and helper functions
2. **src/components/MetaPixel.tsx** - Pixel initialization and PageView tracking component

### Modified Files:
1. **src/app/layout.tsx** - Added MetaPixel component and noscript fallback
2. **src/app/product/[productname]/page.tsx** - ViewContent and AddToCart tracking
3. **src/app/checkout/page.tsx** - InitiateCheckout and Purchase tracking
4. **src/app/sign-up/page.tsx** - CompleteRegistration tracking
5. **src/components/Navbar.tsx** - Search tracking
6. **src/app/faq/page.tsx** - Lead tracking for contact form
7. **src/components/FAQModal.tsx** - Lead tracking for modal contact form

## Testing Your Pixel

### Method 1: Meta Pixel Helper (Chrome Extension)
1. Install [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
2. Visit your website
3. Click the extension icon to see fired events in real-time

### Method 2: Meta Events Manager
1. Go to [Meta Events Manager](https://business.facebook.com/events_manager2)
2. Select your pixel (1539227623859764)
3. Click "Test Events" in the left sidebar
4. Enter your website URL
5. Navigate your site and see events appear live

### Method 3: Browser Console
Open browser console (F12) and run:
```javascript
// Check if pixel is loaded
console.log('Pixel loaded:', typeof fbq !== 'undefined');

// Monitor all pixel events
fbq.on = (eventName, callback) => {
  console.log('Pixel event:', eventName);
};
```

## Testing Checklist

- [ ] **Home Page:** PageView fires
- [ ] **Product Page:** ViewContent fires with correct product data
- [ ] **Add to Cart:** AddToCart fires with product and quantity
- [ ] **Checkout Page:** InitiateCheckout fires with cart contents
- [ ] **Complete Purchase:** Purchase fires with order total
- [ ] **Sign Up:** CompleteRegistration fires
- [ ] **Search:** Search fires with query string
- [ ] **Contact Form:** Lead fires on form submission

## Conversion Optimization Tips

### For Best Dashboard Data:
1. **Set up Custom Conversions** in Events Manager for:
   - High-value purchases (>₹2000)
   - Repeat customers
   - Specific product categories

2. **Create Audiences** based on:
   - ViewContent (people who viewed products)
   - AddToCart (people who added but didn't purchase)
   - Purchase (customers for lookalike audiences)

3. **Enable Automatic Advanced Matching** in Events Manager:
   - Go to Settings → Advanced Matching
   - Enable for better attribution

4. **Set up Conversions API** (optional, for server-side tracking):
   - More reliable than pixel alone
   - Better iOS 14+ tracking
   - Reduces ad blockers impact

## Dashboard Metrics You'll See

### Available Metrics:
- **Page Views:** Total site visits
- **Content Views:** Product page views
- **Add to Cart Rate:** % of viewers who add to cart
- **Checkout Initiation Rate:** % who start checkout
- **Purchase Conversion Rate:** % who complete purchase
- **Customer Acquisition Cost:** Ad spend / purchases
- **Return on Ad Spend (ROAS):** Revenue / ad spend

### Recommended Custom Dashboards:
1. **Sales Funnel:** PageView → ViewContent → AddToCart → InitiateCheckout → Purchase
2. **Product Performance:** ViewContent and Purchase by product ID
3. **User Acquisition:** CompleteRegistration → First Purchase time

## Troubleshooting

### Pixel not firing?
- Check browser console for errors
- Verify pixel ID: 1539227623859764
- Disable ad blockers
- Check if React hydration completed

### Events not appearing in Events Manager?
- Wait 20 minutes for initial data
- Check "Test Events" tab for real-time data
- Verify your domain is added to pixel settings

### Duplicate events?
- Check for double page loads (React strict mode)
- Ensure MetaPixel component only loads once

## Next Steps

1. **Verify tracking** using Meta Pixel Helper
2. **Set up Custom Conversions** in Events Manager
3. **Create Audiences** for retargeting
4. **Start ad campaigns** using your pixel data
5. **Monitor and optimize** based on funnel metrics

## Support

For issues or questions:
- Meta Pixel Documentation: https://developers.facebook.com/docs/meta-pixel
- Events Manager: https://business.facebook.com/events_manager2
- Your Pixel ID: 1539227623859764

---

**Status:** ✅ Fully Configured and Ready for Testing
