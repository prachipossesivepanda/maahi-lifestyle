import { orderApi } from "./orderApi";

/**
 * Test functions for Order API
 * These functions are exposed globally for testing in browser console
 */

const testOrderApi = {
  /**
   * Test creating an order
   */
  async testCreateOrder() {
    try {
      console.log('🧪 Testing create order...');
      const testOrderData = {
        orderDetails: [
          {
            itemId: "68d79fa1cf259bf5194ccfb2", // Replace with actual item ID
            quantity: 1,
            size: "M",
            color: "Black",
            skuId: "1758961569124zex5c3xny" // Replace with actual SKU ID
          }
        ],
        invoice: [
          { key: 'Cart Total', value: 3500 },
          { key: 'Discounted Price', value: 2799 },
          { key: 'Coupon Discount', value: 0 },
          { key: 'GST', value: 504 },
          { key: 'Shipping Charges', value: 0 },
          { key: 'Total Amount', value: 3303 }
        ],
        shippingAddressId: "68d79fa1cf259bf5194cd02e", // Replace with actual address ID
        paymentMethod: "COD",
        totalAmount: 3303
      };
      
      const response = await orderApi.createOrder(testOrderData);
      console.log('✅ Create order test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Create order test failed:', error);
      throw error;
    }
  },

  /**
   * Test fetching order history
   */
  async testGetOrderHistory() {
    try {
      console.log('🧪 Testing get order history...');
      const response = await orderApi.getOrderHistory();
      console.log('✅ Get order history test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Get order history test failed:', error);
      throw error;
    }
  },

  /**
   * Test fetching specific order
   */
  async testGetOrderById() {
    try {
      console.log('🧪 Testing get order by ID...');
      const testOrderId = "ORD-1758961569124-abc123"; // Replace with actual order ID
      const response = await orderApi.getOrderById(testOrderId);
      console.log('✅ Get order by ID test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Get order by ID test failed:', error);
      throw error;
    }
  },

  /**
   * Test cancelling an order
   */
  async testCancelOrder() {
    try {
      console.log('🧪 Testing cancel order...');
      const testOrderId = "ORD-1758961569124-abc123"; // Replace with actual order ID
      const response = await orderApi.cancelOrder(testOrderId, "User requested cancellation");
      console.log('✅ Cancel order test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Cancel order test failed:', error);
      throw error;
    }
  },

  /**
   * Test verifying payment
   */
  async testVerifyPayment() {
    try {
      console.log('🧪 Testing verify payment...');
      const testMerchantOrderId = "merchant-order-123"; // Replace with actual merchant order ID
      const response = await orderApi.verifyPayment(testMerchantOrderId);
      console.log('✅ Verify payment test successful:', response);
      return response;
    } catch (error) {
      console.error('❌ Verify payment test failed:', error);
      throw error;
    }
  },

  /**
   * Run all tests
   */
  async runAllTests() {
    console.log('🚀 Running all Order API tests...');
    const results = {};
    
    try {
      results.getOrderHistory = await this.testGetOrderHistory();
    } catch (error) {
      results.getOrderHistory = { error: error.message };
    }
    
    try {
      results.getOrderById = await this.testGetOrderById();
    } catch (error) {
      results.getOrderById = { error: error.message };
    }
    
    console.log('📊 All Order API tests completed:', results);
    return results;
  }
};

// Expose test functions globally for browser console testing
window.testOrderApi = testOrderApi;

export default testOrderApi;
