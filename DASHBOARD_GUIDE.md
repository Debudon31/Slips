# 🎯 Meta Pixel Event Tracking - Complete Dashboard Guide

## Your Pixel ID: 1539227623859764

## 📊 All Events You'll See in Your Dashboard

### 🛒 **E-Commerce Events** (Standard Events)

#### 1. **PageView** ✅
- **When:** Every page navigation
- **Where:** All pages automatically
- **Dashboard Impact:** Total site traffic, page views per session
- **Use For:** Overall traffic analysis, bounce rate

#### 2. **ViewContent** ✅
- **When:** User visits a product page (`/product/[productname]`)
- **Where:** Product detail pages
- **Data Tracked:**
  - Product ID
  - Product Name
  - Category (Description)
  - Price (INR)
- **Dashboard Impact:** 
  - Product interest rate
  - Most viewed products
  - View-to-cart conversion
- **Use For:** Retargeting people who viewed specific products

#### 3. **AddToCart** ✅
- **When:** User clicks "Add to Cart" button
- **Where:** Product pages
- **Data Tracked:**
  - Product ID
  - Product Name
  - Quantity added
  - Value (Price × Quantity)
  - Currency: INR
- **Dashboard Impact:**
  - Add-to-cart rate
  - Cart value
  - Products frequently added
- **Use For:** 
  - Retargeting cart abandoners
  - Dynamic product ads
  - Measuring product appeal

#### 4. **InitiateCheckout** ✅
- **When:** Checkout page loads with items
- **Where:** `/checkout` page
- **Data Tracked:**
  - All product IDs in cart
  - Individual items (ID, quantity, price)
  - Total items count
  - Total cart value (INR)
- **Dashboard Impact:**
  - Checkout initiation rate
  - Average cart value
  - Checkout abandonment rate
- **Use For:** 
  - Retargeting checkout abandoners
  - High-intent audience building

#### 5. **Purchase** 💰 ✅ (PRIMARY CONVERSION)
- **When:** Payment successfully completed
- **Where:** Checkout page (both regular & COD)
- **Data Tracked:**
  - All purchased product IDs
  - Item details (ID, quantity, price)
  - Total purchase value (after discounts)
  - Currency: INR
  - Number of items
- **Dashboard Impact:**
  - **Total revenue**
  - **Conversion rate**
  - **ROAS (Return on Ad Spend)**
  - **Cost per purchase**
  - Average order value
- **Use For:**
  - Measuring campaign success
  - Building lookalike audiences
  - Optimizing for conversions

---

### 👤 **User Events** (Standard Events)

#### 6. **CompleteRegistration** ✅
- **When:** User successfully signs up (Email or Google)
- **Where:** `/sign-up` page
- **Data Tracked:**
  - Registration method (Email/Google)
  - Status: completed
- **Dashboard Impact:**
  - New user acquisition
  - Registration conversion rate
- **Use For:** 
  - Lead generation campaigns
  - Measuring user growth
  - New customer acquisition cost

#### 7. **Search** ✅
- **When:** User searches for products
- **Where:** Navbar search
- **Data Tracked:**
  - Search query string
- **Dashboard Impact:**
  - Popular search terms
  - Search-to-purchase rate
- **Use For:** 
  - Understanding user intent
  - Product demand insights
  - SEO strategy

#### 8. **Lead** ✅
- **When:** Contact form submitted successfully
- **Where:** 
  - FAQ page contact form
  - FAQ modal contact form
- **Data Tracked:**
  - Form type (FAQ/FAQ Modal)
  - Category: contact
- **Dashboard Impact:**
  - Lead generation rate
  - Customer support engagement
- **Use For:**
  - Lead generation campaigns
  - Customer service quality

---

### 📄 **Custom Events** (Page-Specific Tracking)

#### 9. **ViewPrivacyPolicy** 🆕
- **When:** User visits Privacy Policy page
- **Where:** `/privacy-policy`
- **Data:** Page name, category: policy

#### 10. **ViewRefundPolicy** 🆕
- **When:** User visits Refund Policy page
- **Where:** `/refund-policy`
- **Data:** Page name, category: policy

