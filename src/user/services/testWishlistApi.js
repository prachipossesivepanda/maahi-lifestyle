import { wishlistApi } from './wishlistApi';

/**
 * Test functions for wishlist API integration
 * Available in browser console as window.testWishlistApi()
 */
export const testWishlistApi = {
  /**
   * Test getting wishlist
   */
  async testGetWishlist() {
    try {
      console.log('🧪 Testing getWishlist...');
      const result = await wishlistApi.getWishlist();
      console.log('✅ Get wishlist result:', result);
      return result;
    } catch (error) {
      console.error('❌ Get wishlist error:', error);
      return error;
    }
  },

  /**
   * Test adding item to wishlist
   * @param {string} itemId - Item ID to add
   * @param {string} color - Color variant
   */
  async testAddToWishlist(itemId = '68b22a509635a8ff72327eba', color = 'red') {
    try {
      console.log('🧪 Testing addToWishlist...', { itemId, color });
      const result = await wishlistApi.addToWishlist(itemId, color);
      console.log('✅ Add to wishlist result:', result);
      return result;
    } catch (error) {
      console.error('❌ Add to wishlist error:', error);
      return error;
    }
  },

  /**
   * Test removing item from wishlist
   * @param {string} itemId - Item ID to remove
   * @param {string} color - Color variant
   */
  async testRemoveFromWishlist(itemId = '68b22a509635a8ff72327eba', color = 'red') {
    try {
      console.log('🧪 Testing removeFromWishlist...', { itemId, color });
      const result = await wishlistApi.removeFromWishlist(itemId, color);
      console.log('✅ Remove from wishlist result:', result);
      return result;
    } catch (error) {
      console.error('❌ Remove from wishlist error:', error);
      return error;
    }
  },

  /**
   * Test checking if item is in wishlist
   * @param {string} itemId - Item ID to check
   * @param {string} color - Color variant
   */
  async testIsInWishlist(itemId = '68b22a509635a8ff72327eba', color = 'red') {
    try {
      console.log('🧪 Testing isInWishlist...', { itemId, color });
      const result = await wishlistApi.isInWishlist(itemId, color);
      console.log('✅ Is in wishlist result:', result);
      return result;
    } catch (error) {
      console.error('❌ Is in wishlist error:', error);
      return error;
    }
  },

  /**
   * Run all tests
   */
  async runAllTests() {
    console.log('🚀 Running all wishlist API tests...');
    
    try {
      // Test 1: Get wishlist
      await this.testGetWishlist();
      
      // Test 2: Add item
      await this.testAddToWishlist();
      
      // Test 3: Check if in wishlist
      await this.testIsInWishlist();
      
      // Test 4: Remove item
      await this.testRemoveFromWishlist();
      
      // Test 5: Get wishlist again
      await this.testGetWishlist();
      
      console.log('✅ All wishlist API tests completed!');
    } catch (error) {
      console.error('❌ Test suite error:', error);
    }
  }
};

// Make available in browser console
if (typeof window !== 'undefined') {
  window.testWishlistApi = testWishlistApi;
  console.log('🧪 Wishlist API test functions available as window.testWishlistApi()');
}
