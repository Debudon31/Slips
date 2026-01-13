/**
 * Meta Pixel Testing Console Script
 * 
 * Run this in your browser console (F12) to test pixel events
 * 
 * Usage:
 * 1. Open your site in browser
 * 2. Press F12 to open console
 * 3. Paste this entire script and press Enter
 * 4. Navigate your site and watch events log
 */

console.log('🎯 Meta Pixel Test Script Loaded');
console.log('==================================');

// Check if pixel is loaded
if (typeof window.fbq !== 'undefined') {
  console.log('✅ Meta Pixel is loaded!');
  console.log('📍 Pixel ID: 1539227623859764');
} else {
  console.log('❌ Meta Pixel not loaded yet. Wait a moment...');
}

// Monitor all pixel events
const originalFbq = window.fbq;
const events = [];

window.fbq = function(...args) {
  const [action, eventName, params] = args;
  
  const timestamp = new Date().toLocaleTimeString();
  const eventInfo = {
    timestamp,
    action,
    eventName,
    params
  };
  
  events.push(eventInfo);
  
  console.group(`🔔 Pixel Event: ${eventName}`);
  console.log('⏰ Time:', timestamp);
  console.log('🎬 Action:', action);
  console.log('📊 Parameters:', params || 'none');
  console.groupEnd();
  
  // Call original function
  return originalFbq.apply(this, args);
};

// Copy properties from original function
Object.keys(originalFbq).forEach(key => {
  window.fbq[key] = originalFbq[key];
});

console.log('');
console.log('✨ Pixel monitoring active!');
console.log('Navigate your site to see events...');
console.log('');
console.log('📋 Available commands:');
console.log('  - showEvents()     : Show all tracked events');
console.log('  - clearEvents()    : Clear event history');
console.log('  - testAddToCart()  : Simulate AddToCart event');
console.log('  - testPurchase()   : Simulate Purchase event');
console.log('');

// Helper functions
window.showEvents = function() {
  console.table(events.map(e => ({
    Time: e.timestamp,
    Event: e.eventName,
    Action: e.action,
    HasParams: e.params ? 'Yes' : 'No'
  })));
  return events;
};

window.clearEvents = function() {
  events.length = 0;
  console.log('✅ Events cleared');
};

window.testAddToCart = function() {
  window.fbq('track', 'AddToCart', {
    content_ids: ['TEST123'],
    content_name: 'Test Product',
    content_type: 'product',
    value: 999,
    currency: 'INR',
    quantity: 1
  });
  console.log('✅ Test AddToCart event fired');
};

window.testPurchase = function() {
  window.fbq('track', 'Purchase', {
    content_ids: ['TEST123'],
    contents: [{id: 'TEST123', quantity: 1, item_price: 999}],
    content_type: 'product',
    value: 999,
    currency: 'INR',
    num_items: 1
  });
  console.log('✅ Test Purchase event fired');
};
