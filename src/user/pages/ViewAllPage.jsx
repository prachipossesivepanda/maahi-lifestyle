import React, { useState, useEffect, useRef } from "react";
import ProductCard from "../commonComponents/ProductCard";
import mostlyBoughtData from "./mostlyBoughtData";
import FilterModal from "../commonComponents/FilterModal";
import Layout from "../commonComponents/Layout";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { homePageApi } from "../services/homePageApi";
import filterApi from "../services/filterApi";
import { apiService } from "../services/apiConnector";
import { X } from "lucide-react";

const ViewAllPage = () => {
  const { isInWishlist, toggle } = useWishlist();
  const navigate = useNavigate();
  const { sectionName, categoryId, subcategoryId, brandId, campaignId } = useParams();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  
  const [isLoading, setIsLoading] = useState(true);
  const [isDesktopSortOpen, setIsDesktopSortOpen] = useState(false);
  const [isMobileSortSheetOpen, setIsMobileSortSheetOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Select Sorting Options");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [sortedProducts, setSortedProducts] = useState([]);
  const [sectionData, setSectionData] = useState(null);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState([]);
  const [activeFilters, setActiveFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categoryData, setCategoryData] = useState(null);
  const [subcategoryData, setSubcategoryData] = useState(null);
  const [brandData, setBrandData] = useState(null);
  const [campaignData, setCampaignData] = useState(null);
  const sortRef = useRef(null);
  const desktopFilterButtonRef = useRef(null);
  const mobileFilterButtonRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 1024;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Flow detection system with memoization
  const currentFlow = React.useMemo(() => {
    console.log('🔍 ViewAllPage: Flow detection - searchParams:', searchParams.toString());
    console.log('🔍 ViewAllPage: Flow detection - search query:', searchParams.get('q'));
    
    if (sectionName) return { type: 'section', id: sectionName };
    if (categoryId) return { type: 'category', id: categoryId };
    if (subcategoryId) return { type: 'subcategory', id: subcategoryId };
    if (brandId) return { type: 'brand', id: brandId };
    if (campaignId) return { type: 'campaign', id: campaignId };
    if (searchParams.get('q')) {
      console.log('🔍 ViewAllPage: Search flow detected with query:', searchParams.get('q'));
      return { type: 'search', query: searchParams.get('q') };
    }
    return { type: 'unknown' };
  }, [sectionName, categoryId, subcategoryId, brandId, campaignId, searchParams]);

  console.log('🔄 ViewAllPage: Current flow detected:', currentFlow);
  console.log('🔄 ViewAllPage: URL params:', { sectionName, categoryId, subcategoryId, brandId, campaignId });
  console.log('🔄 ViewAllPage: Search params:', searchParams.toString());

  const handleWishlistToggle = async (product) => {
    try {
      // Check if product has multiple colors and no specific color is selected
      if (product.hasMultipleColors && (product.color === 'default' || !product.color || product.color === 'Unknown')) {
        // Show a prompt to select color first
        const shouldProceed = window.confirm(
          'This product is available in multiple colors. Please select a color first by clicking on the product to view details. Would you like to view the product details now?'
        );
        
        if (shouldProceed) {
          // Navigate to product detail page
          navigate(`/product/${product.id}`);
          return;
        } else {
          return; // User cancelled, don't add to wishlist
        }
      }
      
      await toggle(product);
      console.log('✅ Wishlist updated successfully');
    } catch (error) {
      console.error('❌ Error updating wishlist:', error);
      // Show user-friendly error message
      alert('Failed to update wishlist. Please try again.');
    }
  };

  // Fetch filters function
  const fetchFilters = React.useCallback(async () => {
    try {
      console.log('🔍 ViewAllPage: Fetching filters...');
      const response = await filterApi.getAllFilters();
      console.log('🔍 ViewAllPage: Raw API response:', response);
      
      // Handle different response structures
      let filtersData = null;
      if (Array.isArray(response)) {
        // Response is directly an array
        filtersData = response;
      } else if (response && response.data) {
        // Response has nested data property
        filtersData = response.data;
      } else if (response) {
        // Response is the data itself
        filtersData = response;
      }
      
      if (filtersData && Array.isArray(filtersData)) {
        setFilters(filtersData);
        console.log('✅ ViewAllPage: Filters loaded:', filtersData);
      } else {
        console.log('⚠️ ViewAllPage: No valid filter data found:', { response, filtersData });
      }
    } catch (error) {
      console.error('❌ ViewAllPage: Error fetching filters:', error);
      // Continue without filters if API fails
    }
  }, []);

  // Fetch category data function
  const fetchCategoryData = React.useCallback(async (catId) => {
    try {
      console.log('🔍 ViewAllPage: Fetching category data for:', catId);
      const response = await apiService.get(`/category/${catId}`);
      console.log('📋 ViewAllPage: Category data fetched:', response);
      setCategoryData(response);
    } catch (error) {
      console.error('❌ ViewAllPage: Error fetching category data:', error);
    }
  }, []);

  // Fetch subcategory data function
  const fetchSubcategoryData = React.useCallback(async (subCatId) => {
    try {
      console.log('🔍 ViewAllPage: Fetching subcategory data for:', subCatId);
      const response = await apiService.get(`/subcategory/${subCatId}`);
      console.log('📋 ViewAllPage: Subcategory data fetched:', response);
      setSubcategoryData(response);
    } catch (error) {
      console.error('❌ ViewAllPage: Error fetching subcategory data:', error);
    }
  }, []);

  // Unified data fetching system based on flow type
  const fetchFlowData = React.useCallback(async () => {
    const flow = currentFlow;
    
    switch (flow.type) {
      case 'section':
        try {
          console.log(`🔍 ViewAllPage: Fetching section config for ${flow.id}`);
          const sectionResponse = await homePageApi.getSectionByName(flow.id);
          return { type: 'section', data: sectionResponse };
        } catch (error) {
          console.warn(`⚠️ ViewAllPage: Could not fetch section config for ${flow.id}:`, error);
          return null;
        }
        
      case 'category':
        try {
          console.log(`🔍 ViewAllPage: Fetching category data for ${flow.id}`);
          const categoryResponse = await apiService.get(`/category/${flow.id}`);
          console.log(`📋 ViewAllPage: Category API response:`, categoryResponse);
          
          // Extract category data from nested response structure
          const categoryData = categoryResponse?.category || categoryResponse;
          console.log(`📋 ViewAllPage: Extracted category data:`, categoryData);
          console.log(`📋 ViewAllPage: Category name:`, categoryData?.name);
          console.log(`📋 ViewAllPage: Category description:`, categoryData?.description);
          
          setCategoryData(categoryData);
          return { type: 'category', data: categoryData };
        } catch (error) {
          console.error(`❌ ViewAllPage: Error fetching category data:`, error);
          return null;
        }
        
      case 'subcategory':
        try {
          console.log(`🔍 ViewAllPage: Fetching subcategory data for ${flow.id}`);
          const subcategoryResponse = await apiService.get(`/subcategory/${flow.id}`);
          console.log(`📋 ViewAllPage: Subcategory API response:`, subcategoryResponse);
          
          // Subcategory API returns data directly (not nested)
          const subcategoryData = subcategoryResponse;
          console.log(`📋 ViewAllPage: Subcategory name:`, subcategoryData?.name);
          console.log(`📋 ViewAllPage: Subcategory description:`, subcategoryData?.description);
          
          setSubcategoryData(subcategoryData);
          return { type: 'subcategory', data: subcategoryData };
        } catch (error) {
          console.error(`❌ ViewAllPage: Error fetching subcategory data:`, error);
          return null;
        }
        
      case 'brand':
        try {
          console.log(`🔍 ViewAllPage: Fetching brand data for ${flow.id}`);
          const brandResponse = await apiService.get(`/brand/${flow.id}`);
          setBrandData(brandResponse);
          return { type: 'brand', data: brandResponse };
        } catch (error) {
          console.error(`❌ ViewAllPage: Error fetching brand data:`, error);
          return null;
        }
        
      case 'campaign':
        try {
          console.log(`🔍 ViewAllPage: Fetching campaign data for ${flow.id}`);
          const campaignResponse = await apiService.get(`/campaign/${flow.id}`);
          setCampaignData(campaignResponse);
          return { type: 'campaign', data: campaignResponse };
        } catch (error) {
          console.error(`❌ ViewAllPage: Error fetching campaign data:`, error);
          return null;
        }
        
      case 'search':
        console.log(`🔍 ViewAllPage: Search flow detected with query:`, flow.query);
        return { type: 'search', query: flow.query };
        
      case 'unknown':
        console.log('🔍 ViewAllPage: Unknown flow - showing all products');
        return { type: 'all-products' };
        
      default:
        console.warn('⚠️ ViewAllPage: Unknown flow type:', flow.type);
        return { type: 'all-products' };
    }
  }, [currentFlow]);

  // Fetch data using findItems API with flow-specific parameters
  const fetchItemsData = React.useCallback(async (filters = [], sortBy = null) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Fetch flow-specific data
      const flowData = await fetchFlowData();
      
      // Convert activeFilters to backend format
      const backendFilters = Object.entries(activeFilters).map(([key, values]) => 
        Array.isArray(values) ? values.map(value => ({ key, value })) : []
      ).flat();
      
      // Map frontend sort options to backend sort options
      const sortMapping = {
        "Price: Low to High": "priceLowToHigh",
        "Price: High to Low": "priceHighToLow", 
        "Newest First": "latestAddition",
        "Most Popular": "popularity",
        "Select Sorting Options": "latestAddition"
      };
      
      const backendSortBy = sortBy ? sortMapping[sortBy] || sortBy : sortMapping[selectedSort] || "latestAddition";
      
      // Prepare request body for findItems API
      const requestBody = {
        filters: backendFilters,
        sortBy: backendSortBy,
        page: 1,
        limit: 50 // Get more items for filtering
      };
      
      // Add flow-specific filters to request body
      if (flowData) {
        switch (flowData.type) {
          case 'section':
            const { categories, subcategories } = flowData.data.dataConfig;
            if (categories && categories.length > 0) {
              requestBody.categoryIds = categories;
            }
            if (subcategories && subcategories.length > 0) {
              requestBody.subCategoryIds = subcategories;
            }
            if (flowData.data.dataConfig.items && flowData.data.dataConfig.items.length > 0) {
              requestBody.specificItems = flowData.data.dataConfig.items;
            }
            console.log(`🎯 ViewAllPage: Added section-specific filters:`, {
              categoryIds: requestBody.categoryIds,
              subCategoryIds: requestBody.subCategoryIds,
              specificItems: requestBody.specificItems
            });
            break;
            
          case 'category':
            requestBody.categoryId = flowData.data._id;
            console.log(`🎯 ViewAllPage: Added category filter:`, flowData.data._id);
            break;
            
          case 'subcategory':
            requestBody.subCategoryId = flowData.data._id;
            console.log(`🎯 ViewAllPage: Added subcategory filter:`, flowData.data._id);
            break;
            
          case 'brand':
            requestBody.brandId = flowData.data._id;
            console.log(`🎯 ViewAllPage: Added brand filter:`, flowData.data._id);
            break;
            
          case 'campaign':
            requestBody.campaignId = flowData.data._id;
            console.log(`🎯 ViewAllPage: Added campaign filter:`, flowData.data._id);
            break;
            
          case 'search':
            requestBody.keyword = flowData.query;
            console.log(`🎯 ViewAllPage: Added search query:`, flowData.query);
            break;
        }
      }
      
      console.log(`🔍 ViewAllPage: Calling findItems API with:`, requestBody);
      
      // Call findItems API directly
      const response = await apiService.post('/items/filtering', requestBody);
      
      console.log(`🏠 ViewAllPage: Fetched data from findItems:`, response);
      
      // Handle different response structures
      let items = null;
      if (response && response.data && response.data.items) {
        items = response.data.items;
      } else if (response && response.items) {
        items = response.items;
      }
      
      if (items) {
        console.log(`📦 ViewAllPage: Processing ${items.length} items from API`);
        // Transform API data to match ProductCard format (even if empty)
        const transformedProducts = items.map(item => ({
          id: item._id,
          name: item.name,
          primaryImage: item.primaryImage || item.image,
          secondaryImage: item.secondaryImage,
          price: `₹${item.discountedPrice || item.MRP}`,
          originalPrice: `₹${item.MRP}`,
          discount: item.discountPercentage > 0 ? `${item.discountPercentage}% OFF` : '',
          category: item.categoryId?.name || 'General',
          rating: item.userAverageRating || 4.5,
          // Add filter-related data for display
          brand: item.filters?.find(f => f.key === 'Brand')?.value || 'Unknown',
          material: item.filters?.find(f => f.key === 'Material')?.value || 'Unknown',
          color: item.defaultColor || 'default',
          pattern: item.filters?.find(f => f.key === 'Pattern')?.value || 'Solid',
          // Add flag to indicate if product has multiple colors (for wishlist logic)
          hasMultipleColors: item.isItemDetail || false
        }));
        
        console.log(`🎯 ViewAllPage: Transformed products:`, transformedProducts);
        setSortedProducts(transformedProducts);
        setFilteredProducts(transformedProducts);
        
        // Section data is now set in the main effect, no need to set it here
      } else {
        // No items found - clear the UI
        console.log(`⚠️ ViewAllPage: No items found, clearing UI`);
        setSortedProducts([]);
        setFilteredProducts([]);
      }
    } catch (error) {
      console.error('Error fetching items data:', error);
      setError('Failed to load products');
      // Fallback to static data on error
      setSortedProducts(mostlyBoughtData);
      setFilteredProducts(mostlyBoughtData);
      setSectionData({
        title: "Most Bought Styles",
        subtitle: "Handpicked bestsellers"
      });
    } finally {
      setIsLoading(false);
    }
  }, [activeFilters, selectedSort, currentFlow]); // Use currentFlow instead of fetchFlowData

  // Main effect: Reset and fetch data when flow changes
  useEffect(() => {
    console.log('🔄 ViewAllPage: Flow changed, resetting and fetching data:', currentFlow);
    
    // Reset all data when flow changes
    setSortedProducts([]);
    setFilteredProducts([]);
    setSectionData(null);
    setCategoryData(null);
    setSubcategoryData(null);
    setBrandData(null);
    setCampaignData(null);
    setActiveFilters({});
    setSelectedSort("Select Sorting Options");
    setIsLoading(true);
    
    // Fetch new data
    const fetchData = async () => {
      try {
        // First fetch flow-specific data
        const flowData = await fetchFlowData();
        
        // Set section data based on flow type
        if (flowData) {
          switch (flowData.type) {
            case 'section':
              setSectionData({
                title: flowData.data.title,
                subtitle: flowData.data.subtitle,
                description: flowData.data.description,
                campaign: flowData.data.campaign
              });
              break;
              
            case 'category':
              console.log(`🎯 ViewAllPage: Setting category section data:`, {
                name: flowData.data.name,
                description: flowData.data.description,
                fullData: flowData.data
              });
              setSectionData({
                title: flowData.data.name || "All Products",
                subtitle: flowData.data.description || "Browse our collection"
              });
              break;
              
            case 'subcategory':
              setSectionData({
                title: flowData.data.name || "All Products",
                subtitle: flowData.data.description || "Browse our collection"
              });
              break;
              
            case 'brand':
              setSectionData({
                title: flowData.data.name || "All Products",
                subtitle: `Products from ${flowData.data.name}`
              });
              break;
              
            case 'campaign':
              setSectionData({
                title: flowData.data.name || "Campaign",
                subtitle: flowData.data.description || "Special offers"
              });
              break;
              
            case 'search':
              setSectionData({
                title: `Search Results for "${flowData.query}"`,
                subtitle: "Find what you're looking for"
              });
              break;
              
            case 'all-products':
              setSectionData({
                title: "All Products",
                subtitle: "Discover our complete collection"
              });
              break;
              
            default:
              setSectionData({
                title: "All Products",
                subtitle: "Discover our collection"
              });
          }
        } else {
          setSectionData({
            title: "All Products",
            subtitle: "Discover our collection"
          });
        }
        
        // Then fetch items and filters
        await fetchItemsData();
        await fetchFilters();
      } catch (error) {
        console.error('❌ ViewAllPage: Error in main data fetch:', error);
      }
    };
    
    fetchData();
  }, [currentFlow.type, currentFlow.id, currentFlow.query]);

  // Section data is now handled in the main effect, no separate effect needed

  // Close sort dropdown on outside click
  useEffect(() => {
    if (!isDesktopSortOpen) return;

    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsDesktopSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDesktopSortOpen]);

  // Close filter modal on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isFilterModalOpen && 
          !event.target.closest('[data-filter-modal]') && 
          !filterButtonRef.current?.contains(event.target)) {
        setIsFilterModalOpen(false);
      }
    };
    if (isFilterModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isFilterModalOpen]);

  const sortOptions = [
    "Select Sorting Options",
    "Price: Low to High",
    "Price: High to Low",
    "Newest First",
    "Most Popular",
  ];

  const onSelectSort = (option) => {
    setSelectedSort(option);
    setIsDesktopSortOpen(false);
    setIsMobileSortSheetOpen(false);
    
    // Apply sorting using the applyFilters function
    applyFilters();
  };

  const handleFilterClick = () => {
    setIsFilterModalOpen(true);
    setIsDesktopSortOpen(false);
    setIsMobileSortSheetOpen(false);
  };

  const handleFilterClose = () => {
    setIsFilterModalOpen(false);
  };

  // Apply filters using backend API
  const applyFilters = React.useCallback(async () => {
    // Instead of frontend filtering, fetch new data from backend with filters
    try {
      console.log('🔍 ViewAllPage: applyFilters called with activeFilters:', activeFilters);
      setIsLoading(true);
      setError(null);
      
      // Fetch flow-specific data
      const flowData = await fetchFlowData();
      
      // Convert activeFilters to backend format
      console.log('🔍 ViewAllPage: Converting activeFilters to backend format:', activeFilters);
      const backendFilters = Object.entries(activeFilters).map(([key, values]) => 
        Array.isArray(values) ? values.map(value => ({ key, value })) : []
      ).flat();
      console.log('🔍 ViewAllPage: Backend filters:', backendFilters);
      
      // Map frontend sort options to backend sort options
      const sortMapping = {
        "Price: Low to High": "priceLowToHigh",
        "Price: High to Low": "priceHighToLow", 
        "Newest First": "latestAddition",
        "Most Popular": "popularity",
        "Select Sorting Options": "latestAddition"
      };
      
      const backendSortBy = sortMapping[selectedSort] || "latestAddition";
      
      // Prepare request body for findItems API
      const requestBody = {
        filters: backendFilters,
        sortBy: backendSortBy,
        page: 1,
        limit: 50
      };
      
      // Add flow-specific filters to request body
      if (flowData) {
        switch (flowData.type) {
          case 'section':
            const { categories, subcategories } = flowData.data.dataConfig;
            if (categories && categories.length > 0) {
              requestBody.categoryIds = categories;
            }
            if (subcategories && subcategories.length > 0) {
              requestBody.subCategoryIds = subcategories;
            }
            if (flowData.data.dataConfig.items && flowData.data.dataConfig.items.length > 0) {
              requestBody.specificItems = flowData.data.dataConfig.items;
            }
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
            console.log(`🔍 ViewAllPage: Search flow - Added keyword:`, flowData.query);
            console.log(`🔍 ViewAllPage: Search flow - Request body:`, requestBody);
            break;
            
          case 'all-products':
            // No specific filters for all products - show everything
            break;
        }
      }
      
      console.log(`🔍 ViewAllPage: Applying filters with:`, requestBody);
      
      // Call findItems API directly
      const response = await apiService.post('/items/filtering', requestBody);
      
      // Handle different response structures
      let items = null;
      if (response && response.data && response.data.items) {
        items = response.data.items;
      } else if (response && response.items) {
        items = response.items;
      }
      
      if (items) {
        // Transform API data to match ProductCard format (even if empty)
        const transformedProducts = items.map(item => ({
          id: item._id,
          name: item.name,
          primaryImage: item.primaryImage || item.image,
          secondaryImage: item.secondaryImage,
          price: `₹${item.discountedPrice || item.MRP}`,
          originalPrice: `₹${item.MRP}`,
          discount: item.discountPercentage > 0 ? `${item.discountPercentage}% OFF` : '',
          category: item.categoryId?.name || 'General',
          rating: item.userAverageRating || 4.5,
          brand: item.filters?.find(f => f.key === 'Brand')?.value || 'Unknown',
          material: item.filters?.find(f => f.key === 'Material')?.value || 'Unknown',
          color: item.defaultColor || 'Unknown',
          pattern: item.filters?.find(f => f.key === 'Pattern')?.value || 'Solid'
        }));
        
        console.log(`🔍 ViewAllPage: Setting ${transformedProducts.length} filtered products`);
        setSortedProducts(transformedProducts);
        setFilteredProducts(transformedProducts);
      } else {
        // No items found - clear the UI
        console.log(`🔍 ViewAllPage: No items found, clearing UI`);
        setSortedProducts([]);
        setFilteredProducts([]);
      }
    } catch (error) {
      console.error('Error applying filters:', error);
      setError('Failed to apply filters');
    } finally {
      setIsLoading(false);
    }
  }, [activeFilters, selectedSort, currentFlow]); // Use currentFlow instead of fetchFlowData

  // Apply filters when activeFilters change (including when cleared)
  useEffect(() => {
    console.log('🔄 ViewAllPage: Active filters changed, applying filters:', activeFilters);
    applyFilters();
  }, [activeFilters]); // Removed applyFilters from dependencies to prevent infinite loop

  // Handle filter changes - now receives all filters at once
  const handleFilterChange = React.useCallback((filters) => {
    console.log('🔍 ViewAllPage: Filter change received:', filters);
    setActiveFilters(filters);
  }, []);

  // Clear all filters
  const clearAllFilters = React.useCallback(() => {
    console.log('🔍 ViewAllPage: Clearing all filters');
    setActiveFilters({});
    console.log('🔍 ViewAllPage: Filters cleared, activeFilters is now:', {});
  }, []);

  // Remove specific filter
  const removeFilter = React.useCallback((filterKey) => {
    setActiveFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[filterKey];
      return newFilters;
    });
  }, []);

  const renderProductCard = (product, className = "") => (
    <ProductCard
      key={product.id}
      id={product.id}
      image={product.primaryImage || product.image}
      primaryImage={product.primaryImage}
      secondaryImage={product.secondaryImage}
      name={product.name}
      category={product.category}
      price={product.price}
      mrp={product.originalPrice}
      discount={product.discount}
      rating={product.rating}
      color={product.color || 'default'}
      className={className}
      isWishlisted={isInWishlist({ id: product.id, color: product.color || 'default' })}
      onWishlistToggle={() => handleWishlistToggle({ 
        id: product.id, 
        color: product.color || 'default',
        image: product.primaryImage || product.image, 
        name: product.name, 
        category: product.category, 
        price: product.price, 
        originalPrice: product.originalPrice, 
        discount: product.discount, 
        rating: product.rating 
      })}
    />
  );

  return (
    <Layout>
      <div className="bg-white min-h-screen">
        {/* Mobile Layout */}
        <div className="lg:hidden flex flex-col min-h-screen pt-24 pb-24">
          <div className="flex-1 overflow-y-auto pb-24">
            <div className="px-4">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gray-400">
                {sectionData?.title ? "Our Collection" : "All Products"}
              </p>
              <h1 className="mt-2 text-2xl font-semibold text-gray-900">
                {sectionData?.title || "All Products"}
              </h1>
              {sectionData?.subtitle && (
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {sectionData.subtitle}
                </p>
              )}
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600">
                Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products
              </div>
            </div>

            {error && (
              <div className="px-4 mt-4">
                <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-600">
                  {error}
                </div>
              </div>
            )}

            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-center">
                  <div className="animate-spin h-10 w-10 border-b-2 border-gray-900 mx-auto mb-3"></div>
                  <p className="text-sm text-gray-600">Loading products...</p>
                </div>
              </div>
            ) : (
              <div className="px-4 mt-6 pb-8 space-y-5">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) =>
                    renderProductCard(product, " border border-gray-200 shadow-[0_6px_20px_rgba(0,0,0,0.04)]")
                  )
                ) : (
                  <div className="py-12 text-center text-sm text-gray-500 border border-dashed border-gray-200 rounded-xl">
                    No products found. Try adjusting your filters.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block pt-24 min-h-screen px-8">
        {/* Breadcrumbs Section */}
        <div className="bg-white py-4">
          <div className="container mx-auto px-6">
            <nav className="text-sm mt-4 text-gray-600">
              <span className="text-black hover:text-gray-700 cursor-pointer">Home</span>
              <span className="mx-2">/</span>
              <span className="text-black hover:text-gray-700 cursor-pointer">Maahi Lifestyle</span>
              <span className="mx-2">/</span>
              <span className="text-gray-900 font-normal">
                {sectionData?.title || "All Products"}
              </span>
            </nav>
          </div>
        </div>



        {/* Page Title */}
        <div className="bg-white py-6">
          <div className="container mx-auto px-6">
            <h1 className="text-4xl lg:text-5xl font-serif text-gray-900">
              {sectionData?.title || "All Products"}
            </h1>
            {sectionData?.subtitle && (
              <p className="text-lg text-gray-700 mt-2 pb-3 border-b border-gray-200">
                {sectionData.subtitle}
              </p>
            )}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Filter and Sorting Section */}
        <div className="bg-white py-4">
          <div className="container mx-auto px-6">
            {/* Top row with FILTER button and Sort dropdown */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <button 
                ref={desktopFilterButtonRef}
                onClick={handleFilterClick}
                className="px-4 py-2 bg-[#D2691E] text-white text-sm font-medium hover:bg-orange-600 transition-colors flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                FILTER

              </button>
            
              <div className="flex items-center gap-2">
                <div className="relative" ref={sortRef}>
                  <button
                    type="button"
                    className="flex items-center gap-1 px-2 py-2 border border-[#D2691E] text-sm bg-white hover:bg-gray-50"
                    onClick={() => setIsDesktopSortOpen((v) => !v)}
                  >
                    <img src="/assets/user/sort.svg" alt="sort" className="w-6 h-6" />
                    <span className="whitespace-nowrap">{selectedSort}</span>
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isDesktopSortOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-10">
                      <ul className="py-1 text-sm text-gray-700">
                        {sortOptions.map((opt) => (
                          <li key={opt}>
                            <button
                              className={`w-full text-left px-4 py-2 hover:bg-gray-100 ${
                                selectedSort === opt ? "bg-gray-50 font-medium" : ""
                              }`}
                              onClick={() => onSelectSort(opt)}
                            >
                              {opt}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Second row with "Showing X products" and active filters */}
            <div className="flex flex-wrap items-center gap-4 mb-3">
              <span className="text-sm text-gray-600">
                Showing <span className="font-bold text-black">{filteredProducts.length} products</span> 
              </span>
              
              {/* Active Filters */}
              {Object.keys(activeFilters).length > 0 && (
                <>
                  {Object.entries(activeFilters).slice(0, 2).map(([filterKey, filterValues]) => (
                    filterValues && filterValues.length > 0 && (
                      <div key={filterKey} className="flex items-center bg-gray-500 text-white px-3 py-2 text-sm">
                        <button 
                          onClick={() => removeFilter(filterKey)}
                          className="text-white hover:text-gray-300 mr-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                        <span>{filterKey.toUpperCase()}: {filterValues.join(', ')}</span>
                      </div>
                    )
                  ))}
                </>
              )}
            </div>

            {/* Third row with remaining filters */}
            {Object.keys(activeFilters).length > 2 && (
              <div className="flex flex-wrap items-center gap-4">
                {Object.entries(activeFilters).slice(2).map(([filterKey, filterValues]) => (
                  filterValues && filterValues.length > 0 && (
                    <div key={filterKey} className="flex items-center bg-gray-500 text-white px-3 py-2 text-sm">
                      <button 
                        onClick={() => removeFilter(filterKey)}
                        className="text-white hover:text-gray-300 mr-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      <span>{filterKey.toUpperCase()}: {filterValues.join(', ')}</span>
                    </div>
                  )
                ))}
                
                {Object.keys(activeFilters).length > 0 && (
                  <button 
                    onClick={clearAllFilters}
                    className="text-sm text-gray-600 hover:text-gray-800 font-medium border border-gray-300 px-3 py-2"
                  >
                    CLEAR ALL
                  </button>
                )}
              </div>
            )}

            {/* Product Grid Section */}
            {isLoading ? (
              <div className="flex justify-center items-center py-20">
                <div className="text-center">
                  <div className="animate-spin h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading products...</p>
                </div>
              </div>
            ) : (
              /* Product grid - responsive grid (3 cards per row for desktop, 2 for tablet, 1 for mobile) */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mt-6">
                {filteredProducts.map((product) => renderProductCard(product))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>

      {/* Mobile Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white shadow-[0_-6px_16px_rgba(0,0,0,0.08)]">
        <div className="flex items-center">
          <button
            ref={mobileFilterButtonRef}
            onClick={handleFilterClick}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-900"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filter
          </button>
          <div className="w-px h-8 bg-gray-200" />
          <button
            onClick={() => {
              setIsMobileSortSheetOpen(true);
              setIsDesktopSortOpen(false);
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-900"
          >
            <img src="/assets/user/sort.svg" alt="sort" className="w-5 h-5" />
            Sort
          </button>
        </div>
      </div>

      {/* Mobile Sort Sheet */}
      {isMobileSortSheetOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsMobileSortSheetOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-6 pb-8 space-y-4 shadow-[0_-12px_32px_rgba(0,0,0,0.15)]">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900">Sort By</h3>
              <button
                onClick={() => setIsMobileSortSheetOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100"
                aria-label="Close sort options"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <div className="space-y-2">
              {sortOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => onSelectSort(opt)}
                  className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                    selectedSort === opt
                      ? "border-gray-900 text-gray-900 font-medium bg-gray-50"
                      : "border-gray-200 text-gray-700 hover:border-gray-400"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      {console.log('🔍 ViewAllPage: Passing to FilterModal:', { 
        open: isFilterModalOpen, 
        filtersCount: filters.length, 
        filters: filters,
        activeFiltersCount: Object.keys(activeFilters).length 
      })}
      <FilterModal 
        open={isFilterModalOpen} 
        onClose={handleFilterClose}
        buttonRef={isMobileView ? mobileFilterButtonRef : desktopFilterButtonRef}
        filters={filters}
        activeFilters={activeFilters}
        onFilterChange={handleFilterChange}
        onClearAll={clearAllFilters}
      />
    </Layout>
  );
};

export default ViewAllPage;