#### 11. **ViewShippingPolicy** 🆕
- **When:** User visits Shipping Policy page
- **Where:** `/shipping-policy`
- **Data:** Page name, category: policy

#### 12. **ViewTermsOfService** 🆕
- **When:** User visits Terms of Service page
- **Where:** `/tos`
- **Data:** Page name, category: policy

#### 13. **ViewFAQPage** 🆕
- **When:** User visits FAQ page
- **Where:** `/faq`
- **Data:** Page name: FAQ, category: support

**Why Track Policy Pages?**
- Understand user concerns before purchase
- See which policies are most important to customers
- Track customer journey depth
- Identify potential purchase blockers

---

## 📈 Your Complete Sales Funnel

```
👁️ PageView (All Traffic)
    ↓
🔍 Search (Product Discovery)
    ↓
👕 ViewContent (Product Interest)
    ↓
🛒 AddToCart (Intent to Buy)
    ↓
💳 InitiateCheckout (High Intent)
    ↓
💰 Purchase (CONVERSION!) ✨
```

**Side Paths:**
- Policy Views → Purchase (trust building)
- FAQ → Lead (customer support)
- Sign Up → Purchase (new customers)

---

## 🎯 Dashboard Metrics You'll See

### Primary Metrics:
1. **Total Purchases** - Your main goal
2. **Purchase Value** - Total revenue
3. **Cost Per Purchase** - Ad spend ÷ purchases
4. **ROAS** - Revenue ÷ ad spend (target: 3-5x minimum)
5. **Conversion Rate** - Purchases ÷ sessions

### Funnel Metrics:
- **View-to-Cart Rate** - AddToCart ÷ ViewContent
- **Cart-to-Checkout Rate** - InitiateCheckout ÷ AddToCart
- **Checkout Completion** - Purchase ÷ InitiateCheckout

### User Metrics:
- **New User Signups** - CompleteRegistration count
- **Lead Submissions** - Lead event count
- **Search Activity** - Search event count

### Engagement Metrics:
- **Policy Page Views** - Custom events (privacy, refund, etc.)
- **FAQ Engagement** - ViewFAQPage count
- **Average Session Duration** - Time on site
- **Pages Per Session** - Engagement depth

---

## 🧪 Testing Your Events

### Quick Test Checklist:

1. **Install [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)**

2. **Test Flow:**
   ```
   ✅ Visit homepage → PageView fires
   ✅ Search "anime" → Search fires
   ✅ Click product → ViewContent fires (with product data)
   ✅ Click "Add to Cart" → AddToCart fires (with quantity & price)
   ✅ Go to /checkout → InitiateCheckout fires (with cart contents)
   ✅ Complete purchase → Purchase fires (with revenue!)
   ✅ Sign up → CompleteRegistration fires
   ✅ Submit FAQ form → Lead fires
   ✅ Visit /privacy-policy → ViewPrivacyPolicy fires
   ✅ Visit /refund-policy → ViewRefundPolicy fires
   ✅ Visit /shipping-policy → ViewShippingPolicy fires
   ✅ Visit /tos → ViewTermsOfService fires
   ✅ Visit /faq → ViewFAQPage fires
   ```

