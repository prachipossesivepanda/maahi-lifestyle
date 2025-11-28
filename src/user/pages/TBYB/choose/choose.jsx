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
              
              {/* Refresh Icon & Trial Counter */}
              <div className="flex items-center space-x-2">
                {/* Refresh Icon - Mobile */}
                {/* <button className="lg:hidden p-2 hover:bg-gray-100 transition-colors duration-200 rounded-full">
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button> */}
                
                {/* Trial Counter - Hidden on very small screens */}
                <div className="hidden sm:flex items-center space-x-1.5">
                  <span className="text-amber-600 text-xs sm:text-sm font-medium">
                    8/10 Free Trials Left
                  </span>
                  <button className="p-1 hover:bg-gray-100 transition-colors duration-200 rounded">
                    <img src={button} alt="Info" className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Stacked vertically */}
          <div className="flex flex-col lg:hidden space-y-4">
            
            {/* Main Image Display Area - Mobile */}
            <div className=" border-2 border-dashed border-gray-600  p-4 sm:p-5 md:p-6 min-h-[450px] sm:min-h-[500px] md:min-h-[550px] flex items-center justify-center relative">
              
              {/* Model Image - Full Body, Centered */}
              <div className="w-full h-full flex items-center justify-center py-4">
                <img 
                  src={tbybmen} 
                  alt="Model standing in white t-shirt and yellow pants" 
                  className="max-w-full max-h-full w-auto h-auto object-contain"
                />
              </div>
              
              {/* Refresh Icon - Top Right Corner */}
              <button 
                className="absolute top-2 right-2 sm:top-3 sm:right-3 p-1.5 sm:p-2 bg-white rounded-full shadow-md hover:bg-gray-50 active:bg-gray-100 transition-colors duration-200 z-10 border border-gray-200 flex items-center justify-center"
                aria-label="Refresh image"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>

            {/* Combined Product Info & Guidelines Section - Mobile */}
            <div className="bg-[#fff4ec] p-4 sm:p-6 rounded-lg">
              {/* Product Info */}
              <div className="flex items-start space-x-3 mb-4 sm:mb-5 pb-4 sm:pb-5 border-b border-orange-200/50">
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

              {/* Do's & Don'ts Section */}
              <div>
                <h4 className="font-bold text-gray-900 text-base sm:text-lg mb-3 sm:mb-4">
                  Do's & Don'ts
                </h4>
                <ul className="text-sm sm:text-base text-gray-700 font-medium space-y-2 sm:space-y-2.5">
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2 flex-shrink-0">•</span>
                    <span>Use a well-lit environment for best accuracy.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2 flex-shrink-0">•</span>
                    <span>Wear form-fitting clothes for an accurate try-on experience.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2 flex-shrink-0">•</span>
                    <span>Upload full-body images for better results.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2 flex-shrink-0">•</span>
                    <span>Select a model with a similar body type if unsure about using your own image.</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-amber-500 mr-2 flex-shrink-0">•</span>
                    <span>Ensure your camera is stable for real-time try-on.</span>
                  </li>
                </ul>

                {/* Example Images - Mobile */}
                <div className="mt-6">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    {/* Wrong Example */}
                    <div className="text-center">
                      <div className="w-full h-32 sm:h-40 overflow-hidden mb-2 rounded">
                        <img
                          src={girl2}
                          alt="Incorrect example"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex justify-center">
                        <img src={cross} alt="Cross" className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Correct Example */}
                    <div className="text-center">
                      <div className="w-full h-32 sm:h-40 overflow-hidden mb-2 rounded">
                        <img
                          src={girl3}
                          alt="Correct example"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex justify-center">
                        <img src={tick} alt="Tick" className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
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

                {/* Style Guidelines */}
                <div className="mb-4">
                  <h4 className="font-bold text-gray-900 text-base mb-2">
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
                      <div className="w-full h-24 overflow-hidden mb-1 rounded">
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
                      <div className="w-full h-24 overflow-hidden mb-1 rounded">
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
                  <button
                    onClick={() => setShowGenerate(true)}
                    className="bg-black text-white px-6 py-3 text-base font-medium hover:bg-gray-800 transition-colors duration-200 mb-3 rounded"
                  >
                    GENERATE LOOK
                  </button>
                  
                  <p className="text-gray-500 text-sm">
                    or drop image here
                  </p>
                </div>

                {/* Refresh Icon */}
                <button className="absolute top-2 right-2 p-2 hover:bg-gray-100 transition-colors duration-200 z-10 rounded-full">
                  <svg className="w-4 h-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Fixed Bottom Bar - Mobile Only */}
        <div className="fixed bottom-0 left-0 right-0 lg:hidden z-50">
          <button
            onClick={() => setShowGenerate(true)}
            className="w-full bg-orange-500 text-white py-4 text-base font-semibold uppercase tracking-wide  hover:bg-orange-600 transition-colors"
          >
            GENERATE LOOK
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default Choose;