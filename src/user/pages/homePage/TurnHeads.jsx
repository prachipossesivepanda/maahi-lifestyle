import React, { useState, useEffect } from "react";
import { customerChoiceProducts } from "./data";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import vector15 from "../../../../public/assets/user/homePage/vector15.png";

const SectionTurnHeads = ({ sectionData }) => {
  const navigate = useNavigate();
  const { isInWishlist, toggle } = useWishlist();
  const { user } = useAuth();
  
  // Use API data if available, otherwise fallback to static data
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
        label: item.discountPercentage > 0 ? `${item.discountPercentage}% OFF` : 'CUSTOMER\'S CHOICE',
        category: item.categoryId?.name || 'General',
        rating: item.userAverageRating || 4.5
      }))
    : customerChoiceProducts;

  console.log('👑 TurnHeads: Rendering with data:', {
    hasSectionData: !!sectionData,
    itemsCount: apiItems.length,
    productsCount: products.length,
    title: sectionData?.title || 'Turn Heads Without Saying a Word',
    subtitle: sectionData?.subtitle || 'Wear your Mood. Loud & Clear.',
    apiItems: apiItems
  });
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerView = 3; // Show 3 items at a time


  const handleCardClick = (product) => {
    // Navigate to product details page
    navigate(`/product/${product.id}`, {
      state: { product }
    });
  };


  const nextSlide = () => {
    setCurrentIndex((prev) => 
      prev >= products.length - itemsPerView ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => 
      prev === 0 ? products.length - itemsPerView : prev - 1
    );
  };

  return (
    <section className="py-24 bg-[#fdf6f0] relative overflow-hidden">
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
        <div className="relative px-12 mb-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="max-w-2xl mb-8 lg:mb-0">
              <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
                {sectionData?.title || 'Turn Heads Without Saying a Word'}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {sectionData?.subtitle || 'Wear your Mood. Loud & Clear.'}
              </p>
              {/* {sectionData?.description && (
                <p className="text-base text-gray-600 mt-2">
                  {sectionData.description}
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
              onClick={() => navigate('/view-all/TurnHeads')}
              className="px-6 py-2 border border-gray-800 rounded bg-transparent text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              VIEW ALL
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 w-8 h-8 bg-black/20 backdrop-blur-sm hover:bg-black/30 rounded-lg shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-black/30"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 w-8 h-8 bg-black/20 backdrop-blur-sm hover:bg-black/30 rounded-lg shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 border border-black/30"
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>

          {/* Products Carousel */}
          <div className="relative overflow-hidden max-w-7xl mx-auto">
            <div 
              className="flex items-center transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                width: `${(products.length / itemsPerView) * 100}%`
              }}
            >
              {products.map((product, index) => (
                <div key={product.id} className="group flex-shrink-0 flex items-center justify-center px-6" style={{ width: `${100 / products.length}%` }}>
                  <div 
                    className="relative cursor-pointer group"
                    onClick={() => handleCardClick(product)}
                  >
                    <div className="relative overflow-hidden rounded-lg" style={{ 
                      width: '380px',  // Reduced width to allow for gaps
                      height: '513px', // Keep same height
                      aspectRatio: '380/513'
                    }}>
                      {/* Primary Image - Always visible initially */}
                      <img 
                        src={product.primaryImage || product.image} 
                        alt={product.name} 
                        className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-110" 
                      />
                      
                      {/* Secondary Image - Appears on hover with zoom effect */}
                      {product.secondaryImage && (
                        <img 
                          src={product.secondaryImage} 
                          alt={`${product.name} - Secondary view`} 
                          className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-500 ease-in-out opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100" 
                        />
                      )}
                      
                      {/* Customer's Choice Badge */}
                      <div className="absolute top-3 left-3 bg-black/95 text-white px-3 py-1 text-[11px] tracking-wider uppercase rounded">{product.label}</div>
                      
                      {/* Heart Icon */}
                      <button
                      className={`absolute top-3 right-3 p-2 transition-all duration-200 ${
                        isInWishlist({ id: product.id, image: product.primaryImage || product.image })
                          ? 'text-red-500'
                          : 'text-gray-700 hover:text-red-500'
                      }`}
                        onClick={(e) => { 
                          e.preventDefault(); 
                          e.stopPropagation(); 
                          if (user) {
                            toggle({ id: product.id, image: product.primaryImage || product.image, name: product.name, category: product.category, price: product.salePrice || product.price, originalPrice: product.originalPrice, discount: product.label, rating: 4.5 });
                          } else {
                            navigate('/login');
                          }
                        }}
                        aria-label="Toggle wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isInWishlist({ id: product.id, image: product.primaryImage || product.image }) ? 'fill-current' : ''}`} strokeWidth={isInWishlist({ id: product.id, image: product.primaryImage || product.image }) ? 0 : 2} />
                      </button>
                    </div>
                    <div className="text-center pt-4">
                      <h3 className="text-sm md:text-base font-medium text-gray-900 mb-2">{product.name}</h3>
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-xs text-gray-500 line-through">{product.originalPrice}</span>
                        <span className="text-gray-900 font-semibold">{product.salePrice}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default SectionTurnHeads;

