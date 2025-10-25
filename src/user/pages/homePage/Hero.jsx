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
      <AnimatePresence mode="popLayout">
        <motion.img
          key={slides[currentSlide]?.id || currentSlide}
          src={slides[currentSlide]?.image || maahiBg}
          alt={slides[currentSlide]?.bannerName || `Banner ${currentSlide + 1}`}
          className="w-full h-auto object-cover absolute inset-0"
          style={{ minHeight: '100vh' }}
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

      {/* Promotional Banner Overlay - Single Row Layout */}
      <div className="absolute bottom-8 left-8 right-8 z-10">
        <div className="flex items-center justify-between">
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="text-sm lg:text-m font-light text-white mb-2">
              Celebrate Every
            </h2>
            <div className="text-3xl lg:text-4xl font-bold mb-4">
              <span className="text-white">#</span>
              <span className="text-orange-400">shades</span>
              <span className="text-white">of</span>
              <span className="text-orange-400">you</span>
            </div>
            <p className="text-white/90 text-lg lg:text-xl font-light max-w-2xl leading-relaxed">
              Discover timeless elegance crafted for the modern Indian woman. From festive celebrations to everyday confidence.
            </p>
          </div>
          
          {/* Right Navigation */}
          {slides.length > 1 && (
            <div className="flex items-center space-x-1 ml-8">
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
        </div>
      </div>
    </section>
  );
};

export default Hero;
