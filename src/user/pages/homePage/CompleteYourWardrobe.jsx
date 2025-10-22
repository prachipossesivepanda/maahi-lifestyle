import React from "react";
import completeurWardrobe from "../../../../public/assets/user/homePage/completeurWardrobe.png";
import { useNavigate } from "react-router-dom";

const CompleteWardrobe = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative w-full min-h-[400px] h-auto lg:h-[400px]">
      <div className="relative w-full h-full overflow-hidden">
        {/* Background Image */}
        <img 
          src={completeurWardrobe} 
          alt="Complete your Wardrobe - Indian Wear Collection" 
          className="w-full h-full object-cover"
        />
        
        {/* Dark Overlay on Left Side */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        
        {/* Text Overlay - positioned on the darker left side */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 sm:px-12">
            <div className="max-w-lg">
              {/* Main Title - Large elegant serif font */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4 sm:mb-6 leading-tight font-medium whitespace-nowrap">
                Complete your Wardrobe
              </h2>
              
              {/* Subtitle - Smaller sans-serif */}
              <p className="text-sm sm:text-base md:text-lg text-white/80 mb-6 sm:mb-8 leading-relaxed font-light whitespace-nowrap">
                Discover our full collection of elegant Indian wear at <span className="font-bold text-white">50% OFF</span>
              </p>
              
              {/* CTA Button - Black button with white text */}
              <button 
                onClick={() => navigate('/view-all')}
                className="bg-black text-white px-6 py-3 rounded-none text-sm font-medium hover:bg-gray-800 transition-colors duration-300"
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
