import React, { useState, useEffect } from 'react';
import { Search, X, Clock, TrendingUp, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchOverlay = ({ open, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState(0);
  const navigate = useNavigate();
  
  const placeholderTexts = [
    "Search For Office Wears",
    "Search For Sarees",
    "Search For Party Wears",
    "Search For Lehengas",
    "Search For Kurtis",
    "Search For Suits"
  ];

  // Rotate placeholder text every 2 seconds
  useEffect(() => {
    if (!open) return;
    
    const interval = setInterval(() => {
      setCurrentPlaceholderIndex((prev) => (prev + 1) % placeholderTexts.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [open, placeholderTexts.length]);

  // Dynamic recent searches from localStorage
  const [recentSearches, setRecentSearches] = useState([]);
  const [trendingSearches, setTrendingSearches] = useState([]);
  const [topViewedProducts, setTopViewedProducts] = useState([]);
  
  // Load recent searches from localStorage on component mount
  useEffect(() => {
    const savedSearches = localStorage.getItem('recentSearches');
    if (savedSearches) {
      try {
        const parsedSearches = JSON.parse(savedSearches);
        setRecentSearches(parsedSearches);
      } catch (error) {
        console.error('Error parsing recent searches from localStorage:', error);
        setRecentSearches([]);
      }
    } else {
      // Use static fallback data if no localStorage data
      setRecentSearches([
        "Sarees on Discount",
        "Chiffon Sarees",
        "Bengali Sarees",
        "Lehengas",
        "Handloom Sarees",
        "Palazzos"
      ]);
    }
    
    // Load trending searches and top viewed products
    loadDynamicSearchData();
  }, []);

  // Function to load dynamic search data
  const loadDynamicSearchData = async () => {
    try {
      // TODO: Replace with actual API calls when backend endpoints are available
      // For now, use static data that matches your provided code
      const trendingData = [
        "Sarees on Discount",
        "Chiffon Sarees",
        "Bengali Sarees",
        "Lehengas",
        "Handloom Sarees",
        "Palazzos"
      ];
      
      const topViewedData = [
        "Sarees on Discount",
        "Chiffon Sarees",
        "Bengali Sarees",
        "Lehengas",
        "Handloom Sarees",
        "Palazzos"
      ];
      
      setTrendingSearches(trendingData);
      setTopViewedProducts(topViewedData);
    } catch (error) {
      console.error('Error loading dynamic search data:', error);
      // Fallback to static data
      setTrendingSearches([
        "Sarees on Discount",
        "Chiffon Sarees",
        "Bengali Sarees",
        "Lehengas",
        "Handloom Sarees",
        "Palazzos"
      ]);
      setTopViewedProducts([
        "Sarees on Discount",
        "Chiffon Sarees",
        "Bengali Sarees",
        "Lehengas",
        "Handloom Sarees",
        "Palazzos"
      ]);
    }
  };

  // Handle removing a search item
  const removeSearch = (category, itemToRemove) => {
    if (category === 'recentSearches') {
      setRecentSearches(prev => {
        const newSearches = prev.filter(item => item !== itemToRemove);
        
        // Update localStorage
        try {
          localStorage.setItem('recentSearches', JSON.stringify(newSearches));
        } catch (error) {
          console.error('Error updating recent searches in localStorage:', error);
        }
        
        return newSearches;
      });
    } else {
      const setters = {
        trendingSearches: setTrendingSearches,
        topViewedProducts: setTopViewedProducts
      };
      setters[category]((prev) => prev.filter(item => item !== itemToRemove));
    }
  };

  // Handle search submission
  const handleSearch = (query) => {
    if (query.trim()) {
      const trimmedQuery = query.trim();
      
      // Add to recent searches
      setRecentSearches(prev => {
        const newSearches = [trimmedQuery, ...prev.filter(item => item !== trimmedQuery)];
        const limitedSearches = newSearches.slice(0, 8); // Keep only 8 recent searches
        
        // Save to localStorage
        try {
          localStorage.setItem('recentSearches', JSON.stringify(limitedSearches));
        } catch (error) {
          console.error('Error saving recent searches to localStorage:', error);
        }
        
        return limitedSearches;
      });
      
      // Navigate to search results page
      navigate(`/view-all/search?q=${encodeURIComponent(trimmedQuery)}`);
      onClose();
    }
  };

  // Handle search input key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(searchQuery);
    }
  };

  // Handle clicking on a search suggestion
  const handleSuggestionClick = (suggestion) => {
    handleSearch(suggestion);
  };

  // Clear all recent searches
  const clearAllRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.removeItem('recentSearches');
    } catch (error) {
      console.error('Error clearing recent searches from localStorage:', error);
    }
  };

  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ease-in-out ${
      open ? 'opacity-100' : 'opacity-0 pointer-events-none'
    }`}>
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out"
        onClick={onClose}
      />
      
      {/* Search Overlay - Full width on mobile, sidebar on desktop */}
      <div className={`absolute top-0 right-0 w-full md:w-[60%] lg:w-[45%] h-screen bg-white transform transition-transform duration-300 ease-in-out ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200">
            <h2 className="text-sm sm:text-base font-bold text-gray-800">SEARCH</h2>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 hover:bg-gray-200 active:bg-gray-300 rounded-full transition-colors touch-manipulation"
              aria-label="Close search"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
            </button>
          </div>

          {/* Search Input */}
          <div className="p-3 sm:p-4 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm sm:text-base transition-all duration-300"
                autoFocus
              />
              {!searchQuery && (
                <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-xs sm:text-sm flex items-center">
                  <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="text-gray-500">Search For</span>
                  <span className="text-black font-medium ml-1 truncate max-w-[120px] sm:max-w-none">
                    {placeholderTexts[currentPlaceholderIndex].replace('Search For ', '')}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 space-y-4 sm:space-y-5 md:space-y-6">
            {/* Recent Searches */}
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 flex-shrink-0" />
                <h3 className="text-xs sm:text-sm font-semibold text-gray-800">Recent Searches</h3>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {recentSearches.map((search, index) => (
                  <div 
                    key={index} 
                    className="flex items-center text-white px-2 sm:px-2.5 py-1 sm:py-1.5 rounded text-[10px] sm:text-xs cursor-pointer active:opacity-80 transition-opacity touch-manipulation" 
                    style={{ backgroundColor: '#696969' }}
                    onClick={() => handleSuggestionClick(search)}
                  >
                    <X 
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5 cursor-pointer hover:text-gray-300 flex-shrink-0" 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSearch('recentSearches', search);
                      }}
                    />
                    <span className="truncate max-w-[120px] sm:max-w-none">
                      {search}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending Searches */}
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 flex-shrink-0" />
                <h3 className="text-xs sm:text-sm font-semibold text-gray-800">Trending Searches</h3>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {trendingSearches.map((search, index) => (
                  <div 
                    key={index} 
                    className="flex items-center text-white px-2 sm:px-2.5 py-1 sm:py-1.5 rounded text-[10px] sm:text-xs cursor-pointer active:opacity-80 transition-opacity touch-manipulation" 
                    style={{ backgroundColor: '#696969' }}
                    onClick={() => handleSuggestionClick(search)}
                  >
                    <X 
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5 cursor-pointer hover:text-gray-300 flex-shrink-0" 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSearch('trendingSearches', search);
                      }}
                    />
                    <span className="truncate max-w-[120px] sm:max-w-none">
                      {search}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Viewed Products */}
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 flex-shrink-0" />
                <h3 className="text-xs sm:text-sm font-semibold text-gray-800">Top Viewed Products</h3>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {topViewedProducts.map((search, index) => (
                  <div 
                    key={index} 
                    className="flex items-center text-white px-2 sm:px-2.5 py-1 sm:py-1.5 rounded text-[10px] sm:text-xs cursor-pointer active:opacity-80 transition-opacity touch-manipulation" 
                    style={{ backgroundColor: '#696969' }}
                    onClick={() => handleSuggestionClick(search)}
                  >
                    <X 
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5 cursor-pointer hover:text-gray-300 flex-shrink-0" 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeSearch('topViewedProducts', search);
                      }}
                    />
                    <span className="truncate max-w-[120px] sm:max-w-none">
                      {search}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;