import React, { useState } from "react";
import { X } from "lucide-react";

const FilterModal = ({ open, onClose, buttonRef }) => {
  const [activeCategory, setActiveCategory] = useState("Pattern");
  const [selectedFilters, setSelectedFilters] = useState({
    Pattern: ["Solid", "Checked", "Dyed", "Embroidered"],
    Color: [],
    PriceRange: [],
    Fabric: [],
    Occasion: [],
    Border: []
  });

  const filterCategories = [
    { name: "Color", count: 7 },
    { name: "Price Range", count: null },
    { name: "Pattern", count: 4 },
    { name: "Fabric", count: null },
    { name: "Occasion", count: 3 },
    { name: "Border", count: null }
  ];

  const filterOptions = {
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

  const handleFilterToggle = (category, option) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(option)
        ? prev[category].filter(item => item !== option)
        : [...prev[category], option]
    }));
  };

  const handleClearAll = () => {
    setSelectedFilters({
      Pattern: [],
      Color: [],
      PriceRange: [],
      Fabric: [],
      Occasion: [],
      Border: []
    });
  };

  const handleApplyFilters = () => {
    // Apply filter logic here
    onClose();
  };

  if (!open) return null;

  // Calculate position relative to the filter button
  const getPosition = () => {
    if (!buttonRef?.current) return { top: 0, left: 0 };
    
    const rect = buttonRef.current.getBoundingClientRect();
    return {
      top: rect.bottom + 8, // 8px gap below button
      left: rect.left,
    };
  };

  const position = getPosition();

  return (
    <div 
      className="fixed z-50" 
      data-filter-modal
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      <div 
        className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden" 
        style={{
          width: '400px',
          maxHeight: '500px'
        }}
      >
        {/* Filter Content - Two Column Layout */}
        <div className="flex h-full pb-16">
          {/* Left Column - Filter Categories */}
          <div className="w-1/3 bg-gray-50 border-r border-gray-200">
            <div className="p-4">
              {filterCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`w-full text-left px-3 py-2 mb-2 rounded-md text-sm font-medium transition-colors ${
                    activeCategory === category.name
                      ? "bg-orange-500 text-white"
                      : "text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{category.name}</span>
                    {category.count && (
                      <span className={`text-xs ${
                        activeCategory === category.name ? "text-orange-100" : "text-gray-500"
                      }`}>
                        ({category.count})
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Filter Options */}
          <div className="w-2/3 p-4">
            <div className="space-y-3">
              {filterOptions[activeCategory]?.map((option) => (
                <label key={option} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedFilters[activeCategory]?.includes(option) || false}
                    onChange={() => handleFilterToggle(activeCategory, option)}
                    className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Footer */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 border-t border-gray-200 bg-white">
          <button
            onClick={handleClearAll}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            CLEAR ALL
          </button>
          <button
            onClick={handleApplyFilters}
            className="px-4 py-2 bg-gray-800 text-white rounded-md text-sm font-medium hover:bg-gray-900 transition-colors"
          >
            APPLY FILTERS
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
