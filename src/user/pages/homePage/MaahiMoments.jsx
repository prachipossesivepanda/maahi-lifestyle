import React from 'react';
import girl1 from '../../../../public/assets/user/homePage/girl11.svg';
import girl2 from '../../../../public/assets/user/homePage/girl2 (2).svg';
import girl3 from '../../../../public/assets/user/homePage/girl3.svg';
import girl4 from '../../../../public/assets/user/homePage/Girl4.svg';
import girl5 from '../../../../public/assets/user/homePage/girl5.svg';

const MaahiMoments = () => {
  const girls = [
    {
      src: girl1,
      title: "The UNWIND",
      subtitle: "The art of chic effortlessness.",
      tagLeft: "RELAXED FEEL FOR",
      descLeft: "Market visits. Social ease. Casual wear.",
      tagRight: "EVERYDAY EASE",
      descRight: "Effortless comfort. Natural poise.",
    },
    {
      src: girl2,
      title: "The WANDERER",
      subtitle: "Freedom in every stride.",
      tagLeft: "LIGHT. EASY. TRAVEL.",
      descLeft: "For journeys and everyday escapes.",
      tagRight: "UNBOUND STYLE",
      descRight: "Adventure meets elegance.",
    },
    {
      src: girl3,
      title: "The GRACE",
      subtitle: "Elegance that flows with you.",
      tagLeft: "EFFORTLESS ELEGANCE",
      descLeft: "Perfect for calm evenings & subtle charm.",
      tagRight: "SOFT MOTION",
      descRight: "Poised, pure, and timeless.",
    },
    {
      src: girl4,
      title: "The EDGE",
      subtitle: "Where bold meets minimal.",
      tagLeft: "URBAN ENERGY",
      descLeft: "Modern look for confident moves.",
      tagRight: "STREET SMART",
      descRight: "Minimal lines, major impact.",
    },
    {
      src: girl5,
      title: "The CLASSIC",
      subtitle: "Timeless beauty redefined.",
      tagLeft: "EVERYDAY ICON",
      descLeft: "Simple. Refined. Always you.",
      tagRight: "PURE ELEGANCE",
      descRight: "Where grace meets purpose.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-stone-100 font-serif text-gray-800">
      {/* Header */}
      <div className="relative bg-stone-100 px-5 py-12 md:px-10 md:py-16 text-start overflow-hidden">
        <h1 className="text-4xl md:text-6xl font-normal mb-5 tracking-wider text-gray-800">
          MAAHI Moments
        </h1>
        <p className="text-xs md:text-sm font-light max-w-2xl text-start leading-relaxed text-gray-600 font-poppins px-5">
          From daily essentials to statement pieces, Maahi brings you styles for every moment and occasion
        </p>
      </div>

      {/* Image Columns */}
      <div className="flex flex-col md:flex-row w-full min-h-[70vh] bg-stone-100 overflow-hidden">
        {girls.map((item, index) => (
          <div
            key={index}
            className="
              flex-1 relative overflow-hidden 
              h-80 md:h-[70vh]
              transition-all duration-500 ease-in-out 
              hover:flex-[2] group-hover:flex-[0.8]
              group
            "
          >
            {/* Image */}
            <img
              src={item.src}
              alt={item.title}
              className="
                w-full h-full object-cover object-top
                scale-100 hover:scale-105 origin-top
                transition-transform duration-700 ease-in-out
                sepia-[0.3] group-hover:sepia-0
              "
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#281303]/45 transition-opacity duration-500 opacity-0 group-hover:opacity-100"></div>

            {/* 🔹 TEXT CONTAINER — appears together */}
            <div
              className="
                absolute inset-0 text-white 
                opacity-0 group-hover:opacity-100 
                transition-all duration-700 ease-out
              "
            >
              {/* Top Left */}
              <div className="absolute top-12 left-8 text-left max-w-[220px] translate-y-[-10px] group-hover:translate-y-0 transition-all duration-700 ease-out">
                <p className="text-amber-400 text-[10px] tracking-widest font-semibold uppercase mb-1">
                  {item.tagLeft}
                </p>
                <p className="text-white text-sm leading-relaxed font-light">
                  {item.descLeft}
                </p>
              </div>

              {/* Top Right */}
              <div
                className="absolute top-12 right-4 text-right max-w-[220px] translate-y-[-10px] group-hover:translate-y-0 transition-all duration-700 ease-out delay-100 bg-white/20 p-3 rounded-md"
              >
  <p className="text-amber-400 text-xs tracking-widest font-semibold uppercase mb-1">
    {item.tagRight}
  </p>
  <p className="text-white text-sm leading-relaxed font-light">
    {item.descRight}
  </p>
</div>

              {/* Bottom Center */}
              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center translate-y-5 group-hover:translate-y-0 transition-all duration-700 ease-out delay-150">
                <h2 className="text-4xl md:text-5xl font-serif text-white tracking-wide">
                  <span className="text-amber-400 italic text-2xl font-normal mr-1">The</span>
                  {item.title.replace('The ', '')}
                </h2>
                <p className="text-white/80 text-xs md:text-sm mt-2 uppercase tracking-wide font-light">
                  {item.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MaahiMoments;
