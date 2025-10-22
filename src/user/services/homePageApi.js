import { apiService } from './apiConnector';

// Homepage Section API services
export const homePageApi = {
  // Get all homepage sections
  getAllSections: async () => {
    console.log('🏠 Fetching all homepage sections...');
    try {
      const response = await apiService.get('/homepage-sections/');
      console.log('🏠 Homepage sections fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching homepage sections:', error);
      throw error;
    }
  },

  // Get homepage section by name
  getSectionByName: async (sectionName) => {
    console.log('🏠 Fetching homepage section:', sectionName);
    try {
      const response = await apiService.get(`/homepage-sections/${sectionName}`);
      console.log('🏠 Homepage section fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching homepage section:', error);
      throw error;
    }
  },

  // Get items for a specific section
  getSectionItems: async (sectionName, options = {}) => {
    console.log('🏠 Fetching items for section:', sectionName, 'with options:', options);
    try {
      const { filters, sortBy, page, limit } = options;
      
      // Build query parameters
      const queryParams = new URLSearchParams();
      if (filters && filters.length > 0) {
        queryParams.append('filters', JSON.stringify(filters));
      }
      if (sortBy) {
        queryParams.append('sortBy', sortBy);
      }
      if (page) {
        queryParams.append('page', page.toString());
      }
      if (limit) {
        queryParams.append('limit', limit.toString());
      }
      
      const queryString = queryParams.toString();
      const url = `/homepage-sections/${sectionName}/items${queryString ? `?${queryString}` : ''}`;
      
      const response = await apiService.get(url);
      console.log('🏠 Section items fetched successfully:', response);
      return response;
    } catch (error) {
      console.error('❌ Error fetching section items:', error);
      throw error;
    }
  },

  // Get specific section data (MostBought, TurnHeads, Everydaytoevent)
  getMostBoughtSection: async () => {
    return homePageApi.getSectionByName('MostBought');
  },

  getTurnHeadsSection: async () => {
    return homePageApi.getSectionByName('TurnHeads');
  },

  getEverydayToEventSection: async () => {
    return homePageApi.getSectionByName('Everydaytoevent');
  },

  // Get items for specific sections
  getMostBoughtItems: async () => {
    return homePageApi.getSectionItems('MostBought');
  },

  getTurnHeadsItems: async () => {
    return homePageApi.getSectionItems('TurnHeads');
  },

  getEverydayToEventItems: async () => {
    return homePageApi.getSectionItems('Everydaytoevent');
  }
};

// Helper function to transform section data for frontend components
export const transformSectionData = (sectionData) => {
  if (!sectionData) return null;

  return {
    title: sectionData.title,
    subtitle: sectionData.subtitle,
    description: sectionData.description,
    items: sectionData.items || [],
    campaign: sectionData.campaign,
    theme: sectionData.theme,
    config: sectionData.config
  };
};

// Helper function to get all sections with their items
export const getAllSectionsWithItems = async () => {
  console.log('🏠 Fetching all sections with items...');
  try {
    const sections = await homePageApi.getAllSections();
    
    // Fetch items for each section
    const sectionsWithItems = await Promise.all(
      sections.map(async (section) => {
        try {
          const itemsData = await homePageApi.getSectionItems(section.sectionName);
          return {
            ...section,
            items: itemsData.items || [],
            totalItems: itemsData.totalItems || 0
          };
        } catch (error) {
          console.error(`❌ Error fetching items for ${section.sectionName}:`, error);
          return {
            ...section,
            items: [],
            totalItems: 0
          };
        }
      })
    );

    console.log('🏠 All sections with items fetched successfully');
    return sectionsWithItems;
  } catch (error) {
    console.error('❌ Error fetching all sections with items:', error);
    throw error;
  }
};

export default homePageApi;
