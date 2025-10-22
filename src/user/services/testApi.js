// Test API connectivity
import { categoryApi } from './headerApi';

export const testApiConnection = async () => {
  console.log('🧪 Starting API connection test...');
  console.log('🔗 API Base URL: http://localhost:4000/api');
  console.log('📂 Testing categories endpoint: /category/');
  
  try {
    console.log('📡 Making API call...');
    const categories = await categoryApi.getAllCategories();
    console.log('✅ API Connection successful!');
    console.log('📦 Categories received:', categories);
    console.log('📊 Categories count:', categories?.length || 0);
    return { success: true, data: categories };
  } catch (error) {
    console.error('❌ API Connection failed:', error);
    console.error('🔍 Error details:', {
      message: error.message,
      status: error.status,
      type: typeof error
    });
    return { success: false, error: error.message };
  }
};

// Test function to be called from browser console
window.testApi = testApiConnection;
console.log('🧪 Test API function available as window.testApi()');
