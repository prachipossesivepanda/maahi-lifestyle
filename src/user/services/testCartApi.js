import { cartApi } from './cartApi';

/**
 * Test functions for Cart API
 * These functions are exposed globally for easy testing in the browser console
 */

// Test data
const testItem = {
  itemId: '68d79fa1cf259bf5194ccfb2', // Limited Edition Hoodie
  quantity: 1,
  size: 'M',
  color: 'Black',
  skuId: '1758961569124zex5c3xny' // SKU ID for M size Black color
};

// Global test functions
window.testCartApi = {
  /**
   * Test adding item to cart
   */
  async testAddToCart() {
    try {
      console.log('🧪 Testing add to cart...');
      const response = await cartApi.addToCart(testItem);
      console.log('✅ Add to cart test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Add to cart test failed:', error);
      throw error;
    }
  },

  /**
   * Test getting cart
   */
  async testGetCart() {
    try {
      console.log('🧪 Testing get cart...');
      const response = await cartApi.getCart();
      console.log('✅ Get cart test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Get cart test failed:', error);
      throw error;
    }
  },

  /**
   * Test updating cart item quantity
   */
  async testUpdateQuantity() {
    try {
      console.log('🧪 Testing update quantity...');
      const response = await cartApi.updateQuantity({
        ...testItem,
        action: 'increase'
      });
      console.log('✅ Update quantity test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Update quantity test failed:', error);
      throw error;
    }
  },

  /**
   * Test removing item from cart
   */
  async testRemoveFromCart() {
    try {
      console.log('🧪 Testing remove from cart...');
      const response = await cartApi.removeFromCart({
        itemId: testItem.itemId,
        size: testItem.size,
        color: testItem.color,
        skuId: testItem.skuId
      });
      console.log('✅ Remove from cart test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Remove from cart test failed:', error);
      throw error;
    }
  },

  /**
   * Run all cart API tests
   */
  async runAllTests() {
    try {
      console.log('🚀 Running all cart API tests...');
      
      // Test 1: Add to cart
      await this.testAddToCart();
      
      // Test 2: Get cart
      await this.testGetCart();
      
      // Test 3: Update quantity
      await this.testUpdateQuantity();
      
      // Test 4: Get cart again to verify update
      await this.testGetCart();
      
      // Test 5: Remove from cart
      await this.testRemoveFromCart();
      
      // Test 6: Get cart to verify removal
      await this.testGetCart();
      
      console.log('🎉 All cart API tests completed successfully!');
    } catch (error) {
      console.error('💥 Cart API tests failed:', error);
      throw error;
    }
  },

  /**
   * Get test item data
   */
  getTestItem() {
    return testItem;
  }
};

// Log available test functions
console.log('🧪 Cart API test functions available:');
console.log('- testCartApi.testAddToCart()');
console.log('- testCartApi.testGetCart()');
console.log('- testCartApi.testUpdateQuantity()');
console.log('- testCartApi.testRemoveFromCart()');
console.log('- testCartApi.runAllTests()');
console.log('- testCartApi.getTestItem()');
