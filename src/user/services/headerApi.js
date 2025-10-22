import { apiService } from './apiConnector';

// Category API services
export const categoryApi = {
  // Get all categories
  getAllCategories: async () => {
    console.log('📂 Fetching all categories...');
    try {
      const response = await apiService.get('/category/');
      console.log('📂 Categories fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching categories:', error);
      throw error;
    }
  },

  // Get category by ID
  getCategoryById: async (categoryId) => {
    try {
      const response = await apiService.get(`/category/${categoryId}`);
      return response;
    } catch (error) {
      console.error('Error fetching category:', error);
      throw error;
    }
  },

  // Search categories
  searchCategories: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.keyword) queryParams.append('keyword', params.keyword);
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);
      if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);

      const url = `/category/search${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error searching categories:', error);
      throw error;
    }
  },
};

// SubCategory API services
export const subCategoryApi = {
  // Get all subcategories
  getAllSubCategories: async () => {
    try {
      const response = await apiService.get('/subcategory/');
      return response;
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      throw error;
    }
  },

  // Get subcategories by category ID
  getSubCategoriesByCategory: async (categoryId) => {
    console.log('📂 Fetching subcategories for category:', categoryId);
    try {
      const response = await apiService.get(`/subcategory/categories/${categoryId}`);
      console.log('📂 Subcategories fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching subcategories by category:', error);
      throw error;
    }
  },

  // Get subcategory by ID
  getSubCategoryById: async (subCategoryId) => {
    try {
      const response = await apiService.get(`/subcategory/${subCategoryId}`);
      return response;
    } catch (error) {
      console.error('Error fetching subcategory:', error);
      throw error;
    }
  },
};

// Items API services
export const itemsApi = {
  // Get all items
  getAllItems: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);

      const url = `/items/${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error fetching items:', error);
      throw error;
    }
  },

  // Get item by ID
  getItemById: async (itemId) => {
    try {
      const response = await apiService.get(`/items/${itemId}`);
      return response;
    } catch (error) {
      console.error('Error fetching item:', error);
      throw error;
    }
  },

  // Get items by category
  getItemsByCategory: async (categoryId, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);

      const url = `/items/category/${categoryId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error fetching items by category:', error);
      throw error;
    }
  },

  // Get items by subcategory
  getItemsBySubCategory: async (subCategoryId, params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);

      const url = `/items/subcategory/${subCategoryId}${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error fetching items by subcategory:', error);
      throw error;
    }
  },

  // Search items
  searchItems: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.keyword) queryParams.append('keyword', params.keyword);
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);
      if (params.sortBy) queryParams.append('sortBy', params.sortBy);

      const url = `/items/search${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error searching items:', error);
      throw error;
    }
  },

  // Filter items
  filterItems: async (filters = {}) => {
    try {
      const response = await apiService.get('/items/filter', { params: filters });
      return response;
    } catch (error) {
      console.error('Error filtering items:', error);
      throw error;
    }
  },

  // Sort items
  sortItems: async (sortBy = 'latest', params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      queryParams.append('sortBy', sortBy);
      
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);

      const url = `/items/sort${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error sorting items:', error);
      throw error;
    }
  },
};

// Filter API services
export const filterApi = {
  // Get all filters
  getAllFilters: async () => {
    try {
      const response = await apiService.get('/filter/');
      return response;
    } catch (error) {
      console.error('Error fetching filters:', error);
      throw error;
    }
  },

  // Get filter by ID
  getFilterById: async (filterId) => {
    try {
      const response = await apiService.get(`/filter/${filterId}`);
      return response;
    } catch (error) {
      console.error('Error fetching filter:', error);
      throw error;
    }
  },

  // Search filters
  searchFilters: async (params = {}) => {
    try {
      const queryParams = new URLSearchParams();
      
      if (params.keyword) queryParams.append('keyword', params.keyword);
      if (params.page) queryParams.append('page', params.page);
      if (params.limit) queryParams.append('limit', params.limit);

      const url = `/filter/search${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
      const response = await apiService.get(url);
      return response;
    } catch (error) {
      console.error('Error searching filters:', error);
      throw error;
    }
  },
};

// Homepage banner API services
export const bannerApi = {
  // Get all banners
  getAllBanners: async () => {
    try {
      const response = await apiService.get('/home-page-banner/');
      return response;
    } catch (error) {
      console.error('Error fetching banners:', error);
      throw error;
    }
  },

  // Get banner by ID
  getBannerById: async (bannerId) => {
    try {
      const response = await apiService.get(`/home-page-banner/${bannerId}`);
      return response;
    } catch (error) {
      console.error('Error fetching banner:', error);
      throw error;
    }
  },
};

// Export all APIs
export const headerApi = {
  categoryApi,
  subCategoryApi,
  itemsApi,
  filterApi,
  bannerApi,
};

export default headerApi;
