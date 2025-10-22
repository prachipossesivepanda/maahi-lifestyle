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
      <section className="relative w-full min-h-screen bg-gray-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading banners...</p>
        </div>
      </section>
    );
  }

  // Error state is handled silently with fallback banners

  // Don't render if no slides
  if (!slides || slides.length === 0) {
    return (
      <section className="relative w-full min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">No banners available</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full min-h-screen">
      <AnimatePresence mode="wait">
        <motion.img
          key={slides[currentSlide]?.id || currentSlide}
          src={slides[currentSlide]?.image || maahiBg}
          alt={slides[currentSlide]?.bannerName || `Banner ${currentSlide + 1}`}
          className="w-full h-auto object-cover"
          style={{ minHeight: '100vh' }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          onError={(e) => {
            console.error('❌ Image failed to load:', e.target.src);
            e.target.src = maahiBg; // Fallback to default image
          }}
        />
      </AnimatePresence>

      {/* Promotional Banner Overlay */}
      <div className="absolute bottom-8 left-8 right-8 z-10">
        <div className="p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Left Content */}
            <div className="flex-1">
              <h2 className="text-sm lg:text-m font-bold text-white mb-2">
                Celebrate Every
              </h2>
              <div className="text-3xl lg:text-4xl font-bold mb-4">
                <span className="text-orange-400">#shades</span>
                <span className="text-white">ofyou</span>
              </div>
              <p className="text-white/90 text-lg lg:text-xl max-w-2xl leading-relaxed">
                Discover timeless elegance crafted for the modern Indian woman. From festive celebrations to everyday confidence.
              </p>
            </div>
            
            {/* Right CTA Button */}
           
          </div>
        </div>
      </div>

      {/* Slide indicators - Horizontal style */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-1 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`transition-all duration-300 ${
                index === currentSlide 
                  ? 'w-8 h-1 bg-white' 
                  : 'w-4 h-1 bg-white/50 hover:bg-white/75'
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;
