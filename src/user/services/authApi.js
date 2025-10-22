import { apiService } from './apiConnector';

/**
 * Authentication API service for frontend-backend communication
 */
export const authApi = {
  /**
   * Send OTP to phone number
   * @param {string} phoneNumber - 10-digit phone number
   * @returns {Promise} API response
   */
  sendOTP: async (phoneNumber) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '').slice(-10);
      console.log('📱 Sending OTP to:', phoneNumber, '-> Clean:', cleanPhoneNumber);
      
      const response = await apiService.post('/auth/otp', {
        phoneNumber: cleanPhoneNumber
      });
      console.log('✅ OTP sent successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error sending OTP:', error);
      throw error;
    }
  },

  /**
   * Verify OTP
   * @param {string} phoneNumber - Phone number
   * @param {string} otp - OTP code
   * @returns {Promise} API response
   */
  verifyOTP: async (phoneNumber, otp) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '').slice(-10);
      console.log('🔐 Verifying OTP for:', phoneNumber, '-> Clean:', cleanPhoneNumber);
      
      const response = await apiService.post('/auth/otp/verify', {
        phoneNumber: cleanPhoneNumber,
        otp
      });
      console.log('✅ OTP verified successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error verifying OTP:', error);
      throw error;
    }
  },

  /**
   * Register user with OTP
   * @param {Object} userData - User registration data
   * @returns {Promise} API response
   */
  register: async (userData) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = userData.phoneNumber.replace(/\D/g, '').slice(-10);
      const cleanUserData = {
        ...userData,
        phoneNumber: cleanPhoneNumber
      };
      
      console.log('👤 Registering user:', userData, '-> Clean:', cleanUserData);
      const response = await apiService.post('/auth/signup/otp', cleanUserData);
      console.log('✅ User registered successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error registering user:', error);
      throw error;
    }
  },

  /**
   * Login user with OTP
   * @param {string} phoneNumber - Phone number
   * @param {string} otp - OTP code
   * @returns {Promise} API response
   */
  login: async (phoneNumber, otp) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '').slice(-10);
      console.log('🔑 Logging in user:', phoneNumber, '-> Clean:', cleanPhoneNumber);
      
      const response = await apiService.post('/auth/login/otp', {
        phoneNumber: cleanPhoneNumber,
        otp
      });
      console.log('✅ User logged in successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error logging in user:', error);
      throw error;
    }
  },

  /**
   * Get user profile
   * @returns {Promise} API response
   */
  getProfile: async () => {
    try {
      console.log('👤 Fetching user profile...');
      const response = await apiService.get('/auth/profile');
      console.log('✅ Profile fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching profile:', error);
      throw error;
    }
  },

  /**
   * Update user profile
   * @param {Object} profileData - Profile data to update
   * @returns {Promise} API response
   */
  updateProfile: async (profileData) => {
    try {
      console.log('✏️ Updating user profile:', profileData);
      const response = await apiService.put('/auth/profile', profileData);
      console.log('✅ Profile updated successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error updating profile:', error);
      throw error;
    }
  },

  /**
   * Resend OTP via SMS
   * @param {string} phoneNumber - Phone number
   * @returns {Promise} API response
   */
  resendOTPText: async (phoneNumber) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '').slice(-10);
      console.log('📱 Resending OTP via SMS to:', phoneNumber, '-> Clean:', cleanPhoneNumber);
      
      const response = await apiService.post('/auth/otp/resend/text', {
        phoneNumber: cleanPhoneNumber
      });
      console.log('✅ OTP resent via SMS successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error resending OTP via SMS:', error);
      throw error;
    }
  },

  /**
   * Resend OTP via voice call
   * @param {string} phoneNumber - Phone number
   * @returns {Promise} API response
   */
  resendOTPVoice: async (phoneNumber) => {
    try {
      // Extract 10-digit number from phone number (remove country code)
      const cleanPhoneNumber = phoneNumber.replace(/\D/g, '').slice(-10);
      console.log('📞 Resending OTP via voice call to:', phoneNumber, '-> Clean:', cleanPhoneNumber);
      
      const response = await apiService.post('/auth/otp/resend/voice', {
        phoneNumber: cleanPhoneNumber
      });
      console.log('✅ OTP resent via voice call successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error resending OTP via voice call:', error);
      throw error;
    }
  },

  /**
   * Logout user
   * @returns {Promise} API response
   */
  logout: async () => {
    try {
      console.log('🚪 Logging out user...');
      const response = await apiService.post('/auth/logout');
      console.log('✅ User logged out successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error logging out:', error);
      throw error;
    }
  }
};

// Export for testing purposes
if (typeof window !== 'undefined') {
  window.authApi = authApi;
}
