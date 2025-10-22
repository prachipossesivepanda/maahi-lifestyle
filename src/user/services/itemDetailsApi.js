import { apiService } from './apiConnector';

/**
 * Item Details API service for frontend-backend communication
 */
export const itemDetailsApi = {
  /**
   * Get item details by item ID
   * @param {string} itemId - The item ID
   * @returns {Promise} API response with item details
   */
  getItemDetailsByItemId: async (itemId) => {
    try {
      console.log('📋 Fetching item details for itemId:', itemId);
      const response = await apiService.get(`/itemdetails/item/${itemId}`);
      console.log('✅ Item details fetched successfully:', response);
      
      // The apiConnector now returns the full response for custom formats
      return response;
    } catch (error) {
      console.error('❌ Error fetching item details:', error);
      throw error;
    }
  },

  /**
   * Get item detail by itemDetailId
   * @param {string} itemDetailId - The item detail ID
   * @returns {Promise} API response with item detail
   */
  getItemDetailById: async (itemDetailId) => {
    try {
      console.log('📋 Fetching item detail by ID:', itemDetailId);
      const response = await apiService.get(`/itemdetails/${itemDetailId}`);
      console.log('✅ Item detail fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching item detail:', error);
      throw error;
    }
  }
};

// Export for testing purposes
if (typeof window !== 'undefined') {
  window.itemDetailsApi = itemDetailsApi;
}
