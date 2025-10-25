import React, { useRef } from "react";
import { Heart } from "lucide-react";
import { mostBoughtProducts } from "./data.js";
import vector15 from "../../../../public/assets/user/homePage/vector15.png";
import vector16 from "../../../../public/assets/user/homePage/vector15.png";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../../context/WishlistContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
// import ViewAllButton from "../../CommonComponents/content/button/ViewAllButton";

const SectionMostBought = ({ sectionData }) => {
  const navigate = useNavigate();
  const { isInWishlist, toggle } = useWishlist();
  const { user } = useAuth();
  
  // Use API data if available, otherwise fallback to static data
  const products = sectionData?.items?.length > 0 
    ? sectionData.items.map(item => ({
        id: item._id,
        name: item.name,
        primaryImage: item.primaryImage || item.image,
        secondaryImage: item.secondaryImage,
        price: `₹${item.MRP}`,
        salePrice: `₹${item.discountedPrice || item.MRP}`,
        originalPrice: `₹${item.MRP}`,
        label: item.discountPercentage > 0 ? `${item.discountPercentage}% OFF` : 'POPULAR',
        category: item.categoryId?.name || 'General',
        rating: item.userAverageRating || 4.5
      }))
    : mostBoughtProducts;
  
  const trackRef = useRef(null);

  console.log('📦 MostBought: Rendering with data:', {
    hasSectionData: !!sectionData,
    itemsCount: sectionData?.items?.length || 0,
    productsCount: products.length,
    title: sectionData?.title || 'Most Bought Styles',
    subtitle: sectionData?.subtitle || 'Handpicked bestsellers'
  });

  const scrollLeft = () => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' });
  };

  const scrollRight = () => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth, behavior: 'smooth' });
  };

  return (
    <section className="relative py-16 md:py-20 bg-gradient-to-br from-[#fff7f1] to-white overflow-hidden">
      {/* Background vector - full width, no padding */}
      <div className="absolute inset-0 pointer-events-none">
        <img 
          src={vector15} 
          alt="" 
          className="absolute top-0 left-0 w-full h-auto object-cover " 
          style={{ zIndex: 1 }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header section */}
        <div className="relative mb-4 lg:mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between relative z-10">
            <div className="max-w-2xl mb-8 lg:mb-0">
              <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
                {sectionData?.title || 'Most Bought Styles'}
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {sectionData?.description || 'Handpicked bestsellers, tried and adored by thousands of Maahi women.'}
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
              onClick={() => navigate('/view-all/MostBought')}
              className="px-6 py-2 border border-gray-800 rounded bg-transparent text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm  hover:bg-gray-900 hover:text-white transition-all duration-300"
            >
              VIEW ALL
            </button>
          </div>
        </div>

        <div className="relative">
          {/* Arrows */}
          {/* <button onClick={scrollLeft} aria-label="Previous" className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow hover:shadow-md">
            <span className="sr-only">Prev</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button onClick={scrollRight} aria-label="Next" className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center rounded-full bg-white shadow hover:shadow-md">
            <span className="sr-only">Next</span>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6"/></svg>
          </button> */}

          {/* Track */}
          <div ref={trackRef} className="flex gap-8 md:gap-10 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory pb-2">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="group min-w-[80%] sm:min-w-[60%] md:min-w-[48%] lg:min-w-[32%] snap-start cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`, {
                  state: { product }
                })}
              >
                <div className="relative rounded-xl transition-transform duration-300 group-hover:scale-[1.01] overflow-hidden">
                  <div className="relative aspect-[3/4] bg-gray-50 overflow-hidden">
                    {/* Primary Image - Always visible initially */}
                    <img 
                      src={product.primaryImage || product.image} 
                      alt={product.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-110" 
                    />
                    
                    {/* Secondary Image - Appears on hover with zoom effect */}
                    {product.secondaryImage && (
                      <img 
                        src={product.secondaryImage} 
                        alt={`${product.name} - Secondary view`} 
                        className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100" 
                      />
                    )}
                    
                    {/* Label overlay */}
                    <div className="absolute top-3 left-3 bg-black/95 text-white px-3 py-1 text-[11px] tracking-wider uppercase rounded">{product.label}</div>
                    
                    {/* Wishlist button */}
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
                </div>
                <div className="text-center pt-4">
                  <h3 className="text-sm md:text-base font-medium text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center justify-center gap-2">
                    <span className="text-xs text-gray-500 line-through">{product.originalPrice}</span>
                    <span className="text-gray-900 font-semibold">{product.salePrice}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionMostBought;


