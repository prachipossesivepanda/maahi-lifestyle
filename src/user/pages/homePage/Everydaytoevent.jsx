import React, { useState, useEffect, useMemo } from "react";
import { Heart } from "lucide-react";
import { everydayProducts } from "../../../user/pages/homePage/data.js";
import vector15 from "../../../../public/assets/user/homePage/vector15.png";
import vector16 from "../../../../public/assets/user/homePage/Vector 16.svg";
import vector17 from "../../../../public/assets/user/homePage/Vector 17.svg";
import vector23 from "../../../../public/assets/user/homePage/Vector 23.svg";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const SectionEveryday = ({ sectionData }) => {
  const navigate = useNavigate();
  const { isInWishlist, toggle } = useWishlist();
  const { user } = useAuth();
  
  // Use API data if available, otherwise fallback to static data
  // The API returns items in sectionData.items (not config.items)
  const apiItems = sectionData?.items || [];
  const products = apiItems.length > 0 
    ? apiItems.map(item => ({
        id: item._id,
        name: item.name,
        primaryImage: item.primaryImage || item.image,
        secondaryImage: item.secondaryImage,
        price: `₹${item.MRP}`,
        salePrice: `₹${item.discountedPrice || item.MRP}`,
        originalPrice: `₹${item.MRP}`,
        label: item.discountPercentage > 0 ? `${item.discountPercentage}% OFF` : 'ON SALE',
        category: item.categoryId?.name || 'General',
        rating: item.userAverageRating || 4.5
      }))
    : everydayProducts;

  console.log('👔 Everydaytoevent: Rendering with data:', {
    hasSectionData: !!sectionData,
    itemsCount: apiItems.length,
    productsCount: products.length,
    title: sectionData?.title || 'Every day to Event wear',
    subtitle: sectionData?.subtitle || 'From daily essentials to statement pieces',
    apiItems: apiItems
  });

  // Extract unique subcategories from API data
  const subcategories = useMemo(() => {
    if (apiItems.length > 0) {
      const subcategoryMap = new Map();
      
      // Group items by subcategory
      apiItems.forEach(item => {
        const subcategoryName = item.subCategoryId?.name;
        if (subcategoryName) {
          if (!subcategoryMap.has(subcategoryName)) {
            subcategoryMap.set(subcategoryName, []);
          }
          subcategoryMap.get(subcategoryName).push({
            id: item._id,
            name: item.name
          });
        }
      });
      
      const uniqueSubcategories = [...subcategoryMap.keys()];
      
      console.log('🏷️ [Everydaytoevent] Subcategory analysis:', {
        totalItems: apiItems.length,
        uniqueSubcategories,
        itemsPerSubcategory: Object.fromEntries(subcategoryMap)
      });
      
      return uniqueSubcategories;
    }
    // Fallback to static subcategories
    return ['Casual Wears', 'Party Wear Sarees', 'Wedding Lehengas', 'Festive Kurtis', 'Date Nights'];
  }, [apiItems]);

  // State for selected subcategory
  const [selectedSubcategory, setSelectedSubcategory] = useState(subcategories[0] || 'Casual Wears');

  // Filter products based on selected subcategory
  const filteredProducts = useMemo(() => {
    if (apiItems.length > 0) {
      console.log('🔍 [Everydaytoevent] Filtering products:', {
        totalItems: apiItems.length,
        selectedSubcategory,
        allSubcategories: [...new Set(apiItems.map(item => item.subCategoryId?.name).filter(Boolean))]
      });

      const filtered = products.filter(product => {
        // Find the original API item to check subcategory
        const originalItem = apiItems.find(item => item._id === product.id);
        const itemSubcategory = originalItem?.subCategoryId?.name;
        const matches = itemSubcategory === selectedSubcategory;
        
        console.log(`🔍 [Everydaytoevent] Item "${product.name}":`, {
          itemId: product.id,
          itemSubcategory,
          selectedSubcategory,
          matches
        });
        
        return matches;
      });
      
      console.log(`🔍 [Everydaytoevent] Filtered products for "${selectedSubcategory}":`, {
        filteredCount: filtered.length,
        filteredItems: filtered.map(p => ({ name: p.name, id: p.id }))
      });
      
      return filtered;
    }
    // For static data, return all products
    return products;
  }, [products, selectedSubcategory, apiItems]);


  // Update selected subcategory when subcategories change
  useEffect(() => {
    if (subcategories.length > 0 && !subcategories.includes(selectedSubcategory)) {
      console.log('🏷️ [Everydaytoevent] Current subcategory not in list, switching to first:', subcategories[0]);
      setSelectedSubcategory(subcategories[0]);
    }
  }, [subcategories, selectedSubcategory]);

  // Debug selectedSubcategory changes
  useEffect(() => {
    console.log('🎯 [Everydaytoevent] selectedSubcategory changed to:', selectedSubcategory);
  }, [selectedSubcategory]);


  const handleCardClick = (item) => {
    // Navigate to product details page
    navigate(`/product/${item.id}`, {
      state: { product: item }
    });
  };

  return (
    <section className="relative py-12 bg-gradient-to-br from-[#fffaf5] to-white overflow-hidden">
      {/* Background vector - full width, no padding */}
      <div className="absolute inset-0 pointer-events-none">
        <img 
          src={vector15} 
          alt="" 
          className="absolute top-0 left-0 w-full h-auto object-cover" 
          style={{ zIndex: 1 }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header section */}
        <div className="relative ">
          <div className="flex items-start justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-serif text-gray-900">
                {sectionData?.title || 'Every day to Event wear'}
              </h2>
              <p className="mt-3 text-gray-600 max-w-3xl">
                {sectionData?.description || 'From daily essentials to statement pieces, Maahi brings you styles for every moment and occasion'}
              </p>
              {/* {sectionData?.subtitle && (
                <p className="text-base text-gray-600 mt-2 font-medium">
                  {sectionData.subtitle}
                </p>
              )} */}
              {/* {sectionData?.campaign?.isActive && sectionData?.campaign?.name && (
                <div className="mt-3">
                  <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {sectionData.campaign.name}
                  </span>
                </div>
              )} */}
            </div>
            <button 
              onClick={() => navigate('/view-all/Everydaytoevent')}
              className="px-6 py-2 border border-gray-800 rounded bg-transparent text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              VIEW ALL
            </button>
          </div>
        </div>

        <div className="mt-8 h-[46px] w-full flex items-center gap-10 px-[96px] text-gray-800 overflow-x-auto">
          {subcategories.map((subcategory, index) => (
            <button 
              key={subcategory}
              onClick={() => {
                console.log('🏷️ [Everydaytoevent] Switching to subcategory:', subcategory);
                setSelectedSubcategory(subcategory);
              }}
              className={`relative pb-2 text-sm md:text-base transition-colors whitespace-nowrap ${
                selectedSubcategory === subcategory 
                  ? 'font-semibold border-b-[3px] border-[#e6a580] text-gray-900' 
                  : 'text-gray-700 hover:text-gray-900 hover:border-b-2 hover:border-[#e6a580]'
              }`}
            >
              {subcategory}
            </button>
          ))}
        </div>

        {/* Horizontal scroller */}
        {(() => {
          // Show message if no items match the selected subcategory
          if (filteredProducts.length === 0) {
            return (
              <div className="-mx-6 px-6">
                <div className="flex items-center justify-center py-12">
                  <div className="text-center">
                    <p className="text-gray-500 text-lg mb-2">No items found for "{selectedSubcategory}"</p>
                    <p className="text-gray-400 text-sm">Try selecting a different category</p>
                  </div>
                </div>
              </div>
            );
          }

          // Only duplicate if we have few items to create a better scroll experience
          const shouldDuplicate = filteredProducts.length < 3;
          const duplicateCount = shouldDuplicate ? Math.ceil(6 / filteredProducts.length) : 1;
          
          const extended = Array.from({ length: duplicateCount }).flatMap((_, i) =>
            filteredProducts.map((p) => ({ ...p, __dup: i }))
          );
          
          console.log('🎨 [Everydaytoevent] Rendering UI:', {
            selectedSubcategory,
            filteredProductsCount: filteredProducts.length,
            duplicateCount,
            extendedCount: extended.length,
            filteredProductNames: filteredProducts.map(p => p.name),
            shouldDuplicate
          });
          
          return (
            <div className="-mx-8 px-8">
              <div className="flex gap-4 lg:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
                {extended.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.__dup}-${idx}`}
                    className="group cursor-pointer w-[260px] md:w-[300px] lg:w-[340px] shrink-0 snap-start"
                    onClick={() => handleCardClick(item)}
                  >
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-50">
                      {/* Primary Image - Always visible initially */}
                      <img 
                        src={item.primaryImage || item.image} 
                        alt={`event-${idx + 1}`} 
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-110" 
                      />
                      
                      {/* Secondary Image - Appears on hover with zoom effect */}
                      {item.secondaryImage && (
                        <img 
                          src={item.secondaryImage} 
                          alt={`${item.name} - Secondary view`} 
                          className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100" 
                        />
                      )}
                      
                      <div className="absolute top-3 left-3 bg-black text-white text-[11px] px-3 py-1 rounded">ON SALE</div>
                      <button
                        className={`absolute top-3 right-3 p-2 transition-all duration-200 ${
                          isInWishlist({ id: item.id, image: item.primaryImage || item.image })
                            ? 'text-red-500'
                            : 'text-gray-700 hover:text-red-500'
                        }`}
                        onClick={(e) => { 
                          e.preventDefault(); 
                          e.stopPropagation(); 
                          if (user) {
                            toggle({ id: item.id, image: item.primaryImage || item.image, name: item.name, category: item.category, price: item.salePrice || item.price, originalPrice: item.originalPrice, discount: item.label, rating: item.rating });
                          } else {
                            navigate('/login');
                          }
                        }}
                        aria-label="Toggle wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isInWishlist({ id: item.id, image: item.primaryImage || item.image }) ? 'fill-current' : ''}`} strokeWidth={isInWishlist({ id: item.id, image: item.primaryImage || item.image }) ? 0 : 2} />
                      </button>
                    </div>
                    <div className="text-center mt-3 ">
                      <h3 className="text-sm md:text-base font-medium text-gray-900 text-center mb-2">{item.name}</h3>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-gray-500 text-xs line-through">{item.originalPrice}</span>
                        <span className="text-gray-900 font-semibold">{item.salePrice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

    </section>
  );
};

export default SectionEveryday;


