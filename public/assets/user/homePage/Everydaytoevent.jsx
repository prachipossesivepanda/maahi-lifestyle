import React, { useState, useEffect, useMemo } from "react";
import { Heart, X } from "lucide-react";
import { everydayProducts } from "./data";
import vector15 from "../../assets/vectors/Vector 15.svg";
import vector16 from "../../assets/vectors/Vector 16.svg";
import vector17 from "../../assets/vectors/Vector 17.svg";
import vector23 from "../../assets/vectors/Vector 23.svg";
import { useWishlist } from "../../context/WishlistContext.jsx";
import { useNavigate } from "react-router-dom";

const SectionEveryday = () => {
  const { isInWishlist, toggle } = useWishlist();
  const navigate = useNavigate();
  const [showImageCarousel, setShowImageCarousel] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Auto-advance carousel when it's open
  useEffect(() => {
    if (showImageCarousel && selectedProduct) {
      const timer = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % 4); // 4 copies of the same image
      }, 2000); // Change image every 2 seconds
      return () => clearInterval(timer);
    }
  }, [showImageCarousel, selectedProduct]);

  const handleCardClick = (item) => {
    setSelectedProduct(item);
    setShowImageCarousel(true);
    setCurrentImageIndex(0);
  };

  const closeCarousel = () => {
    setShowImageCarousel(false);
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };
  return (
    <section className="relative py-24 bg-gradient-to-br from-[#fffaf5] to-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <img src={vector15} alt="" className="absolute -top-16 left-0 w-72 rotate-6" />
        <img src={vector16} alt="" className="absolute top-6 right-10 w-96" />
        <img src={vector17} alt="" className="absolute -bottom-24 right-1/4 w-80 -rotate-6" />
        <img src={vector23} alt="" className="absolute -left-24 bottom-0 w-96" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-10">
          <div className="flex items-start justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-serif text-gray-900">Every day to Event wear</h2>
              <p className="mt-3 text-gray-600 max-w-3xl">From daily essentials to statement pieces, Maahi brings you styles for every moment and occasion</p>
            </div>
            <button className="px-6 py-2 border border-gray-800 rounded bg-white text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] hover:bg-gray-900 hover:text-white transition-all duration-300">VIEW ALL</button>
          </div>

          <div className="mt-8 h-[46px] w-full flex items-center gap-10 px-[96px] text-gray-800">
            <button className="relative pb-2 text-sm md:text-base text-gray-700 hover:text-gray-900 hover:border-b-2 hover:border-[#e6a580] transition-colors">Casual Wears</button>
            <button className="relative pb-2 text-sm md:text-base font-semibold border-b-[3px] border-[#e6a580]">Party Wear Sarees</button>
            <button className="relative pb-2 text-sm md:text-base text-gray-700 hover:text-gray-900 hover:border-b-2 hover:border-[#e6a580] transition-colors">Wedding Lehengas</button>
            <button className="relative pb-2 text-sm md:text-base text-gray-700 hover:text-gray-900 hover:border-b-2 hover:border-[#e6a580] transition-colors">Festive Kurtis</button>
            <button className="relative pb-2 text-sm md:text-base text-gray-700 hover:text-gray-900 hover:border-b-2 hover:border-[#e6a580] transition-colors">Date Nights</button>
          </div>
        </div>

        {/* Horizontal scroller */}
        {(() => {
          const extended = Array.from({ length: 3 }).flatMap((_, i) =>
            everydayProducts.map((p) => ({ ...p, __dup: i }))
          );
          return (
            <div className="-mx-6 px-6">
              <div className="flex gap-8 lg:gap-10 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
                {extended.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.__dup}-${idx}`}
                    className="group cursor-pointer w-[260px] md:w-[300px] lg:w-[340px] shrink-0 snap-start"
                    onClick={() => handleCardClick(item)}
                  >
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-50">
                      <img src={item.image} alt={`event-${idx + 1}`} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      <div className="absolute top-3 left-3 bg-black text-white text-[11px] px-3 py-1 rounded">ON SALE</div>
                      <button
                        className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
                          isInWishlist({ id: item.id, image: item.image })
                            ? 'bg-red-500 text-white'
                            : 'bg-white/80 text-gray-700 hover:bg-white hover:text-red-500'
                        }`}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle({ id: item.id, image: item.image, name: item.name, category: '', price: item.salePrice || item.price, originalPrice: item.originalPrice, discount: 'ON SALE', rating: 4.5 }); navigate('/wishlist'); }}
                        aria-label="Toggle wishlist"
                      >
                        <Heart className={`w-4 h-4 ${isInWishlist({ id: item.id, image: item.image }) ? 'fill-current' : ''}`} strokeWidth={isInWishlist({ id: item.id, image: item.image }) ? 0 : 2} />
                      </button>
                    </div>
                    <div className="text-center mt-3">
                      <h3 className="text-sm md:text-base font-medium text-gray-900">{item.name}</h3>
                      <div className="text-gray-500 text-xs line-through">{item.originalPrice}</div>
                      <div className="text-gray-900 font-semibold">{item.salePrice}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}
      </div>

      {/* Image Carousel Modal */}
      {showImageCarousel && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="relative max-w-4xl max-h-[90vh] w-full mx-4">
            {/* Close Button */}
            <button
              onClick={closeCarousel}
              className="absolute top-4 right-4 z-10 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all duration-200"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Carousel Container */}
            <div className="relative w-full h-[80vh] overflow-hidden rounded-lg">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                    index === currentImageIndex 
                      ? "opacity-100 scale-100" 
                      : "opacity-0 scale-95"
                  }`}
                >
                  <img
                    src={selectedProduct.image}
                    alt={`${selectedProduct.name} - View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {[0, 1, 2, 3].map((index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? 'bg-white scale-125' 
                        : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                    }`}
                  />
                ))}
              </div>

              {/* Product Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6">
                <h3 className="text-white text-xl font-semibold mb-2">{selectedProduct.name}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-white text-lg font-bold">{selectedProduct.salePrice || selectedProduct.price}</span>
                  {selectedProduct.originalPrice && (
                    <span className="text-white text-sm line-through opacity-75">
                      {selectedProduct.originalPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SectionEveryday;


