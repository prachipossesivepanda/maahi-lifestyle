import { apiService } from './apiConnector';

/**
 * Order API service for frontend-backend communication
 */
export const orderApi = {
  /**
   * Get all orders for the authenticated user
   * @returns {Promise} API response with user orders
   */
  getOrderHistory: async () => {
    try {
      console.log('📦 Fetching user order history...');
      const response = await apiService.get('/user/order/');
      console.log('✅ Order history fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching order history:', error);
      throw error;
    }
  },

  /**
   * Get a specific order by orderId
   * @param {string} orderId - The order ID
   * @returns {Promise} API response with order details
   */
  getOrderById: async (orderId) => {
    try {
      console.log('📦 Fetching order by ID:', orderId);
      const response = await apiService.get(`/user/order/${orderId}`);
      console.log('✅ Order fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching order:', error);
      throw error;
    }
  },

  /**
   * Create a new order
   * @param {Object} orderData - Order creation data
   * @returns {Promise} API response with created order
   */
  createOrder: async (orderData) => {
    try {
      console.log('📦 Creating new order:', orderData);
      const response = await apiService.post('/user/order/create', orderData);
      console.log('✅ Order created successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error creating order:', error);
      throw error;
    }
  },

  /**
   * Verify payment for an order (Nanokart Payment API)
   * @param {Object} paymentData - Payment verification data
   * @param {string} paymentData.merchantTransactionId - Nanokart merchant transaction ID
   * @returns {Promise} API response with payment status
   */
  verifyPayment: async (paymentData) => {
    try {
      console.log('💳 Verifying payment with Nanokart API:', paymentData);
      const response = await apiService.post('/user/order/verify-payment', paymentData);
      console.log('✅ Payment verified successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error verifying payment:', error);
      throw error;
    }
  },

  /**
   * Check payment status (alternative endpoint)
   * @param {string} merchantTransactionId - Nanokart merchant transaction ID
   * @returns {Promise} API response with payment status
   */
  checkPaymentStatus: async (merchantTransactionId) => {
    try {
      console.log('💳 Checking payment status:', merchantTransactionId);
      const response = await apiService.get(`/payment/status/${merchantTransactionId}`);
      console.log('✅ Payment status checked:', response);
      return response;
    } catch (error) {
      console.error('❌ Error checking payment status:', error);
      throw error;
    }
  },

  /**
   * Cancel an order
   * @param {Object} cancelData - Order cancellation data
   * @returns {Promise} API response with cancellation status
   */
  cancelOrder: async (cancelData) => {
    try {
      console.log('❌ Cancelling order:', cancelData);
      const response = await apiService.post('/user/order/cancel', cancelData);
      console.log('✅ Order cancelled successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error cancelling order:', error);
      throw error;
    }
  },

  /**
   * Initiate return and refund
   * @param {Object} returnData - Return and refund data
   * @returns {Promise} API response with return status
   */
  returnRefund: async (returnData) => {
    try {
      console.log('🔄 Initiating return and refund:', returnData);
      const response = await apiService.post('/user/order/return-refund', returnData);
      console.log('✅ Return and refund initiated successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error initiating return and refund:', error);
      throw error;
    }
  },

  /**
   * Initiate return and exchange
   * @param {Object} exchangeData - Return and exchange data
   * @returns {Promise} API response with exchange status
   */
  returnAndExchange: async (exchangeData) => {
    try {
      console.log('🔄 Initiating return and exchange:', exchangeData);
      const response = await apiService.post('/user/order/return-exchange', exchangeData);
      console.log('✅ Return and exchange initiated successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error initiating return and exchange:', error);
      throw error;
    }
  }
};

// Export for testing purposes
if (typeof window !== 'undefined') {
  window.orderApi = orderApi;
}