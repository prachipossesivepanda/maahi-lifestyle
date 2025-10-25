import React from 'react';
import { useNavigate } from 'react-router-dom';

const Odd = ({ onBack, onComplete }) => {
  const navigate = useNavigate();

  const handleCorrectClick = () => {
    // Use onComplete if provided, otherwise fallback to direct navigation
    if (onComplete) {
      onComplete();
    } else {
      navigate('/tbyb/original');
    }
  };

  return (
    <div 
      className="w-full h-full flex flex-col overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/gamebg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Full-width Generating Bar */}
      

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center flex-grow gap-6 py-6 px-4 overflow-y-auto relative">
        {/* Semi-transparent overlay for better text visibility */}
        <div className="absolute inset-0 bg-white bg-opacity-20"></div>
        
        {/* Game Content */}
        <div className="relative z-10 flex flex-col items-center gap-6">
          {/* Score */}
          <div className="bg-white rounded-full px-4 py-1 shadow-md border border-red-500">
            <span className="text-gray-900 font-semibold text-sm">Your Score : 98</span>
          </div>

          {/* Title */}
          <h2 className="text-[#b45309] text-2xl sm:text-3xl font-bold text-center">
            CHOOSE THE ODD ONE OUT
          </h2>

          {/* Game Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 max-w-xs sm:max-w-sm mx-auto">
            {Array.from({ length: 9 }).map((_, index) => (
              <button
                key={index}
                className={`w-16 h-16 sm:w-20 sm:h-20 transition-all duration-200 hover:scale-105 ${
                  index === 8
                    ? 'bg-[#7F3E10]' // Odd one
                    : 'bg-[#D2691E]'  // Normal
                }`}
                onClick={() => {
                  if (index === 8) {
                    handleCorrectClick();
                  } else {
                    alert('Try again!');
                  }
                }}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Odd;