import React, { useRef } from "react";
import { Heart } from "lucide-react";
import { mostBoughtProducts } from "./data.js";
import vector15 from "../../../../public/assets/user/homePage/Vector 15.svg";
import vector16 from "../../../../public/assets/user/homePage/Vector 16.svg";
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
        image: item.image,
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
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <img src={vector15} alt="" className="absolute -top-24 left-0 w-[22rem] rotate-6" />
        <img src={vector16} alt="" className="absolute -top-10 right-24 w-[28rem]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-8 lg:mb-12">
          <div className="max-w-2xl mb-8 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-serif text-gray-900 mb-4">
              {sectionData?.title || 'Most Bought Styles'}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              {sectionData?.description || 'Handpicked bestsellers, tried and adored by thousands of Maahi women.'}
            </p>
            {sectionData?.subtitle && (
              <p className="text-base text-gray-600 mt-2 font-medium">
                {sectionData.subtitle}
              </p>
            )}
            {sectionData?.campaign?.isActive && sectionData?.campaign?.name && (
              <div className="mt-3">
                <span className="inline-block bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                  {sectionData.campaign.name}
                </span>
              </div>
            )}
          </div>
          <button 
            onClick={() => navigate('/view-all/MostBought')}
            className="px-6 py-2 border border-gray-800 rounded bg-white text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] hover:bg-gray-900 hover:text-white transition-all duration-300"
          >
            VIEW ALL
          </button>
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
                <div className="relative rounded-xl transition-transform duration-300 group-hover:scale-[1.01]">
                  <div className="relative aspect-[3/4] bg-gray-50">
                    <img src={product.image} alt={product.name} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute top-3 left-3 bg-black/95 text-white px-3 py-1 text-[11px] tracking-wider uppercase rounded">{product.label}</div>
                    <button
                      className={`absolute top-3 right-3 p-2 transition-all duration-200 ${
                        isInWishlist({ id: product.id, image: product.image })
                          ? 'text-red-500'
                          : 'text-gray-700 hover:text-red-500'
                      }`}
                      onClick={(e) => { 
                        e.preventDefault(); 
                        e.stopPropagation(); 
                        if (user) {
                          toggle({ id: product.id, image: product.image, name: product.name, category: product.category, price: product.salePrice || product.price, originalPrice: product.originalPrice, discount: product.label, rating: 4.5 });
                        } else {
                          navigate('/login');
                        }
                      }}
                      aria-label="Toggle wishlist"
                    >
                      <Heart className={`w-4 h-4 ${isInWishlist({ id: product.id, image: product.image }) ? 'fill-current' : ''}`} strokeWidth={isInWishlist({ id: product.id, image: product.image }) ? 0 : 2} />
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


