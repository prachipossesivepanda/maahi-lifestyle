import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import maahiBg from "../../../../public/assets/user/homePage/MAAHI-bg.jpg";
import { bannerApi } from "../../services/headerApi";

const Hero = () => {
  const [slides, setSlides] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch banners from API
  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('🏠 Fetching home page banners...');
        const response = await bannerApi.getAllBanners();
        console.log('📦 Received banners response:', response);
        
        // Handle different response structures (following the same pattern as other pages)
        let banners = null;
        if (response && response.data && Array.isArray(response.data)) {
          banners = response.data;
        } else if (response && Array.isArray(response)) {
          banners = response;
        } else if (response && response.banners && Array.isArray(response.banners)) {
          banners = response.banners;
        }
        
        if (banners && banners.length > 0) {
          console.log(`📦 Processing ${banners.length} banners from API`);
          const bannerSlides = banners.map((banner, index) => ({
            id: banner._id || index + 1,
            image: banner.bannerImageUrl || banner.image,
            bannerName: banner.bannerName || `Banner ${index + 1}`
          }));
          
          console.log('✅ Processed banner slides:', bannerSlides);
          setSlides(bannerSlides);
        } else {
          console.log('⚠️ No banners found in response, using fallback');
          setSlides([{ id: 1, image: maahiBg, bannerName: 'Default Banner' }]);
        }
      } catch (error) {
        console.log('🔄 Backend unavailable, using fallback static banners');
        setError(null); // Don't show error to user, just use fallback
        // Fallback to static banners
        const fallbackSlides = [
          { id: 1, image: maahiBg, bannerName: 'MAAHI Lifestyle Banner 1' },
          { id: 2, image: maahiBg, bannerName: 'MAAHI Lifestyle Banner 2' },
          { id: 3, image: maahiBg, bannerName: 'MAAHI Lifestyle Banner 3' }
        ];
        setSlides(fallbackSlides);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Auto-advance slides
  useEffect(() => {
    if (slides.length <= 1) return; // Don't auto-advance if only one slide
    
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Show loading state
  if (loading) {
    return (
      <section className="relative w-full min-h-screen sm:min-h-[600px] md:min-h-[700px] lg:min-h-screen bg-gray-200 flex items-center justify-center">
        <div className="text-center px-4">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-orange-500 mx-auto mb-3 sm:mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Loading banners...</p>
        </div>
      </section>
    );
  }

  // Error state is handled silently with fallback banners

  // Don't render if no slides
  if (!slides || slides.length === 0) {
    return (
      <section className="relative w-full min-h-screen sm:min-h-[600px] md:min-h-[700px] lg:min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center px-4">
          <p className="text-gray-600 text-sm sm:text-base">No banners available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen sm:min-h-[600px] md:min-h-[700px] lg:min-h-screen">
      <AnimatePresence mode="popLayout">
        <motion.img
          key={slides[currentSlide]?.id || currentSlide}
          src={slides[currentSlide]?.image || maahiBg}
          alt={slides[currentSlide]?.bannerName || `Banner ${currentSlide + 1}`}
          className="w-full h-auto object-cover absolute inset-0"
          style={{ minHeight: '100vh', objectPosition: 'center' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          onError={(e) => {
            console.error('❌ Image failed to load:', e.target.src);
            e.target.src = maahiBg; // Fallback to default image
          }}
        />
      </AnimatePresence>
      
      {/* Dark overlay to make images darker */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Promotional Banner Overlay - Responsive Layout */}
      <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 md:bottom-8 md:left-8 md:right-8 z-10">
        <div className="flex flex-col sm:flex-row sm:items-end lg:items-center sm:justify-between gap-4 sm:gap-6 md:gap-8">
          {/* Left Content */}
          <div className="flex-1 w-full sm:w-auto">
            <h2 className="text-xs sm:text-sm md:text-base lg:text-lg font-light text-white mb-1 sm:mb-2">
              Celebrate Every
            </h2>
            <div className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl font-bold mb-2 sm:mb-3 md:mb-4">
              <span className="text-white">#</span>
              <span className="text-orange-400">shades</span>
              <span className="text-white">of</span>
              <span className="text-orange-400">you</span>
            </div>
            <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl font-light max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl leading-relaxed">
              Discover timeless elegance crafted for the modern Indian woman. From festive celebrations to everyday confidence.
            </p>
          </div>
          
          {/* Right Navigation */}
          {slides.length > 1 && (
            <div className="flex items-center justify-center sm:justify-end space-x-1 sm:space-x-1.5 md:space-x-2 sm:ml-4 md:ml-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`transition-all duration-300 ${
                    index === currentSlide 
                      ? 'w-6 h-0.5 sm:w-8 sm:h-1 bg-white' 
                      : 'w-3 h-0.5 sm:w-4 sm:h-1 bg-white/50 hover:bg-white/75'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Hero;
