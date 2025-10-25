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

                {/* Do You Know Section */}
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <img src={bulb} alt="Bulb" className="w-4 h-4" />
                    <h4 className="font-bold text-gray-900 text-xs sm:text-sm lg:text-base ml-1">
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