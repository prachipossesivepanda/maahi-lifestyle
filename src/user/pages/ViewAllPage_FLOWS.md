# ViewAllPage Dynamic Flow System

## 🔄 **Current Flows**

### **Flow 1: Homepage Section "View All"**
- **Route**: `/view-all/MostBought`, `/view-all/TurnHeads`, `/view-all/Everydaytoevent`
- **Flow Type**: `section`
- **Data Source**: Homepage section configuration (specific items, categories, subcategories)
- **Title**: Section title (e.g., "Most Bought Styles")
- **Breadcrumbs**: `Home / Maahi Lifestyle / Most Bought Styles`
- **API Call**: `GET /homepage-sections/{sectionName}` + `POST /items/filtering`

### **Flow 2: Direct Category Click**
- **Route**: `/view-all/category/{categoryId}`
- **Flow Type**: `category`
- **Data Source**: All items from that category
- **Title**: Category name (e.g., "Electronics")
- **Breadcrumbs**: `Home / Maahi Lifestyle / Electronics`
- **API Call**: `GET /category/{categoryId}` + `POST /items/filtering`

### **Flow 3: Subcategory Click**
- **Route**: `/view-all/subcategory/{subcategoryId}`
- **Flow Type**: `subcategory`
- **Data Source**: All items from that subcategory
- **Title**: Subcategory name (e.g., "Smartphones")
- **Breadcrumbs**: `Home / Maahi Lifestyle / Smartphones`
- **API Call**: `GET /subcategory/{subcategoryId}` + `POST /items/filtering`

## 🚀 **Future Flows (Ready to Implement)**

### **Flow 4: Search Results**
- **Route**: `/view-all/search?q=smartphone`
- **Flow Type**: `search`
- **Data Source**: Search results
- **Title**: "Search Results for 'smartphone'"
- **Breadcrumbs**: `Home / Maahi Lifestyle / Search Results`
- **API Call**: `POST /items/filtering` with `keyword` parameter

### **Flow 5: Brand/Filter Results**
- **Route**: `/view-all/brand/{brandId}`
- **Flow Type**: `brand`
- **Data Source**: Items from specific brand
- **Title**: Brand name (e.g., "Apple")
- **Breadcrumbs**: `Home / Maahi Lifestyle / Apple`
- **API Call**: `GET /brand/{brandId}` + `POST /items/filtering`

### **Flow 6: Campaign/Sale**
- **Route**: `/view-all/campaign/{campaignId}`
- **Flow Type**: `campaign`
- **Data Source**: Campaign-specific items
- **Title**: Campaign name (e.g., "Summer Sale")
- **Breadcrumbs**: `Home / Maahi Lifestyle / Summer Sale`
- **API Call**: `GET /campaign/{campaignId}` + `POST /items/filtering`

## 🎯 **Dynamic System Architecture**

### **Flow Detection**
```javascript
const getCurrentFlow = () => {
  if (sectionName) return { type: 'section', id: sectionName };
  if (categoryId) return { type: 'category', id: categoryId };
  if (subcategoryId) return { type: 'subcategory', id: subcategoryId };
  if (brandId) return { type: 'brand', id: brandId };
  if (campaignId) return { type: 'campaign', id: campaignId };
  if (searchParams.get('q')) return { type: 'search', query: searchParams.get('q') };
  return { type: 'unknown' };
};
```

### **Unified Data Fetching**
```javascript
const fetchFlowData = async () => {
  const flow = getCurrentFlow();
  
  switch (flow.type) {
    case 'section': return await homePageApi.getSectionByName(flow.id);
    case 'category': return await apiService.get(`/category/${flow.id}`);
    case 'subcategory': return await apiService.get(`/subcategory/${flow.id}`);
    case 'brand': return await apiService.get(`/brand/${flow.id}`);
    case 'campaign': return await apiService.get(`/campaign/${flow.id}`);
    case 'search': return { query: flow.query };
  }
};
```

### **Dynamic Request Building**
```javascript
const requestBody = { filters, sortBy, page: 1, limit: 50 };

switch (flowData.type) {
  case 'section':
    requestBody.categoryIds = flowData.data.dataConfig.categories;
    requestBody.subCategoryIds = flowData.data.dataConfig.subcategories;
    requestBody.specificItems = flowData.data.dataConfig.items;
    break;
  case 'category':
    requestBody.categoryId = flowData.data._id;
    break;
  case 'subcategory':
    requestBody.subCategoryId = flowData.data._id;
    break;
  case 'brand':
    requestBody.brandId = flowData.data._id;
    break;
  case 'campaign':
    requestBody.campaignId = flowData.data._id;
    break;
  case 'search':
    requestBody.keyword = flowData.query;
    break;
}
```

### **Dynamic Section Data**
```javascript
const setFlowSectionData = (flowData) => {
  switch (flowData.type) {
    case 'section':
      return { title: flowData.data.title, subtitle: flowData.data.subtitle };
    case 'category':
      return { title: flowData.data.name, subtitle: flowData.data.description };
    case 'subcategory':
      return { title: flowData.data.name, subtitle: flowData.data.description };
    case 'brand':
      return { title: flowData.data.name, subtitle: `Products from ${flowData.data.name}` };
    case 'campaign':
      return { title: flowData.data.name, subtitle: flowData.data.description };
    case 'search':
      return { title: `Search Results for "${flowData.query}"`, subtitle: "Find what you're looking for" };
  }
};
```

## 📋 **Route Configuration**

### **App.jsx Routes**
```javascript
<Routes>
  {/* Dynamic ViewAllPage routes - supports all flow types */}
  <Route path="/view-all/:sectionName" element={<ViewAllPage />} />
  <Route path="/view-all/category/:categoryId" element={<ViewAllPage />} />
  <Route path="/view-all/subcategory/:subcategoryId" element={<ViewAllPage />} />
  <Route path="/view-all/brand/:brandId" element={<ViewAllPage />} />
  <Route path="/view-all/campaign/:campaignId" element={<ViewAllPage />} />
  <Route path="/view-all/search" element={<ViewAllPage />} />
  
  {/* Legacy routes for backward compatibility */}
  <Route path="/mostly-bought" element={<ViewAllPage />} />
  <Route path="/category/:categoryId" element={<ViewAllPage />} />
  <Route path="/subcategory/:subcategoryId" element={<ViewAllPage />} />
</Routes>
```

## 🔧 **Adding New Flows**

To add a new flow type:

1. **Add route** in `App.jsx`:
   ```javascript
   <Route path="/view-all/newtype/:newTypeId" element={<ViewAllPage />} />
   ```

2. **Update flow detection** in `ViewAllPage.jsx`:
   ```javascript
   if (newTypeId) return { type: 'newtype', id: newTypeId };
   ```

3. **Add data fetching** in `fetchFlowData`:
   ```javascript
   case 'newtype':
     return await apiService.get(`/newtype/${flow.id}`);
   ```

4. **Add request building** in `fetchItemsData`:
   ```javascript
   case 'newtype':
     requestBody.newTypeId = flowData.data._id;
     break;
   ```

5. **Add section data** in `setFlowSectionData`:
   ```javascript
   case 'newtype':
     return { title: flowData.data.name, subtitle: flowData.data.description };
   ```

## ✅ **Benefits**

- **Scalable**: Easy to add new flow types
- **Maintainable**: Single component handles all flows
- **Consistent**: Same UI/UX across all flows
- **Flexible**: Supports complex filtering and sorting
- **Future-proof**: Ready for new navigation patterns
