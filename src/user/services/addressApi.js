import { apiService } from "./apiConnector";

/**
 * Address API service for frontend-backend communication
 */
export const addressApi = {
  /**
   * Create a new address
   * @param {Object} addressData - Address data to create
   * @param {string} addressData.name - Name
   * @param {string} addressData.phoneNumber - Phone number
   * @param {string} addressData.email - Email
   * @param {string} addressData.pincode - Pincode
   * @param {string} addressData.addressLine1 - Address line 1
   * @param {string} addressData.addressLine2 - Address line 2 (optional)
   * @param {string} addressData.cityTown - City/Town
   * @param {string} addressData.state - State
   * @param {string} addressData.country - Country
   * @param {string} addressData.addressType - Address type (Home/Office)
   * @param {boolean} addressData.isDefault - Is default address
   * @returns {Promise} API response
   */
  createAddress: async (addressData) => {
    try {
      console.log('🏠 Creating address:', addressData);
      const response = await apiService.post('/user/address/create', addressData);
      console.log('✅ Address created successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error creating address:', error);
      throw error;
    }
  },

  /**
   * Get user's addresses
   * @returns {Promise} API response with addresses
   */
  getAddresses: async () => {
    try {
      console.log('📋 Fetching user addresses...');
      const response = await apiService.get('/user/address/');
      console.log('✅ Addresses fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching addresses:', error);
      throw error;
    }
  },

  /**
   * Update an address
   * @param {string} addressId - Address ID to update
   * @param {Object} addressData - Updated address data
   * @returns {Promise} API response
   */
  updateAddress: async (addressId, addressData) => {
    try {
      console.log('✏️ Updating address:', addressId, addressData);
      const response = await apiService.put(`/user/address/${addressId}`, addressData);
      console.log('✅ Address updated successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error updating address:', error);
      throw error;
    }
  },

  /**
   * Delete an address
   * @param {string} addressId - Address ID to delete
   * @returns {Promise} API response
   */
  deleteAddress: async (addressId) => {
    try {
      console.log('🗑️ Deleting address:', addressId);
      const response = await apiService.delete(`/user/address/${addressId}`);
      console.log('✅ Address deleted successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error deleting address:', error);
      throw error;
    }
  }
};
