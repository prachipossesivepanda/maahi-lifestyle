import React from "react";

const FashionThatCares = () => {
  const features = [
    {
      icon: "/assets/user/homePage/Recyclable.svg",
      title: "100% Recyclable",
      description: "Packaging made from recyclable material"
    },
    {
      icon: "/assets/user/homePage/PlasticFree.svg",
      title: "Plastic-Free",
      description: "Zero plastic in our supply chain"
    },
    {
      icon: "/assets/user/homePage/MinimalWaste.svg",
      title: "Minimal Waste",
      description: "Sustainable production processes with less waste"
    },
    {
      icon: "/assets/user/homePage/CertifiedMaterials.svg",
      title: "Certified Materials",
      description: "Ethically sourced and certified fabrics"
    }
  ];

  return (
    <section className="relative px-8 w-full bg-gradient-to-br from-green-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Background image */}
        <img 
          src="/assets/user/homePage/Background.svg" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 pt-16 pb-1 space-y-12 md:space-y-14">
        {/* Header Section */}
        <div className="text-left">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4 md:mb-6">
            Fashion that Cares
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl leading-relaxed">
            Beautiful clothing shouldn't cost the earth. Our commitment to sustainability in every thread.
          </p>
        </div>

        {/* Four Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="mx-auto mb-4 flex items-center justify-center">
                <img 
                  src={feature.icon} 
                  alt={feature.title}
                  className="w-16 h-16"
                />
              </div>
              
              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="text-sm text-gray-600 leading-relaxed max-w-xs mx-auto">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Paragraph */}
        <div className="text-center">
          <p className="text-lg md:text-xl  text-gray-700 leading-relaxed max-w-5xl mx-auto">
            Sustainability, sealed. Plastic-free, recyclable, and responsibly sourced - Maahi delivers fashion in planet-friendly style. Our packaging is 100% recyclable, plastic-free, and made for a greener tomorrow.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FashionThatCares;