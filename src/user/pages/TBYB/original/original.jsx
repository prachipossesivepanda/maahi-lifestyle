import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from "react-icons/fa6";
import Layout from '../../../commonComponents/Layout';

// Import assets
import girl1 from '../assets/images/curl1.svg';
import button from "../assets/images/Buttons.svg";
import { FaStar, FaSyncAlt, FaShareAlt } from 'react-icons/fa';

const Original = ({ onBack }) => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div className="w-full min-h-screen bg-gray-50 pt-20">
        {/* Main Container */}
        <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
          
          {/* Header Section */}
          <div className="mb-4 sm:mb-6 lg:mb-8">
            <div className="flex items-center justify-between">
              {/* Back Button & Title */}
              <div className="flex items-center space-x-2 sm:space-x-3">
                <button 
                  onClick={() => navigate(-1)}
                  className="p-1.5 sm:p-2 hover:bg-gray-100 transition-colors duration-200"
                >
                  <FaArrowLeftLong className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                </button>
                <h1 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">
                  Try Before You Buy
                </h1>
              </div>
              
              {/* Trial Counter */}
              <div className="flex items-center space-x-1.5">
                <span className="text-amber-600 text-xs sm:text-sm font-medium">
                  7/10 Free Trials Left
                </span>
                <button className="p-1 hover:bg-gray-100 transition-colors duration-200">
                  <img src={button} alt="Info" className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">
            
            {/* Left Panel - Product Info */}
            <div className="lg:col-span-1">
              <div className="bg-[#fff4ec] p-3 sm:p-4 lg:p-6 h-fit">
                
                {/* Product Details */}
                <div className="mb-4">
                  <div className="flex items-start space-x-2 sm:space-x-3 mb-3">
                    <img
                      src={girl1}
                      alt="The Sanganer Set"
                      className="w-10 h-12 sm:w-12 sm:h-14 lg:w-14 lg:h-16 object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 mb-1">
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

                {/* Tryout For Moments */}
                <div className="mb-4">
                  <h4 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 mb-2 flex items-center">
                    <FaStar className="w-4 h-4 text-amber-500 mr-1" />
                    Tryout For Moments
                  </h4>
                  <p className="text-xs text-gray-700 mb-2">
                    Tryout this outfit for your different special moments.
                  </p>

                  <div className="flex justify-start mb-2">
                    <button className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-medium hover:bg-amber-700 transition-colors">
                      View Original
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-start">
                      <button
                        onClick={() => navigate('/tbyb/creative')}
                        className="inline-flex items-center px-2 py-1 bg-white border-2 border-[#D2691E] text-gray-700 text-xs hover:bg-gray-50 transition-colors rounded-full"
                      >
                        <span className="mr-1">💼</span>
                        The Creative Workday
                      </button>
                    </div>

                    <div className="flex justify-start">
                      <button
                        onClick={() => navigate('/tbyb/escape')}
                        className="inline-flex items-center px-2 py-1 bg-white border-2 border-[#D2691E] text-gray-700 text-xs hover:bg-gray-50 transition-colors rounded-full"
                      >
                        <span className="mr-1">🌊</span>
                        The Escape
                      </button>
                    </div>

                    <div className="flex justify-start">
                      <button
                        onClick={() => navigate('/tbyb/after-hours')}
                        className="inline-flex items-center px-2 py-1 bg-white border-2 border-[#D2691E] text-gray-700 text-xs hover:bg-gray-50 transition-colors rounded-full"
                      >
                        <span className="mr-1">💅</span>
                        The After Hours
                      </button>
                    </div>

                    <div className="flex justify-start">
                      <button
                        onClick={() => navigate('/tbyb/unwind')}
                        className="inline-flex items-center px-2 py-1 bg-white border-2 border-[#D2691E] text-gray-700 text-xs hover:bg-gray-50 transition-colors rounded-full"
                      >
                        <span className="mr-1">😎</span>
                        The Unwind
                      </button>
                    </div>

                    <div className="flex justify-start">
                      <button
                        onClick={() => navigate('/tbyb/celebration')}
                        className="inline-flex items-center px-2 py-1 bg-white border-2 border-[#D2691E] text-gray-700 text-xs hover:bg-gray-50 transition-colors rounded-full"
                      >
                        <span className="mr-1">🪔</span>
                        The Gentle Celebration
                      </button>
                    </div>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="w-full">
                  <button className="w-full bg-[#696969] text-white px-6 py-2 text-sm hover:bg-gray-900 transition-colors">
                    GENERATE
                  </button>
                </div>
              </div>
            </div>

            {/* Right Panel - Image Display */}
            <div className="lg:col-span-3">
              <div className="bg-white border-2 border-dashed border-gray-300 p-4 sm:p-6 lg:p-8 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px] flex flex-col items-center justify-center relative">
                
                {/* Background Image */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <img 
                    src={girl1} 
                    alt="Model wearing The Sanganer Set" 
                    className="w-full h-full max-w-full max-h-full object-contain opacity-70"
                  />
                  <div className="absolute inset-0 bg-white opacity-20"></div>
                </div>
                
                {/* Content Overlay */}
               

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2 z-10">
                  <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
                    <FaSyncAlt className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
                    <FaShareAlt className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Original;