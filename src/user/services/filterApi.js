import { apiService } from './apiConnector';

const filterApi = {
  // Get all filters
  getAllFilters: async () => {
    try {
      console.log('🔍 Fetching all filters...');
      const response = await apiService.get('/filter');
      console.log('✅ Filters fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching filters:', error);
      throw error;
    }
  },

  // Search filters with pagination
  searchFilters: async (params = {}) => {
    try {
      const { keyword = '', page = 1, limit = 10, sortBy = 'createdAt', sortOrder = 'desc' } = params;
      console.log('🔍 Searching filters with params:', params);
      
      const queryParams = new URLSearchParams({
        keyword,
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        sortOrder
      });
      
      const response = await apiService.get(`/filter/search?${queryParams}`);
      console.log('✅ Filters search completed:', response);
      return response;
    } catch (error) {
      console.error('❌ Error searching filters:', error);
      throw error;
    }
  },

  // Get filter by ID
  getFilterById: async (id) => {
    try {
      console.log(`🔍 Fetching filter by ID: ${id}`);
      const response = await apiService.get(`/filter/${id}`);
      console.log('✅ Filter fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching filter:', error);
      throw error;
    }
  }
};

export default filterApi;
