import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from "react-icons/fa6";
import Layout from '../../../commonComponents/Layout';
import Odd from '../odd/odd';

// Import assets
import girl1 from '../assets/images/girl11.svg';
import tbybmen from '../assets/images/tbybmen.png';
import nano from "../assets/images/nanologo.svg";
import bulb from "../assets/images/bulb.svg";
import button from "../assets/images/Buttons.svg";

const Generate = ({ onBack }) => {
  const navigate = useNavigate();
  const [showOdd, setShowOdd] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOdd(true);
    }, 3000); // show Odd after 3s
    return () => clearTimeout(timer);
  }, []);

  return (
    <Layout>
      <div className="w-full min-h-screen bg-white pt-16 sm:pt-20 pb-20 lg:pb-0">
        {/* Main Container */}
        <div className="max-w-6xl mx-auto px-4 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
          
          {/* Header Section */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex items-center justify-between">
              {/* Back Button & Title */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <button 
                  onClick={() => navigate(-1)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 transition-colors duration-200 rounded"
                >
                  <FaArrowLeftLong className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                </button>
                <h1 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900">
                  <span className="lg:hidden">Trial Room</span>
                  <span className="hidden lg:inline">Try Before You Buy</span>
                </h1>
              </div>
              
              {/* Trial Counter */}
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="text-amber-600 text-xs sm:text-sm font-medium whitespace-nowrap">
                  7/10 Free Trials Left
                </span>
                <button className="p-1 hover:bg-gray-100 transition-colors duration-200 rounded flex-shrink-0">
                  <img src={button} alt="Info" className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Stacked vertically */}
          <div className="flex flex-col lg:hidden space-y-4">
            
            {/* Main Image Display Area - Mobile */}
            <div className="border-2 border-dashed border-gray-600 p-4 sm:p-5 md:p-6 min-h-[450px] sm:min-h-[500px] md:min-h-[550px] flex items-center justify-center relative  ">
              
              {/* Model Image - Full Body, Centered */}
              <div className="w-full h-full flex items-center justify-center py-4">
                <img 
                  src={tbybmen} 
                  alt="Model standing in white t-shirt and yellow pants" 
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
              
              {/* Generating Indicator - Mobile (Top) */}
              {!showOdd && (
                <div className="absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 z-10">
                  <div className="flex items-center space-x-1.5 sm:space-x-2 bg-white/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-md">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-600 rounded-full animate-pulse"></div>
                    <span className="text-amber-600 text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider whitespace-nowrap">
                      GENERATING...
                    </span>
                  </div>
                </div>
              )}

              {/* Nano Logo - Mobile (Centered when generating) */}
              {!showOdd && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <img src={nano} alt="Nano logo" className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto opacity-90" />
                </div>
              )}

              {/* Odd Overlay (appears on top) */}
              {showOdd && (
                <div className="absolute inset-0 flex items-center justify-center z-20 bg-gray-100 rounded-lg">
                  <div className="w-full h-full flex items-center justify-center">
                    <Odd 
                      onBack={() => setShowOdd(false)} 
                      onComplete={() => {
                        setShowOdd(false);
                        navigate('/tbyb/original');
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Product Info Section - Mobile */}
            <div className="bg-[#fff4ec] p-4 sm:p-6 rounded-lg">
              <div className="flex items-start space-x-3 mb-4">
                <img
                  src={girl1}
                  alt="The Sanganer Set"
                  className="w-16 h-20 sm:w-20 sm:h-24 object-cover flex-shrink-0 rounded"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    The Sanganer Set
                  </h3>
                  <a
                    href="#"
                    className="text-amber-600 text-sm font-medium underline hover:text-amber-700 transition-colors"
                  >
                    View Product →
                  </a>
                </div>
              </div>

              {/* Do You Know Section - Mobile */}
              <div className="pt-4 border-t border-orange-200/50">
                <div className="flex items-center mb-2">
                  <img src={bulb} alt="Bulb" className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                  <h4 className="font-bold text-gray-900 text-sm sm:text-base ml-2">
                    Do You Know?
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-black font-medium leading-relaxed">
                  The cotton for our bestselling kurtas travels over 1,500 miles from the farm to our workshop before it's cut.
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Layout - Grid */}
          <div className="hidden lg:grid lg:grid-cols-4 gap-6">
            
            {/* Left Panel - Product Info */}
            <div className="lg:col-span-1">
              <div className="bg-[#fff4ec] p-6 h-fit rounded-lg">
                
                {/* Product Details */}
                <div className="mb-4">
                  <div className="flex items-start space-x-3 mb-3">
                    <img
                      src={girl1}
                      alt="The Sanganer Set"
                      className="w-14 h-16 object-cover flex-shrink-0 rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 mb-1">
                        The Sanganer Set
                      </h3>
                      <a
                        href="#"
                        className="text-amber-600 text-xs font-medium underline hover:text-amber-700 transition-colors"
                      >
                        View Product →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Do You Know Section */}
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <img src={bulb} alt="Bulb" className="w-4 h-4" />
                    <h4 className="font-bold text-gray-900 text-base ml-1">
                      Do You Know?
                    </h4>
                  </div>
                  <p className="text-xs text-black font-medium leading-tight">
                    The cotton for our bestselling kurtas travels over 1,500 miles from the farm to our workshop before it's cut.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Panel - Generating Area */}
            <div className="lg:col-span-3">
              {/* Generating Text Above Dashed Area */}
              <div className="mb-4 text-center">
                <span className="text-amber-600 text-lg font-semibold uppercase tracking-wider">
                  GENERATING...
                </span>
              </div>
              
              <div className="bg-white border-2 border-dashed border-gray-300 p-8 min-h-[400px] flex flex-col items-center justify-center relative rounded-lg">
                
                {/* Background Image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img 
                    src={tbybmen} 
                    alt="Model" 
                    className="w-full h-full max-w-full max-h-full object-contain opacity-70"
                  />
                  <div className="absolute inset-0 bg-white opacity-20"></div>
                </div>
                
                {/* Content Overlay */}
                <div className="relative z-10 text-center">
                  <div className="mb-4">
                    <img src={nano} alt="Nano logo" className="w-12 mx-auto" />
                  </div>
                </div>

                {/* Odd Overlay (appears on top) */}
                {showOdd && (
                  <div className="absolute inset-0 flex items-center justify-center animate-fadeIn z-20">
                    <div className="w-full h-full flex items-center justify-center">
                      <Odd 
                        onBack={() => setShowOdd(false)} 
                        onComplete={() => {
                          setShowOdd(false);
                          navigate('/tbyb/original');
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Generate;