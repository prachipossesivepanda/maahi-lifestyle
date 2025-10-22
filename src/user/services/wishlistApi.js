import { apiService } from './apiConnector';

/**
 * Wishlist API service for frontend-backend communication
 */
export const wishlistApi = {
  /**
   * Add item to wishlist
   * @param {string} itemId - The item ID
   * @returns {Promise} API response
   */
  addToWishlist: async (itemId) => {
    try {
      console.log('🛒 Adding to wishlist:', { itemId });
      const response = await apiService.post('/userwishlist/create', {
        itemId
      });
      console.log('✅ Added to wishlist successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error adding to wishlist:', error);
      throw error;
    }
  },

  /**
   * Remove item from wishlist
   * @param {string} itemId - The item ID
   * @returns {Promise} API response
   */
  removeFromWishlist: async (itemId) => {
    try {
      console.log('🗑️ Removing from wishlist:', { itemId });
      const response = await apiService.put('/userwishlist/remove', {
        itemId
      });
      console.log('✅ Removed from wishlist successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error removing from wishlist:', error);
      throw error;
    }
  },

  /**
   * Get user's wishlist
   * @returns {Promise} API response with wishlist items
   */
  getWishlist: async () => {
    try {
      console.log('📋 Fetching wishlist...');
      const response = await apiService.get('/userwishlist/');
      console.log('✅ Wishlist fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching wishlist:', error);
      throw error;
    }
  },

  /**
   * Check if item is in wishlist
   * @param {string} itemId - The item ID
   * @returns {Promise<boolean>} True if item is in wishlist
   */
  isInWishlist: async (itemId) => {
    try {
      const wishlist = await wishlistApi.getWishlist();
      if (!wishlist?.items || !Array.isArray(wishlist.items)) {
        return false;
      }
      
      return wishlist.items.some(item => 
        item.itemId?._id === itemId
      );
    } catch (error) {
      console.error('❌ Error checking wishlist status:', error);
      return false;
    }
  }
};

// Export for testing purposes
if (typeof window !== 'undefined') {
  window.wishlistApi = wishlistApi;
}
