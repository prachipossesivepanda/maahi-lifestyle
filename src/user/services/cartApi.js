import { apiService } from "./apiConnector";

/**
 * Cart API service for frontend-backend communication
 */
export const cartApi = {
  /**
   * Add item to cart
   * @param {Object} itemData - Item data to add to cart
   * @param {string} itemData.itemId - Item ID
   * @param {number} itemData.quantity - Quantity to add
   * @param {string} itemData.size - Size of the item
   * @param {string} itemData.color - Color of the item
   * @param {string} itemData.skuId - SKU ID for the specific size/color combination
   * @returns {Promise} API response
   */
  addToCart: async (itemData) => {
    try {
      console.log('🛒 Adding item to cart:', itemData);
      const response = await apiService.post('/usercart/create', itemData);
      console.log('✅ Item added to cart successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error adding item to cart:', error);
      throw error;
    }
  },

  /**
   * Remove item from cart
   * @param {Object} itemData - Item data to remove from cart
   * @param {string} itemData.itemId - Item ID
   * @param {string} itemData.size - Size of the item
   * @param {string} itemData.color - Color of the item
   * @param {string} itemData.skuId - SKU ID for the specific size/color combination
   * @returns {Promise} API response
   */
  removeFromCart: async (itemData) => {
    try {
      console.log('🗑️ Removing item from cart:', itemData);
      const response = await apiService.delete('/usercart/removeitem', { data: itemData });
      console.log('✅ Item removed from cart successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error removing item from cart:', error);
      throw error;
    }
  },

  /**
   * Get user's cart
   * @returns {Promise} API response with cart data
   */
  getCart: async () => {
    try {
      console.log('📦 Fetching user cart...');
      const response = await apiService.get('/usercart/');
      console.log('✅ Cart fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching cart:', error);
      throw error;
    }
  },

  /**
   * Update cart item quantity
   * @param {Object} itemData - Item data to update
   * @param {string} itemData.itemId - Item ID
   * @param {string} itemData.size - Size of the item
   * @param {string} itemData.color - Color of the item
   * @param {string} itemData.skuId - SKU ID for the specific size/color combination
   * @param {string} itemData.action - Action to perform ('increase' or 'decrease')
   * @returns {Promise} API response
   */
  updateQuantity: async (itemData) => {
    try {
      console.log('🔄 Updating cart item quantity:', itemData);
      const response = await apiService.put('/usercart/update-quantity', itemData);
      console.log('✅ Cart item quantity updated successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error updating cart item quantity:', error);
      throw error;
    }
  },

  /**
   * Get cart by admin (for admin users)
   * @param {string} userId - User ID to get cart for
   * @returns {Promise} API response
   */
  getCartByAdmin: async (userId) => {
    try {
      console.log('👨‍💼 Fetching cart by admin for user:', userId);
      const response = await apiService.get(`/usercart/admin/${userId}`);
      console.log('✅ Cart fetched by admin successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching cart by admin:', error);
      throw error;
    }
  }
};
