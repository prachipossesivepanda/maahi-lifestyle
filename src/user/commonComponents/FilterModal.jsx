import React, { useState } from "react";
import { X } from "lucide-react";

const FilterModal = ({ 
  open, 
  onClose, 
  buttonRef, 
  filters = [], 
  activeFilters = {}, 
  onFilterChange, 
  onClearAll 
}) => {
  // Static filter data as fallback
  const staticFilterCategories = [
    { name: "Color", count: 7 },
    { name: "Price Range", count: null },
    { name: "Pattern", count: 4 },
    { name: "Fabric", count: null },
    { name: "Occasion", count: 3 },
    { name: "Border", count: null }
  ];

  const staticFilterOptions = {
    Pattern: [
      "Printed",
      "Solid",
      "Woven Design", 
      "Checked",
      "Colourblocked",
      "Dyed",
      "Embellished",
      "Embroidered",
      "Striped"
    ],
    Color: [
      "Red",
      "Blue", 
      "Green",
      "Yellow",
      "Black",
      "White",
      "Pink"
    ],
    PriceRange: [
      "Under ₹500",
      "₹500 - ₹1000",
      "₹1000 - ₹1500", 
      "₹1500 - ₹2000",
      "Above ₹2000"
    ],
    Fabric: [
      "Cotton",
      "Silk",
      "Georgette",
      "Rayon",
      "Chiffon",
      "Linen"
    ],
    Occasion: [
      "Casual",
      "Formal",
      "Party"
    ],
    Border: [
      "Plain",
      "Embroidered",
      "Printed",
      "Zari"
    ]
  };

  const [activeCategory, setActiveCategory] = useState("Pattern");
  const [selectedFilters, setSelectedFilters] = useState(activeFilters);
  const [modalPosition, setModalPosition] = useState({ top: 0, left: 0 });
  const [windowSize, setWindowSize] = useState({ width: typeof window !== 'undefined' ? window.innerWidth : 1024 });

  // Set active category when filters are loaded (only once)
  React.useEffect(() => {
    console.log('🔍 FilterModal: Props received:', { filters, activeFilters, open });
    if (filters.length > 0 && !activeCategory) {
      setActiveCategory(filters[0].key);
    } else if (filters.length === 0) {
      // Use static data when no API filters
      setActiveCategory("Pattern");
    }
  }, [filters.length]); // Only depend on filters length to avoid infinite loop

  // Update selected filters when activeFilters prop changes
  React.useEffect(() => {
    setSelectedFilters(activeFilters);
  }, [activeFilters]);

  // Update window size on resize
  React.useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update modal position when modal opens or page scrolls
  React.useEffect(() => {
    if (!open || !buttonRef?.current) return;

    const updatePosition = () => {
      const rect = buttonRef.current.getBoundingClientRect();
      setModalPosition({
        top: rect.bottom + 8,
        left: rect.left,
      });
    };

    // Set initial position
    updatePosition();

    // Add scroll event listener
    const handleScroll = () => {
      updatePosition();
    };

    window.addEventListener('scroll', handleScroll, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      window.removeEventListener('scroll', handleScroll, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [open, buttonRef]);

  // Use API filters if available, otherwise use static data
  const filterCategories = React.useMemo(() => {
    if (filters.length > 0) {
      console.log('🔍 FilterModal: Processing API filters:', filters);
      const categories = filters.map(filter => ({
        name: filter.key,
        count: filter.values?.length || 0
      }));
      console.log('🔍 FilterModal: Generated categories:', categories);
      return categories;
    } else {
      console.log('🔍 FilterModal: Using static filter categories');
      return staticFilterCategories;
    }
  }, [filters]);

  // Use API filter options if available, otherwise use static data
  const filterOptions = React.useMemo(() => {
    if (filters.length > 0) {
      const options = filters.reduce((acc, filter) => {
        acc[filter.key] = filter.values || [];
        return acc;
      }, {});
      console.log('🔍 FilterModal: Generated API filter options:', options);
      return options;
    } else {
      console.log('🔍 FilterModal: Using static filter options');
      return staticFilterOptions;
    }
  }, [filters]);

  const handleFilterToggle = (category, option) => {
    const currentFilters = selectedFilters[category] || [];
    const newFilters = currentFilters.includes(option)
      ? currentFilters.filter(item => item !== option)
      : [...currentFilters, option];
    
    setSelectedFilters(prev => ({
      ...prev,
      [category]: newFilters
    }));
  };

  const handleClearAll = () => {
    console.log('🔍 FilterModal: Clearing all filters');
    setSelectedFilters({});
    
    // Clear filters in parent component immediately
    if (onFilterChange) {
      onFilterChange({});
    }
    
    // Also call the onClearAll callback if provided
    if (onClearAll) {
      onClearAll();
    }
  };

  const handleApplyFilters = () => {
    // Apply all filters at once
    if (onFilterChange) {
      // Pass all selected filters as a single object
      const activeFilters = {};
      Object.entries(selectedFilters).forEach(([key, values]) => {
        if (values && values.length > 0) {
          activeFilters[key] = values;
        }
      });
      onFilterChange(activeFilters);
    }
    onClose();
  };

  if (!open) return null;

  // Debug: Log when modal is open
  console.log('🔍 FilterModal: Modal is open, rendering with:', { 
    filtersLength: filters.length, 
    activeCategory, 
    filterCategoriesLength: filterCategories.length 
  });

  // Position is now managed by state and updated on scroll

  // Calculate responsive modal dimensions and position
  const getModalStyles = () => {
    const isMobile = windowSize.width < 640;
    const isTablet = windowSize.width >= 640 && windowSize.width < 1024;
    
    if (isMobile) {
      // Full screen on mobile
      return {
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        width: '100%',
        height: '100%',
        maxWidth: '100%',
        borderRadius: '0'
      };
    } else if (isTablet) {
      // Centered modal on tablet
      const modalStyle = {
        top: '50%',
        left: '50%',
        width: '90%',
        maxWidth: '600px',
        height: '80vh',
        maxHeight: '700px',
        borderRadius: '0.5rem',
        transform: 'translate(-50%, -50%)'
      };
      return modalStyle;
    } else {
      // Positioned near button on desktop
      return {
        top: `${modalPosition.top}px`,
        left: `${modalPosition.left}px`,
        width: '480px',
        height: '613px',
        maxWidth: '480px',
        borderRadius: '0.5rem'
      };
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/50 sm:bg-black/30" 
      data-filter-modal
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div 
        className="bg-white shadow-lg overflow-hidden animate-in fade-in-0 zoom-in-95 duration-200 flex flex-col"
        style={{
          ...getModalStyles(),
          position: windowSize.width < 640 || (windowSize.width >= 640 && windowSize.width < 1024) ? 'fixed' : 'absolute'
        }}
      >
        {/* Header with Close Button - Mobile Only */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sm:hidden">
          <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Filter Content - Responsive Layout */}
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden" style={{ paddingBottom: '80px' }}>
          {/* Left Column - Filter Categories */}
          <div className="w-full sm:w-1/3 bg-gray-50 border-b sm:border-b-0 sm:border-r border-gray-200 overflow-y-auto">
            <div className="p-3 sm:p-4">
              <div className="flex sm:flex-col gap-2 sm:gap-1 overflow-x-auto sm:overflow-x-visible">
                {filterCategories.length > 0 ? (
                  filterCategories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`flex-shrink-0 sm:flex-shrink text-left px-3 py-2 sm:mb-1 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                        activeCategory === category.name
                          ? "bg-orange-500 text-white"
                          : "text-gray-700 hover:bg-gray-200 bg-white sm:bg-transparent"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="whitespace-nowrap">{category.name}</span>
                        {category.count && (
                          <span className={`text-[10px] sm:text-xs ${
                            activeCategory === category.name ? "text-orange-100" : "text-gray-500"
                          }`}>
                            ({category.count})
                          </span>
                        )}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="text-center text-gray-500 text-xs sm:text-sm py-8">
                    <div>No filters available</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Filter Options */}
          <div className="flex-1 p-3 sm:p-4 overflow-y-auto">
            <h3 className="text-sm sm:text-base font-medium text-gray-900 mb-3 sm:mb-4">{activeCategory}</h3>
            <div className="space-y-2 sm:space-y-3">
              {activeCategory && filterOptions[activeCategory]?.length > 0 ? (
                filterOptions[activeCategory].map((option) => (
                  <label key={option} className="flex items-center space-x-2 sm:space-x-3 cursor-pointer py-1">
                    <input
                      type="checkbox"
                      checked={selectedFilters[activeCategory]?.includes(option) || false}
                      onChange={() => handleFilterToggle(activeCategory, option)}
                      className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                    />
                    <span className="text-xs sm:text-sm text-gray-700">{option}</span>
                  </label>
                ))
              ) : (
                <div className="text-center text-gray-500 text-xs sm:text-sm py-8">
                  {activeCategory ? 'No options available' : 'Select a filter category'}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-3 sm:p-4 border-t border-gray-200 bg-white">
          <button
            onClick={handleClearAll}
            className="px-3 sm:px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-xs sm:text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            CLEAR ALL
          </button>
          <button
            onClick={handleApplyFilters}
            className="px-3 sm:px-4 py-2 bg-gray-800 text-white rounded-md text-xs sm:text-sm font-medium hover:bg-gray-900 transition-colors"
          >
            APPLY FILTERS
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
