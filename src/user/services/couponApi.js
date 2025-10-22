import { apiService } from "./apiConnector";

/**
 * Coupon API service for frontend-backend communication
 */
export const couponApi = {
  /**
   * Apply coupon by user
   * @param {Object} couponData - Coupon application data
   * @param {string} couponData.couponCode - Coupon code to apply
   * @param {number} couponData.totalAmount - Total amount for coupon validation
   * @param {Array} couponData.categories - Categories for coupon validation (optional)
   * @returns {Promise} API response
   */
  applyCouponByUser: async (couponData) => {
    try {
      console.log('🎫 Applying coupon:', couponData);
      const response = await apiService.post('/coupon/apply-by-user', couponData);
      console.log('✅ Coupon applied successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error applying coupon:', error);
      throw error;
    }
  },

  /**
   * Get all coupons (for admin or public listing)
   * @param {Object} params - Query parameters for filtering and pagination
   * @returns {Promise} API response
   */
  getAllCoupons: async (params = {}) => {
    try {
      console.log('📋 Fetching all coupons:', params);
      const response = await apiService.get('/coupon/all', { params });
      console.log('✅ Coupons fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching coupons:', error);
      throw error;
    }
  }
};

