import React from 'react';
import girl1 from '../assets/images/celebration.svg'; // Replace with your actual image
import { FaArrowLeft, FaInfoCircle, FaStar, FaSyncAlt, FaShareAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Layout from '../../../commonComponents/Layout';

const GentleCelebration = ({ onBack }) => {
  const navigate = useNavigate();
  const currentPath = '/celebration'; // Highlight "The Gentle Celebration" button

  const moments = [
    { name: "The Creative Workday", icon: "💼", path: "/creative" },
    { name: "The Escape", icon: "🌊", path: "/escape" },
    { name: "The After Hours", icon: "💅", path: "/after-hours" },
    { name: "The Unwind", icon: "😎", path: "/unwind" },
    { name: "The Gentle Celebration", icon: "🪔", path: "/celebration" },
  ];

  return (
    <Layout>
      <div className="w-full h-screen flex flex-col bg-white px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 pb-4 pt-16">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 ">
        <div className="flex items-center space-x-3">
          <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <FaArrowLeft className="w-6 h-8 text-gray-600" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Try Before You Buy</h1>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-amber-600 text-sm font-medium">7/10 Free Trials Left</span>
          <FaInfoCircle className="w-4 h-4 text-gray-500" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 h-[calc(100vh-80px)]">
        {/* Left Panel */}
        <div className="w-1/4 p-6 min-h-screen bg-[#fff4ec] flex flex-col justify-between">
          <div>
            {/* Product Details */}
            <div className="flex items-start space-x-4 mb-6">
              <div className="w-16 h-20 bg-gray-200 overflow-hidden flex-shrink-0">
                <img src={girl1} alt="The Sanganer Set" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-medium text-start text-gray-900 mb-1">The Sanganer Set</h3>
                <a href="#" className="text-amber-600 text-sm underline text-start font-medium hover:text-amber-700 transition-colors">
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

              {/* View Original button (normal, navigates) */}
              <div className="flex justify-start mb-3">
                <button
                  onClick={() => navigate('/original')}
                  className="bg-white text-gray-700 px-4 py-2 rounded-full border border-amber-500 text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  View Original
                </button>
              </div>

              {/* Moment Buttons */}
              <div className="space-y-2">
                {moments.map((moment) => {
                  const isActive = moment.path === currentPath;
                  return (
                    <div className="flex justify-start" key={moment.name}>
                      <button
                        onClick={() => navigate(moment.path)}
                        className={`inline-flex items-center px-4 py-2 rounded-full text-sm transition-colors ${
                          isActive
                            ? 'bg-amber-500 text-white hover:bg-amber-600'
                            : 'bg-white border border-amber-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="mr-2">{moment.icon}</span>
                        {moment.name}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex justify-start">
            <button className="bg-[#696969] text-white px-12 py-4 text-xl hover:bg-gray-900 transition-colors">
              GENERATE
            </button>
          </div>
        </div>

        {/* Right Panel */}
        <div className="flex-1 ml-5 flex items-center justify-center relative h-full">
          <div className="w-full h-full border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
            <img src={girl1} alt="Model wearing The Sanganer Set" className="max-w-full max-h-full object-contain" />
            <div className="absolute top-4 right-4 flex flex-col space-y-3">
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
                <FaSyncAlt className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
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

export default GentleCelebration;
