import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { authApi } from "../services/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load authentication state from localStorage on mount
  useEffect(() => {
    const loadAuthState = () => {
      try {
        const storedToken = localStorage.getItem('authToken');
        const storedUser = localStorage.getItem('authUser');
        
        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));
          console.log('✅ Auth state loaded from localStorage');
        }
      } catch (error) {
        console.error('❌ Error loading auth state:', error);
        // Clear corrupted data
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
      } finally {
        setLoading(false);
      }
    };

    loadAuthState();
  }, []);

  /**
   * Save authentication state to localStorage
   */
  const saveAuthState = (userData, tokenData) => {
    try {
      localStorage.setItem('authToken', tokenData);
      localStorage.setItem('authUser', JSON.stringify(userData));
      setUser(userData);
      setToken(tokenData);
      setError(null);
      console.log('✅ Auth state saved to localStorage');
    } catch (error) {
      console.error('❌ Error saving auth state:', error);
      setError('Failed to save authentication data');
    }
  };

  /**
   * Clear authentication state
   */
  const clearAuthState = () => {
    try {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      setUser(null);
      setToken(null);
      setError(null);
      console.log('✅ Auth state cleared');
    } catch (error) {
      console.error('❌ Error clearing auth state:', error);
    }
  };

  /**
   * Send OTP to phone number
   */
  const sendOTP = async (phoneNumber) => {
    try {
      setLoading(true);
      setError(null);
      console.log('📱 Sending OTP to:', phoneNumber);
      
      const response = await authApi.sendOTP(phoneNumber);
      console.log('✅ OTP sent successfully');
      return response;
    } catch (error) {
      console.error('❌ Error sending OTP:', error);
      setError(error.response?.data?.message || error.message || 'Failed to send OTP');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Verify OTP
   */
  const verifyOTP = async (phoneNumber, otp) => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔐 Verifying OTP for:', phoneNumber);
      
      const response = await authApi.verifyOTP(phoneNumber, otp);
      console.log('✅ OTP verified successfully');
      return response;
    } catch (error) {
      console.error('❌ Error verifying OTP:', error);
      setError(error.response?.data?.message || error.message || 'Failed to verify OTP');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Register user
   */
  const register = async (userData) => {
    try {
      setLoading(true);
      setError(null);
      console.log('👤 Registering user:', userData);
      
      const response = await authApi.register(userData);
      
      if (response?.token) {
        const userData = {
          name: userData.name,
          email: userData.email,
          phoneNumber: userData.phoneNumber,
          role: 'User'
        };
        saveAuthState(userData, response.token);
        console.log('✅ User registered and logged in successfully');
      }
      
      return response;
    } catch (error) {
      console.error('❌ Error registering user:', error);
      setError(error.response?.data?.message || error.message || 'Failed to register user');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Login user
   */
  const login = async (phoneNumber, otp) => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔑 Logging in user:', phoneNumber);
      
      const response = await authApi.login(phoneNumber, otp);
      
      if (response?.token) {
        // Fetch user profile to get complete user data
        try {
          const profileResponse = await authApi.getProfile();
          const userData = {
            ...profileResponse,
            phoneNumber,
            role: response.role || 'User'
          };
          saveAuthState(userData, response.token);
        } catch (profileError) {
          // If profile fetch fails, use basic user data
          const userData = {
            phoneNumber,
            role: response.role || 'User'
          };
          saveAuthState(userData, response.token);
        }
        
        console.log('✅ User logged in successfully');
      }
      
      return response;
    } catch (error) {
      console.error('❌ Error logging in user:', error);
      setError(error.response?.data?.message || error.message || 'Failed to login');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Call logout API if token exists
      if (token) {
        try {
          await authApi.logout();
        } catch (error) {
          console.warn('Logout API call failed:', error);
          // Continue with local logout even if API fails
        }
      }
      
      clearAuthState();
      console.log('✅ User logged out successfully');
    } catch (error) {
      console.error('❌ Error logging out:', error);
      setError('Failed to logout');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update user profile
   */
  const updateProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);
      console.log('✏️ Updating user profile:', profileData);
      
      const response = await authApi.updateProfile(profileData);
      
      if (response) {
        // Update user state with new profile data
        setUser(prevUser => ({
          ...prevUser,
          ...response
        }));
        
        // Update localStorage
        try {
          localStorage.setItem('authUser', JSON.stringify({
            ...user,
            ...response
          }));
        } catch (error) {
          console.warn('Failed to update localStorage:', error);
        }
        
        console.log('✅ Profile updated successfully');
      }
      
      return response;
    } catch (error) {
      console.error('❌ Error updating profile:', error);
      setError(error.response?.data?.message || error.message || 'Failed to update profile');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Resend OTP via SMS
   */
  const resendOTPText = async (phoneNumber) => {
    try {
      setLoading(true);
      setError(null);
      console.log('📱 Resending OTP via SMS to:', phoneNumber);
      
      const response = await authApi.resendOTPText(phoneNumber);
      console.log('✅ OTP resent via SMS successfully');
      return response;
    } catch (error) {
      console.error('❌ Error resending OTP via SMS:', error);
      setError(error.response?.data?.message || error.message || 'Failed to resend OTP');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Resend OTP via voice call
   */
  const resendOTPVoice = async (phoneNumber) => {
    try {
      setLoading(true);
      setError(null);
      console.log('📞 Resending OTP via voice call to:', phoneNumber);
      
      const response = await authApi.resendOTPVoice(phoneNumber);
      console.log('✅ OTP resent via voice call successfully');
      return response;
    } catch (error) {
      console.error('❌ Error resending OTP via voice call:', error);
      setError(error.response?.data?.message || error.message || 'Failed to resend OTP');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(() => ({
    user,
    token,
    loading,
    error,
    isAuthenticated: !!user && !!token,
    sendOTP,
    verifyOTP,
    register,
    login,
    logout,
    updateProfile,
    resendOTPText,
    resendOTPVoice,
    clearError: () => setError(null)
  }), [user, token, loading, error]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