3. **View in Real-Time:**
   - Go to [Meta Events Manager](https://business.facebook.com/events_manager2)
   - Select pixel: 1539227623859764
   - Click "Test Events" 
   - Enter your website URL
   - See events appear as you navigate!

---

## 📊 Dashboard Setup Recommendations

### 1. Create Custom Conversions
In Events Manager → Custom Conversions:
- **High Value Purchase:** Purchase with value > ₹2000
- **Multi-Item Purchase:** Purchase with num_items > 1
- **Checkout Completion:** InitiateCheckout + Purchase (30 min window)

### 2. Create Audiences
In Audience Manager:
- **Product Viewers:** ViewContent in last 30 days
- **Cart Abandoners:** AddToCart BUT NOT Purchase in last 7 days
- **Checkout Abandoners:** InitiateCheckout BUT NOT Purchase in last 3 days
- **Purchasers:** Purchase in last 180 days (for lookalikes)
- **Policy Readers:** ViewPrivacyPolicy OR ViewRefundPolicy (high-intent)
- **FAQ Visitors:** ViewFAQPage (need assistance)

### 3. Set Up Conversion API (Optional)
For better tracking accuracy:
- Server-side tracking
- Bypasses ad blockers
- Better iOS 14+ attribution
- Improves data quality by 20-30%

---

## 💡 Ad Campaign Strategies Using Your Data

### Campaign 1: Product Retargeting
- **Audience:** ViewContent but not AddToCart (last 14 days)
- **Goal:** Get them to add to cart
- **Objective:** Conversions (AddToCart)

### Campaign 2: Cart Recovery
- **Audience:** AddToCart but not Purchase (last 7 days)
- **Goal:** Complete checkout
- **Objective:** Conversions (Purchase)
- **💰 High ROI potential**

### Campaign 3: Checkout Recovery
- **Audience:** InitiateCheckout but not Purchase (last 3 days)
- **Goal:** Complete purchase
- **Objective:** Conversions (Purchase)
- **💰 Highest intent, best conversion rates**

### Campaign 4: Lookalike Audiences
- **Source:** Purchasers (last 180 days)
- **Goal:** Find similar buyers
- **Objective:** Conversions (Purchase)
- **💰 Scale winning campaigns**

### Campaign 5: New Customer Acquisition
- **Audience:** Cold traffic + policy page viewers
- **Goal:** Build trust and convert
- **Objective:** Traffic → Conversions

---

## 📈 Success Benchmarks

### Good Performance:
- **View-to-Cart:** 15-25%
- **Cart-to-Checkout:** 60-80%
- **Checkout-to-Purchase:** 70-90%
- **Overall Conversion Rate:** 2-5%
- **ROAS:** 3-5x
- **Cost Per Purchase:** < ₹500

### Excellent Performance:
- **View-to-Cart:** 30%+
- **Cart-to-Checkout:** 85%+
- **Checkout-to-Purchase:** 95%+
- **Overall Conversion Rate:** 5%+
- **ROAS:** 5-10x
- **Cost Per Purchase:** < ₹300

---

## 🚨 Troubleshooting

### Events not showing?
1. Wait 20 minutes for initial processing
2. Check Test Events tab (real-time)
3. Install Pixel Helper extension
4. Clear browser cache
5. Disable ad blockers
6. Check browser console for errors

### Duplicate events?
- Normal for PageView (React strict mode in dev)
- Won't affect actual ad delivery
- Production will show correct counts

### Low tracking?
- Enable "Automatic Advanced Matching" in Events Manager
- Consider Conversions API for server-side tracking
- Ensure pixel is on all pages (check layout.tsx)

---

## 🎓 Resources

- **Events Manager:** https://business.facebook.com/events_manager2
- **Your Pixel:** ID 1539227623859764
- **Meta Pixel Docs:** https://developers.facebook.com/docs/meta-pixel
- **Test Events:** Use "Test Events" tab in Events Manager
- **Pixel Helper:** Chrome extension for debugging

---

## ✅ Summary

**You now have complete tracking for:**
- ✅ All purchases (with revenue)
- ✅ Complete sales funnel
- ✅ Product views & add-to-cart
- ✅ Checkout initiation
- ✅ User signups
- ✅ Search activity
- ✅ Contact form leads
- ✅ All policy page views
- ✅ FAQ engagement

**This gives you:**
- 📊 Full visibility into customer journey
- 🎯 Precise retargeting audiences
- 💰 Accurate ROAS measurement
- 📈 Data-driven optimization
- 🚀 Scalable advertising campaigns

**Your dashboard is ready to show you EXACTLY:**
- How many people viewed products
- How many added to cart
- How many started checkout
- How many completed purchases
- Total revenue generated
- Which products perform best
- Where customers drop off
- What to optimize next

🎉 **You're all set to scale your advertising with complete data visibility!**
