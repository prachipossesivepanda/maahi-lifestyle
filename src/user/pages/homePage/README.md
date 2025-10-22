# Homepage API Integration

## Overview
The homepage components have been updated to use dynamic data from the backend API instead of static data. This allows for real-time content management without code changes.

## Components Updated

### 1. HomePage.jsx
- **Main orchestrator** that fetches all homepage sections
- **Loading states** with spinner and error handling
- **Dynamic rendering** of sections based on API data
- **Fallback handling** for missing sections

### 2. MostBought.jsx
- **Dynamic data**: Uses `sectionData.items` from API
- **Fallback**: Falls back to static `mostBoughtProducts` if no API data
- **Dynamic titles**: Uses `sectionData.title`, `sectionData.subtitle`, `sectionData.description`
- **Campaign support**: Shows campaign badges when active

### 3. TurnHeads.jsx
- **Dynamic data**: Uses `sectionData.items` from API
- **Fallback**: Falls back to static `customerChoiceProducts` if no API data
- **Dynamic titles**: Uses `sectionData.title`, `sectionData.subtitle`, `sectionData.description`
- **Campaign support**: Shows campaign badges when active

### 4. Everydaytoevent.jsx
- **Dynamic data**: Uses `sectionData.items` from API
- **Fallback**: Falls back to static `everydayProducts` if no API data
- **Dynamic titles**: Uses `sectionData.title`, `sectionData.subtitle`, `sectionData.description`
- **Campaign support**: Shows campaign badges when active

## API Integration

### Services Used
- `homePageApi.js` - Main API service for homepage sections
- `apiConnector.js` - Base API client with interceptors
- `testHomePageApi.js` - Testing utilities

### API Endpoints
- `GET /api/homepage-sections` - Get all sections
- `GET /api/homepage-sections/MostBought` - Get MostBought section
- `GET /api/homepage-sections/MostBought/items` - Get MostBought items
- `GET /api/homepage-sections/TurnHeads/items` - Get TurnHeads items
- `GET /api/homepage-sections/Everydaytoevent/items` - Get Everydaytoevent items

## Data Flow

```
HomePage.jsx
    ↓
getAllSectionsWithItems()
    ↓
homePageApi.getAllSections() + homePageApi.getSectionItems()
    ↓
apiConnector.js (Axios)
    ↓
Backend API (/api/homepage-sections)
    ↓
HomePageSection Model
    ↓
Items from database
```

## Component Props

### sectionData Structure
```javascript
{
  _id: "section_id",
  sectionName: "MostBought" | "TurnHeads" | "Everydaytoevent",
  title: "Section Title",
  subtitle: "Section Subtitle",
  description: "Section Description",
  isActive: true,
  displayOrder: 1,
  items: [
    {
      _id: "item_id",
      name: "Item Name",
      image: "image_url",
      MRP: 1000,
      discountedPrice: 800,
      discountPercentage: 20,
      userAverageRating: 4.5,
      categoryId: { name: "Category Name" }
    }
  ],
  campaign: {
    name: "Campaign Name",
    isActive: true
  }
}
```

## Features

### ✅ Dynamic Content
- Titles, subtitles, and descriptions from API
- Real-time item updates
- Campaign badges and information

### ✅ Fallback Support
- Static data fallback if API fails
- Graceful error handling
- Loading states

### ✅ Campaign Support
- Campaign badges when active
- Campaign-specific styling
- Dynamic campaign information

### ✅ Responsive Design
- All existing responsive features maintained
- Dynamic content adapts to screen sizes
- Mobile-friendly layouts

## Testing

### Console Testing
```javascript
// Test homepage API integration
window.testHomePageApi();

// Test specific sections
window.testApi(); // Tests categories API
```

### Manual Testing
1. **Load Homepage**: Check if sections load with API data
2. **Check Console**: Look for API logs and data
3. **Verify Fallback**: Disable API to test static fallback
4. **Test Campaigns**: Update backend to show campaign badges

## Error Handling

### API Errors
- **Network errors**: Shows retry button
- **Server errors**: Shows error message
- **No data**: Falls back to static data

### Component Errors
- **Missing props**: Uses default values
- **Invalid data**: Graceful degradation
- **Loading states**: Shows spinner

## Performance

### Optimizations
- **Parallel API calls**: All sections fetched simultaneously
- **Caching**: API responses cached in component state
- **Lazy loading**: Components only render when data is ready

### Monitoring
- **Console logs**: Detailed API call logging
- **Error tracking**: Comprehensive error logging
- **Performance metrics**: API response times logged

## Future Enhancements

### Planned Features
- [ ] **Real-time updates**: WebSocket integration
- [ ] **A/B testing**: Multiple section configurations
- [ ] **Analytics**: Section performance tracking
- [ ] **Caching**: Redis-based response caching
- [ ] **CDN**: Image optimization and delivery

### Admin Features
- [ ] **Section management**: Admin panel for section editing
- [ ] **Campaign management**: Easy campaign creation
- [ ] **Preview mode**: Preview changes before publishing
- [ ] **Scheduling**: Scheduled section updates

## Troubleshooting

### Common Issues

#### 1. Sections Not Loading
```javascript
// Check API connection
window.testHomePageApi();

// Check console for errors
console.log('API Base URL:', window.API_BASE_URL);
```

#### 2. Static Data Showing
- Check if API is returning data
- Verify section names match exactly
- Check network tab for API calls

#### 3. Campaign Badges Not Showing
- Verify `campaign.isActive` is true
- Check `campaign.name` is not empty
- Ensure campaign data is in API response

### Debug Commands
```javascript
// Test all APIs
window.testApi();
window.testHomePageApi();

// Check global variables
console.log('API_BASE_URL:', window.API_BASE_URL);
console.log('API_CATEGORIES_URL:', window.API_CATEGORIES_URL);
```

## Migration Notes

### From Static to Dynamic
1. **Data structure**: API data mapped to existing component props
2. **Styling**: All existing CSS classes maintained
3. **Functionality**: All existing features preserved
4. **Performance**: Minimal impact on load times

### Backward Compatibility
- **Static fallback**: Components work without API
- **Default values**: All props have sensible defaults
- **Error handling**: Graceful degradation on API failure

## Support

For issues or questions:
1. Check console logs for detailed error information
2. Use test functions to verify API connectivity
3. Check network tab for API call status
4. Verify backend API endpoints are working

