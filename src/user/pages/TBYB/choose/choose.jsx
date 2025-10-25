import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeftLong } from "react-icons/fa6";
import Layout from '../../../commonComponents/Layout';
import Generate from '../generate/generate';

// Import assets
import girl1 from '../assets/images/girl11.svg';
import girl2 from '../assets/images/girl2 (2).svg';
import girl3 from '../assets/images/girl3.svg';
import tbybmen from '../assets/images/tbybmen.png';
import tick from "../assets/images/tick.svg";
import cross from "../assets/images/cross.svg";
import button from "../assets/images/Buttons.svg";

const Choose = ({ onBack }) => {
  const [showGenerate, setShowGenerate] = useState(false);
  const navigate = useNavigate();

  // If generate component should be shown
  if (showGenerate) {
    return <Generate onBack={() => setShowGenerate(false)} />;
  }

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
                  8/10 Free Trials Left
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

                {/* Style Guidelines */}
                <div className="mb-4">
                  <h4 className="font-bold text-gray-900 text-xs sm:text-sm lg:text-base mb-2">
                    Style Guidelines
                  </h4>
                  <ul className="text-xs text-gray-700 font-medium space-y-1.5">
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-1.5">•</span>
                      Choose outfits that match your personal style
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-1.5">•</span>
                      Consider the occasion and setting
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-1.5">•</span>
                      Mix and match different pieces creatively
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-1.5">•</span>
                      Pay attention to color coordination
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-1.5">•</span>
                      Select accessories that complement the look
                    </li>
                  </ul>
                </div>

                {/* Style Examples */}
                <div className="space-y-3">
                  <h5 className="text-xs font-semibold text-gray-900">Examples</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Casual Look */}
                    <div className="text-center">
                      <div className="w-full h-16 sm:h-20 lg:h-24 overflow-hidden mb-1">
                        <img
                          src={girl2}
                          alt="Casual Look"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex justify-center">
                        <img src={cross} alt="Cross" className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Formal Look */}
                    <div className="text-center">
                      <div className="w-full h-16 sm:h-20 lg:h-24 overflow-hidden mb-1">
                        <img
                          src={girl3}
                          alt="Formal Look"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex justify-center">
                        <img src={tick} alt="Tick" className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel - Image Upload Area */}
            <div className="lg:col-span-3">
              <div className="bg-white border-2 border-dashed border-gray-300 p-4 sm:p-6 lg:p-8 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px] flex flex-col items-center justify-center relative">
                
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
                  <button
                    onClick={() => setShowGenerate(true)}
                    className="bg-black text-white px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm lg:text-base font-medium hover:bg-gray-800 transition-colors duration-200 mb-3"
                  >
                    GENERATE LOOK
                  </button>
                  
                  <p className="text-gray-500 text-xs sm:text-sm">
                    or drop image here
                  </p>
                </div>

                {/* Refresh Icon */}
                <button className="absolute top-2 right-2 p-2 hover:bg-gray-100 transition-colors duration-200 z-10">
                  <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Choose;