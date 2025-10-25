import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import girl1 from '../assets/images/office.svg';
import Layout from '../../../commonComponents/Layout';
import {
  FaArrowLeft,
  FaInfoCircle,
  FaStar,
  FaSyncAlt,
  FaShareAlt,
} from 'react-icons/fa';

const Creative = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Get current route

  // Determine which button is active based on the current route
  const isActive = (path) => location.pathname === path;

  return (
    <Layout>
      <div className="w-full h-screen flex flex-col bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 pb-4 pt-16">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-2">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              console.log('Back button clicked, navigating to /tbyb/original');
              navigate('/tbyb/original');
            }}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <FaArrowLeft className="w-5 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-900">
            Try Before You Buy
          </h1>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-amber-600 text-sm font-medium">
            7/10 Free Trials Left
          </span>
          <FaInfoCircle className="w-4 h-4 text-gray-500" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-[calc(100vh-100px)]">
        {/* Left Panel */}
        <div className="w-full lg:w-1/4 p-3 sm:p-4 bg-[#fff4ec] flex flex-col justify-between rounded-lg">
          <div>
            {/* Product Details */}
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-16 h-20 bg-gray-200 overflow-hidden flex-shrink-0">
                <img
                  src={girl1}
                  alt="The Sanganer Set"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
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
              <div className="flex justify-start mb-3">
                <button
                  onClick={() => {
                    console.log('View Original clicked, navigating to /original');
                    navigate('/original');
                  }}
                  className={`bg-white text-gray-700 px-4 py-2 rounded-full border border-[#D2691e] text-sm font-medium hover:bg-gray-50 transition-colors ${
                    isActive('/original') ? 'bg-amber-500 text-white' : ''
                  }`}
                  style={{ border: '2px solid red' }} // Temporary for debugging
                >
                  View Original
                </button>
              </div>

              {/* Moment Buttons */}
              <div className="space-y-2">
                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      console.log('Creative Workday clicked, navigating to /creative');
                      navigate('/creative');
                    }}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive('/creative')
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-white border border-amber-100 text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ border: '2px solid red' }} // Temporary for debugging
                  >
                    <span className="mr-2">💼</span>
                    The Creative Workday
                  </button>
                </div>
                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      console.log('Escape button clicked, navigating to /escape');
                      navigate('/escape');
                    }}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive('/escape')
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-white border border-amber-100 text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ border: '2px solid red' }} // Temporary for debugging
                  >
                    <span className="mr-2">🌊</span>
                    The Escape
                  </button>
                </div>
                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      console.log('After Hours clicked, navigating to /after-hours');
                      navigate('/after-hours');
                    }}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive('/after-hours')
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ border: '2px solid red' }} // Temporary for debugging
                  >
                    <span className="mr-2">💅</span>
                    The After Hours
                  </button>
                </div>
                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      console.log('Unwind clicked, navigating to /unwind');
                      navigate('/unwind');
                    }}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive('/unwind')
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ border: '2px solid red' }} // Temporary for debugging
                  >
                    <span className="mr-2">😎</span>
                    The Unwind
                  </button>
                </div>
                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      console.log('Celebration clicked, navigating to /celebration');
                      navigate('/celebration');
                    }}
                    className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive('/celebration')
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                    }`}
                    style={{ border: '2px solid red' }} // Temporary for debugging
                  >
                    <span className="mr-2">🪔</span>
                    The Gentle Celebration
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex justify-start">
            <button
              onClick={() => console.log('Generate button clicked')}
              className="bg-[#696969] text-white px-12 py-4 text-xl hover:bg-gray-900 transition-colors"
               // Temporary for debugging
            >
              GENERATE
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 ml-0 lg:ml-4 flex items-center justify-center relative min-h-[300px] lg:min-h-[400px]">
          <div className="w-full h-full border-2 border-dashed border-gray-400 flex items-center justify-center relative overflow-hidden rounded-lg">
            <div className="w-full h-full  flex items-center justify-center relative">
              <img
                src={girl1}
                alt="Model wearing The Sanganer Set in office setting"
                className="max-w-full max-h-full object-contain relative z-10"
              />

              {/* Action Icons */}
              <div className="absolute top-4 right-4 flex flex-col space-y-3 z-20">
                <button
                  onClick={() => console.log('Sync button clicked')}
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  // style={{ border: '2px solid red' }} // Temporary for debugging
                >
                  <FaSyncAlt className="w-5 h-5 text-gray-600" />
                </button>
                <button
                  onClick={() => console.log('Share button clicked')}
                  className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  // style={{ border: '2px solid red' }} // Temporary for debugging
                >
                  <FaShareAlt className="w-5 h-5 text-gray-600" />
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

export default Creative;