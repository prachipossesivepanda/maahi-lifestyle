import { homePageApi, getAllSectionsWithItems } from './homePageApi';

// Test function to verify homepage API integration
export const testHomePageApi = async () => {
  console.log('🧪 Testing Homepage API Integration...');
  
  try {
    // Test 1: Get all sections
    console.log('\n📋 Test 1: Getting all homepage sections...');
    const allSections = await homePageApi.getAllSections();
    console.log('✅ All sections fetched:', allSections);
    
    // Test 2: Get specific section
    console.log('\n📋 Test 2: Getting MostBought section...');
    const mostBoughtSection = await homePageApi.getMostBoughtSection();
    console.log('✅ MostBought section fetched:', mostBoughtSection);
    
    // Test 3: Get section items
    console.log('\n📋 Test 3: Getting MostBought items...');
    const mostBoughtItems = await homePageApi.getMostBoughtItems();
    console.log('✅ MostBought items fetched:', mostBoughtItems);
    
    // Test 4: Get all sections with items
    console.log('\n📋 Test 4: Getting all sections with items...');
    const sectionsWithItems = await getAllSectionsWithItems();
    console.log('✅ All sections with items fetched:', sectionsWithItems);
    
    // Display summary
    console.log('\n📊 API Integration Summary:');
    console.log(`- Total sections: ${allSections.length}`);
    console.log(`- MostBought items: ${mostBoughtItems.items?.length || 0}`);
    console.log(`- TurnHeads items: ${sectionsWithItems.find(s => s.sectionName === 'TurnHeads')?.items?.length || 0}`);
    console.log(`- Everydaytoevent items: ${sectionsWithItems.find(s => s.sectionName === 'Everydaytoevent')?.items?.length || 0}`);
    
    return {
      success: true,
      data: {
        allSections,
        mostBoughtSection,
        mostBoughtItems,
        sectionsWithItems
      }
    };
    
  } catch (error) {
    console.error('❌ Homepage API test failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Make it globally available for testing
window.testHomePageApi = testHomePageApi;
console.log('🧪 Homepage API test function available as window.testHomePageApi()');

