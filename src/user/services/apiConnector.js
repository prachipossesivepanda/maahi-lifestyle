import axios from 'axios';

// Base API configuration
const API_BASE_URL = 'http://localhost:4000/api';

// Debug function to check API configuration
console.log('🔧 API Configuration:', {
  baseURL: API_BASE_URL,
  fullCategoriesURL: `${API_BASE_URL}/category/`,
  timestamp: new Date().toISOString()
});

// Make API base URL available globally for debugging
window.API_BASE_URL = API_BASE_URL;
window.API_CATEGORIES_URL = `${API_BASE_URL}/category/`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    console.log('🚀 API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
      headers: config.headers
    });
    
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token added to request');
    } else {
      console.log('⚠️ No token found in localStorage');
    }
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ API Response:', {
      status: response.status,
      statusText: response.statusText,
      url: response.config.url,
      data: response.data
    });
    return response;
  },
  async (error) => {
    console.error('❌ API Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      message: error.message,
      response: error.response?.data
    });

    const originalRequest = error.config;

    // Handle 401 errors (token expired)
    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log('🔄 Attempting token refresh...');
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
            refreshToken: refreshToken
          });
          
          const { accessToken } = response.data.data;
          localStorage.setItem('accessToken', accessToken);
          console.log('✅ Token refreshed successfully');
          
          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        console.error('❌ Token refresh failed:', refreshError);
        // Refresh failed, redirect to login
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// API Response handler
const handleApiResponse = (response) => {
  console.log('📦 Processing API response:', {
    success: response.data.success,
    message: response.data.message,
    data: response.data.data,
    fullResponse: response.data
  });
  
  // Handle both apiResponse format and custom response format
  if (response.data.success === true) {
    // Standard apiResponse format
    console.log('✅ API call successful (apiResponse format)');
    return response.data.data || response.data;
  } else if (response.data.success === false) {
    // Standard apiResponse format with error
    console.error('❌ API call failed (apiResponse format):', response.data.message);
    throw new Error(response.data.message || 'API request failed');
  } else if (response.data.message && (response.data.data || response.data.colors)) {
    // Custom response format (like itemDetails API)
    console.log('✅ API call successful (custom format)');
    return response.data;
  } else {
    // Fallback: if no success field, assume it's successful if we have data
    console.log('✅ API call successful (fallback)');
    return response.data;
  }
};

// Error handler
const handleApiError = (error) => {
  console.error('🚨 API Error Handler:', {
    type: error.response ? 'Server Error' : error.request ? 'Network Error' : 'Other Error',
    error: error
  });
  
  if (error.response) {
    // Server responded with error status
    const message = error.response.data?.message || 'Server error occurred';
    const status = error.response.status;
    console.error('🔴 Server Error:', { message, status });
    return { error: message, status };
  } else if (error.request) {
    // Request was made but no response received
    console.error('🟡 Network Error: No response received');
    return { error: 'Network error - please check your connection', status: 0 };
  } else {
    // Something else happened
    console.error('🟠 Other Error:', error.message);
    return { error: error.message || 'An unexpected error occurred', status: 0 };
  }
};

// Generic API methods
export const apiService = {
  // GET request
  get: async (url, config = {}) => {
    console.log('🔍 Making GET request to:', url);
    try {
      const response = await apiClient.get(url, config);
      return handleApiResponse(response);
    } catch (error) {
      console.error('❌ GET request failed for:', url);
      throw handleApiError(error);
    }
  },

  // POST request
  post: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.post(url, data, config);
      return handleApiResponse(response);
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // PUT request
  put: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.put(url, data, config);
      return handleApiResponse(response);
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // DELETE request
  delete: async (url, config = {}) => {
    try {
      const response = await apiClient.delete(url, config);
      return handleApiResponse(response);
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // PATCH request
  patch: async (url, data = {}, config = {}) => {
    try {
      const response = await apiClient.patch(url, data, config);
      return handleApiResponse(response);
    } catch (error) {
      throw handleApiError(error);
    }
  },

  // Upload file
  upload: async (url, formData, config = {}) => {
    try {
      const response = await apiClient.post(url, formData, {
        ...config,
        headers: {
          'Content-Type': 'multipart/form-data',
          ...config.headers,
        },
      });
      return handleApiResponse(response);
    } catch (error) {
      throw handleApiError(error);
    }
  },
};

// Token management
export const tokenService = {
  setTokens: (accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  },

  getAccessToken: () => {
    return localStorage.getItem('accessToken');
  },

  getRefreshToken: () => {
    return localStorage.getItem('refreshToken');
  },

  clearTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },
};

export default apiService;
