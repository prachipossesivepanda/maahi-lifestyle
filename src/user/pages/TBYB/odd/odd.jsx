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
      <div className="flex flex-col items-center justify-center flex-grow gap-3 sm:gap-4 md:gap-6 py-4 sm:py-5 md:py-6 px-3 sm:px-4 overflow-y-auto relative">
        {/* Semi-transparent overlay for better text visibility */}
        <div className="absolute inset-0 bg-white bg-opacity-20"></div>
        
        {/* Game Content */}
        <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 md:gap-6 w-full max-w-full">
          {/* Score */}
          <div className="bg-white rounded-full px-3 sm:px-4 py-1 sm:py-1.5 shadow-md border border-red-500">
            <span className="text-gray-900 font-semibold text-xs sm:text-sm">Your Score : 98</span>
          </div>

          {/* Title */}
          <h2 className="text-[#b45309] text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center px-2">
            CHOOSE THE ODD ONE OUT
          </h2>

          {/* Game Grid */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 max-w-[280px] sm:max-w-[320px] md:max-w-sm mx-auto w-full">
            {Array.from({ length: 9 }).map((_, index) => (
              <button
                key={index}
                className={`w-full aspect-square max-w-[70px] sm:max-w-[85px] md:max-w-[100px] transition-all duration-200 active:scale-95 hover:scale-105 touch-manipulation ${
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
                aria-label={index === 8 ? 'Correct answer' : `Option ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Odd;