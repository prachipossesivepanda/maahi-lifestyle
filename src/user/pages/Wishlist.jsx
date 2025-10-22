import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { useWishlist } from "../context/WishlistContext.jsx";
import ProductCard from "../commonComponents/ProductCard";
import FilterModal from "../commonComponents/FilterModal";
import ConfirmDialog from "../commonComponents/ConfirmDialog";
import Layout from "../commonComponents/Layout";

const Wishlist = () => {
  const { items, toggle, loading, error, refresh } = useWishlist();
  const [pendingRemove, setPendingRemove] = useState(null);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Select Sorting Options");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});
  const [filteredItems, setFilteredItems] = useState([]);
  const sortRef = useRef(null);
  const filterButtonRef = useRef(null);

  const sortOptions = [
    "Select Sorting Options",
    "Price: Low to High",
    "Price: High to Low", 
    "Newest First",
    "Oldest First",
    "Name: A to Z",
    "Name: Z to A"
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const onSelectSort = (option) => {
    setSelectedSort(option);
    setIsSortOpen(false);
  };

  const handleFilterClick = () => {
    setIsFilterOpen(true);
  };

  const handleFilterClose = () => {
    setIsFilterOpen(false);
  };

  // Filter items based on active filters
  const applyFilters = (items, filters) => {
    console.log('🔍 Wishlist: Applying filters:', filters, 'to', items.length, 'items');
    console.log('🔍 Wishlist: Filters type:', typeof filters, 'Keys:', Object.keys(filters || {}));
    
    if (!filters || Object.keys(filters).length === 0) {
      console.log('🔍 Wishlist: No filters, returning all items');
      return items;
    }

    const filtered = items.filter(item => {
      // Color filter
      if (filters.Color && filters.Color.length > 0) {
        const itemColor = item.color || 'default';
        if (!filters.Color.some(filterColor => 
          itemColor.toLowerCase().includes(filterColor.toLowerCase())
        )) {
          return false;
        }
      }

      // Price Range filter
      if (filters.PriceRange && filters.PriceRange.length > 0) {
        const price = typeof item.price === 'number' ? item.price : 
          parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
        
        const priceMatch = filters.PriceRange.some(range => {
          switch (range) {
            case "Under ₹500":
              return price < 500;
            case "₹500 - ₹1000":
              return price >= 500 && price <= 1000;
            case "₹1000 - ₹1500":
              return price >= 1000 && price <= 1500;
            case "₹1500 - ₹2000":
              return price >= 1500 && price <= 2000;
            case "Above ₹2000":
              return price > 2000;
            default:
              return true;
          }
        });
        
        if (!priceMatch) {
          return false;
        }
      }

      // Pattern filter (based on item name/category)
      if (filters.Pattern && filters.Pattern.length > 0) {
        const itemName = (item.name || '').toLowerCase();
        const itemCategory = (item.category || '').toLowerCase();
        const searchText = itemName + ' ' + itemCategory;
        
        if (!filters.Pattern.some(pattern => 
          searchText.includes(pattern.toLowerCase())
        )) {
          return false;
        }
      }

      // Fabric filter (based on item name/description)
      if (filters.Fabric && filters.Fabric.length > 0) {
        const itemName = (item.name || '').toLowerCase();
        const itemDescription = (item.description || '').toLowerCase();
        const searchText = itemName + ' ' + itemDescription;
        
        if (!filters.Fabric.some(fabric => 
          searchText.includes(fabric.toLowerCase())
        )) {
          return false;
        }
      }

      // Occasion filter (based on item name/category)
      if (filters.Occasion && filters.Occasion.length > 0) {
        const itemName = (item.name || '').toLowerCase();
        const itemCategory = (item.category || '').toLowerCase();
        const searchText = itemName + ' ' + itemCategory;
        
        if (!filters.Occasion.some(occasion => 
          searchText.includes(occasion.toLowerCase())
        )) {
          return false;
        }
      }

      // Border filter (based on item name/description)
      if (filters.Border && filters.Border.length > 0) {
        const itemName = (item.name || '').toLowerCase();
        const itemDescription = (item.description || '').toLowerCase();
        const searchText = itemName + ' ' + itemDescription;
        
        if (!filters.Border.some(border => 
          searchText.includes(border.toLowerCase())
        )) {
          return false;
        }
      }

      return true;
    });
    
    console.log('🔍 Wishlist: Filtered result:', filtered.length, 'items');
    return filtered;
  };

  // Handle filter changes - now receives all filters at once
  const handleFilterChange = useCallback((filters) => {
    console.log('🔍 Wishlist: Filter change received:', filters);
    setActiveFilters(filters);
  }, []);

  // Clear all filters
  const handleClearAllFilters = useCallback(() => {
    console.log('🔍 Wishlist: Clearing all filters');
    setActiveFilters({});
    console.log('🔍 Wishlist: Filters cleared, activeFilters is now:', {});
  }, []);

  // Count active filters
  const getActiveFiltersCount = () => {
    return Object.values(activeFilters).reduce((count, filterArray) => {
      return count + (filterArray ? filterArray.length : 0);
    }, 0);
  };

  // Apply filters and sorting
  const getFilteredAndSortedProducts = () => {
    // First apply filters
    const filtered = applyFilters(items, activeFilters);
    
    // Then apply sorting
    let sortedProducts = [...filtered];
    
    switch (selectedSort) {
      case "Price: Low to High":
        return sortedProducts.sort((a, b) => {
          const priceA = typeof a.price === 'number' ? a.price : parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
          const priceB = typeof b.price === 'number' ? b.price : parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
          return priceA - priceB;
        });
      case "Price: High to Low":
        return sortedProducts.sort((a, b) => {
          const priceA = typeof a.price === 'number' ? a.price : parseFloat(String(a.price).replace(/[^0-9.]/g, '')) || 0;
          const priceB = typeof b.price === 'number' ? b.price : parseFloat(String(b.price).replace(/[^0-9.]/g, '')) || 0;
          return priceB - priceA;
        });
      case "Name: A to Z":
        return sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
      case "Name: Z to A":
        return sortedProducts.sort((a, b) => b.name.localeCompare(a.name));
      case "Newest First":
        return sortedProducts.sort((a, b) => (b.id || 0) - (a.id || 0));
      case "Oldest First":
        return sortedProducts.sort((a, b) => (a.id || 0) - (b.id || 0));
      default:
        return sortedProducts;
    }
  };

  const products = useMemo(() => {
    console.log('🔍 Wishlist: Computing filtered and sorted products');
    console.log('🔍 Wishlist: activeFilters in useMemo:', activeFilters);
    console.log('🔍 Wishlist: items count:', items.length);
    const result = getFilteredAndSortedProducts();
    console.log('🔍 Wishlist: Filtered result count:', result.length);
    return result;
  }, [items, activeFilters, selectedSort]);

  const handleRequestRemove = (product) => {
    setPendingRemove(product);
  };

  const handleCancel = () => setPendingRemove(null);
  const handleConfirm = async () => {
    if (pendingRemove != null) {
      try {
        await toggle(pendingRemove);
        setPendingRemove(null);
      } catch (error) {
        console.error('Error removing from wishlist:', error);
        // You could show a toast notification here
      }
    }
  };

  return (
    <Layout>
      <div className="pt-24 min-h-screen bg-white">
        <div className="container mx-auto px-6">
          {/* Breadcrumbs */}
          <div className="text-sm text-gray-600 mb-4">Home / Maahi Lifestyle / Wishlist</div>
          
          {/* Heading */}
          <h1 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center">Wishlist</h1>
          
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
              <p className="font-medium">Error loading wishlist</p>
              <p className="text-sm">{error}</p>
              <button
                onClick={refresh}
                className="mt-2 text-sm underline hover:no-underline"
              >
                Try again
              </button>
            </div>
          )}

          {loading && products.length === 0 ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading your wishlist...</p>
              </div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-600 mb-4">Start adding items you love to your wishlist!</p>
              <button
                onClick={() => window.history.back()}
                className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {/* Filter & Sorting */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <button 
                      ref={filterButtonRef}
                      className="flex items-center gap-2 bg-[#D2691E] text-white px-4 py-2 rounded font-bold text-sm hover:bg-orange-600 transition-colors w-fit"
                      onClick={handleFilterClick}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                      </svg>
                      FILTER
                      {getActiveFiltersCount() > 0 && (
                        <span className="bg-white text-[#D2691E] rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                          {getActiveFiltersCount()}
                        </span>
                      )}
                    </button>
                    {getActiveFiltersCount() > 0 && (
                      <button
                        onClick={handleClearAllFilters}
                        className="text-sm text-gray-600 hover:text-gray-800 underline"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                  <span className="text-sm text-gray-600">
                    Showing <span className="font-bold">{products.length}</span> of <span className="font-bold">{items.length}</span> products
                    {getActiveFiltersCount() > 0 && (
                      <span className="text-[#D2691E] font-medium"> (filtered)</span>
                    )}
                  </span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <div className="relative" ref={sortRef}>
                    <button
                      type="button"
                      className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-50"
                      onClick={() => setIsSortOpen((v) => !v)}
                    >
                      <span className="w-[30.3px] h-10 flex items-center justify-center">
                        <svg width="30.3" height="40" viewBox="0 0 30.3 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect width="30.3" height="40" fill="#D2691E"/>
                          <path d="M8.96875 19.6057L14.2104 13.4352V28.0984M23.0002 20.3912L17.7585 26.5617V11.8984" stroke="#FAFAFA" strokeWidth="1.6"/>
                        </svg>
                      </span>
                      <span className="whitespace-nowrap">{selectedSort}</span>
                      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {isSortOpen && (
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

              {/* Products Grid */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    id={product.id}
                    image={product.image}
                    name={product.name}
                    category={product.category}
                    price={product.price}
                    mrp={product.originalPrice}
                    discount={product.discount}
                    rating={product.rating}
                    color={product.color || 'default'}
                    isWishlisted={true}
                    onWishlistToggle={() => handleRequestRemove(product)}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        
        {/* Filter Modal */}
        <FilterModal 
          open={isFilterOpen} 
          onClose={handleFilterClose}
          buttonRef={filterButtonRef}
          activeFilters={activeFilters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAllFilters}
        />
        
        <ConfirmDialog 
          open={pendingRemove != null} 
          onCancel={handleCancel} 
          onConfirm={handleConfirm}
          title="Remove from Wishlist"
          message={`Are you sure you want to remove "${pendingRemove?.name}" from your wishlist?`}
        />
      </div>
    </Layout>
  );
};

export default Wishlist;


