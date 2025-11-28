import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import girl1 from '../assets/images/sea.svg';
import Layout from '../../../commonComponents/Layout';
import {
  FaArrowLeft,
  FaInfoCircle,
  FaStar,
  FaSyncAlt,
  FaShareAlt,
} from 'react-icons/fa';

const Escape = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get current route

  // Determine which button is active based on the current route
  const isActive = (path) => location.pathname === path;

  const moments = [
    { name: "The Creative Workday", icon: "💼", path: "/tbyb/creative" },
    { name: "The Escape", icon: "🌊", path: "/tbyb/escape" },
    { name: "The After Hours", icon: "💅", path: "/tbyb/after-hours" },
    { name: "The Unwind", icon: "😎", path: "/tbyb/unwind" },
    { name: "The Gentle Celebration", icon: "🪔", path: "/tbyb/celebration" },
  ];

  return (
    <Layout>
      <div className="w-full min-h-screen flex flex-col bg-white px-3 sm:px-4 md:px-6 lg:px-8 xl:px-10 2xl:px-12 pb-20 lg:pb-4 sm:pb-6 pt-16 sm:pt-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 sm:mb-6 px-2 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={() => {
                console.log('Back button clicked, navigating to /tbyb/original');
                navigate('/tbyb/original');
              }}
              className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <FaArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>
            <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900">
              <span className="lg:hidden">Trial Room</span>
              <span className="hidden lg:inline">Try Before You Buy</span>
            </h1>
          </div>
          <div className="flex items-center space-x-1.5 sm:space-x-2">
            <span className="text-amber-600 text-xs sm:text-sm font-medium hidden sm:inline">
              7/10 Free Trials Left
            </span>
            <FaInfoCircle className="w-4 h-4 text-gray-500" />
          </div>
        </div>

        {/* Mobile Layout - Image first, then button, then sidebar */}
        <div className="flex flex-col lg:hidden space-y-4">
          {/* Image Display Area - Mobile */}
          <div className="w-full min-h-[300px] sm:min-h-[400px] flex items-center justify-center relative border-2 border-dashed border-gray-300 rounded-lg overflow-hidden bg-gray-50">
            <img
              src={girl1}
              alt="Model wearing The Sanganer Set in beach setting"
              className="max-w-full max-h-full object-contain"
            />
            <div className="absolute top-3 right-3 flex flex-col space-y-2">
              <button
                onClick={() => console.log('Sync button clicked')}
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
              >
                <FaSyncAlt className="w-4 h-4 text-gray-600" />
              </button>
              <button
                onClick={() => console.log('Share button clicked')}
                className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
              >
                <FaShareAlt className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          {/* Generate Button - Mobile */}
          <button
            onClick={() => console.log('Generate button clicked')}
            className="w-full bg-[#696969] text-white px-6 py-4 text-base font-semibold uppercase tracking-wide hover:bg-orange-600 transition-colors"
          >
            GENERATE 
          </button>

          {/* Sidebar Content - Mobile */}
          <div className="w-full p-4 sm:p-5 bg-[#fff4ec] flex flex-col rounded-lg">
            <div>
              {/* Product Details */}
              <div className="flex items-start space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="w-16 h-20 sm:w-20 sm:h-24 bg-gray-200 overflow-hidden flex-shrink-0 rounded">
                  <img
                    src={girl1}
                    alt="The Sanganer Set"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-medium text-start text-gray-900 mb-2">
                    The Sanganer Set
                  </h3>
                  <a
                    href="#"
                    className="text-amber-600 text-sm underline text-start font-medium hover:text-amber-700 transition-colors"
                  >
                    View Product →
                  </a>
                </div>
              </div>

              {/* Tryout For Moments */}
              <div className="mb-4 sm:mb-6">
                <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3 flex items-center">
                  <FaStar className="w-5 h-5 text-amber-500 mr-2" />
                  Tryout For Moments
                </h4>
                <p className="text-sm text-gray-700 mb-3 sm:mb-4 text-start">
                  Tryout this outfit for your different special moments.
                </p>

                {/* View Original button */}
                <div className="mb-3">
                  <button
                    onClick={() => {
                      console.log('View Original clicked, navigating to /tbyb/original');
                      navigate('/tbyb/original');
                    }}
                    className={`w-full text-left bg-white text-gray-700 px-4 py-2 rounded-full border border-amber-500 text-sm font-medium hover:bg-gray-50 transition-colors ${
                      isActive('/tbyb/original') ? 'bg-amber-500 text-white border-amber-500' : ''
                    }`}
                  >
                    View Original
                  </button>
                </div>

                {/* Moment Buttons - Grid layout for mobile */}
                <div className="grid grid-cols-2 gap-2">
                  {moments.map((moment) => {
                    const active = isActive(moment.path);
                    return (
                      <button
                        key={moment.name}
                        onClick={() => {
                          console.log(`${moment.name} clicked, navigating to ${moment.path}`);
                          navigate(moment.path);
                        }}
                        className={`inline-flex items-center justify-center px-3 py-2 rounded-full text-xs sm:text-sm transition-colors ${
                          active
                            ? 'bg-amber-500 text-white hover:bg-amber-600'
                            : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="mr-1.5 text-sm">{moment.icon}</span>
                        <span className="truncate">{moment.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Layout - Sidebar left, Image right */}
        <div className="hidden lg:flex flex-row flex-1 gap-5">
          {/* Left Panel - Desktop */}
          <div className="w-1/4 xl:w-1/5 p-6 bg-[#fff4ec] flex flex-col justify-between">
            <div>
              {/* Product Details */}
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-20 bg-gray-200 overflow-hidden flex-shrink-0 rounded">
                  <img
                    src={girl1}
                    alt="The Sanganer Set"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-medium text-start text-gray-900 mb-1">
                    The Sanganer Set
                  </h3>
                  <a
                    href="#"
                    className="text-amber-600 text-sm underline text-start font-medium hover:text-amber-700 transition-colors"
                  >
                    View Product →
                  </a>
                </div>
              </div>

              {/* Tryout For Moments */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <FaStar className="w-5 h-5 text-amber-500 mr-2" />
                  Tryout For Moments
                </h4>
                <p className="text-sm text-gray-700 mb-4 text-start">
                  Tryout this outfit for your different special moments.
                </p>

                {/* View Original */}
                <div className="mb-3">
                  <button
                    onClick={() => {
                      console.log('View Original clicked, navigating to /tbyb/original');
                      navigate('/tbyb/original');
                    }}
                    className={`w-full text-left bg-white text-gray-700 px-4 py-2 rounded-full border border-amber-500 text-sm font-medium hover:bg-gray-50 transition-colors ${
                      isActive('/tbyb/original') ? 'bg-amber-500 text-white border-amber-500' : ''
                    }`}
                  >
                    View Original
                  </button>
                </div>

                {/* Moment Buttons */}
                <div className="space-y-2">
                  {moments.map((moment) => {
                    const active = isActive(moment.path);
                    return (
                      <button
                        key={moment.name}
                        onClick={() => {
                          console.log(`${moment.name} clicked, navigating to ${moment.path}`);
                          navigate(moment.path);
                        }}
                        className={`w-full text-left flex items-center px-4 py-2 rounded-full text-sm transition-colors ${
                          active
                            ? 'bg-amber-500 text-white hover:bg-amber-600'
                            : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="mr-2 flex-shrink-0">{moment.icon}</span>
                        <span className="truncate">{moment.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Generate Button - Desktop */}
            <div className="flex justify-start mt-6">
              <button
                onClick={() => console.log('Generate button clicked')}
                className="bg-[#696969] text-white px-12 py-4 text-xl hover:bg-gray-900 transition-colors"
              >
                GENERATE
              </button>
            </div>
          </div>

          {/* Right Panel - Desktop */}
          <div className="flex-1 ml-5 flex items-center justify-center relative min-h-[calc(100vh-200px)]">
            <div className="w-full h-full border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden bg-gray-50">
              <img
                src={girl1}
                alt="Model wearing The Sanganer Set in beach setting"
                className="max-w-full max-h-full object-contain"
              />
              {/* Action Icons */}
              <div className="absolute top-4 right-4 flex flex-col space-y-3">
                <button
                  onClick={() => console.log('Sync button clicked')}
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <FaSyncAlt className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => console.log('Share button clicked')}
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <FaShareAlt className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Escape;