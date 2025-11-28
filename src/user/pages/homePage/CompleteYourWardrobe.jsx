import React from "react";
import completeurWardrobe from "../../../../public/assets/user/homePage/completeurWardrobe.png";
import { useNavigate } from "react-router-dom";

const CompleteWardrobe = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative w-full min-h-[300px] sm:min-h-[350px] md:min-h-[400px] h-auto lg:h-[400px]">
      <div className="relative w-full h-full overflow-hidden">
        {/* Background Image */}
        <img 
          src={completeurWardrobe} 
          alt="Complete your Wardrobe - Indian Wear Collection" 
          className="w-full h-full object-cover object-center"
          style={{ minHeight: '300px' }}
        />
        
        {/* Dark Overlay on Left Side */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        
        {/* Text Overlay - positioned on the darker left side */}
        <div className="absolute inset-0 flex items-center py-8 sm:py-12 md:py-0">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 w-full">
            <div className="max-w-lg">
              {/* Main Title - Large elegant serif font */}
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-white mb-3 sm:mb-4 md:mb-6 leading-tight font-medium">
                Complete your Wardrobe
              </h2>
              
              {/* Subtitle - Smaller sans-serif */}
              <p className="text-xs sm:text-sm md:text-base lg:text-lg text-white/80 mb-4 sm:mb-5 md:mb-6 lg:mb-8 leading-relaxed font-light">
                Discover our full collection of elegant Indian wear at <span className="font-bold text-white">50% OFF</span>
              </p>
              
              {/* CTA Button - Black button with white text */}
              <button 
                onClick={() => navigate('/view-all')}
                className="bg-black text-white px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 md:py-3 rounded-none text-[10px] sm:text-xs md:text-sm lg:text-base font-medium hover:bg-gray-800 transition-colors duration-300 w-auto"
              >
                VIEW ALL PRODUCTS
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompleteWardrobe;
