import React from "react";
import { Camera, Sparkles, Lock } from "lucide-react";
import try4urself from "../../../../public/assets/user/homePage/try4urself.svg";

const TryBefore = () => {
  return (
    <section className="py-24 px-10"
    style={{
      background: 'linear-gradient(113.86deg, rgba(210, 105, 30, 0.1) 7.68%, rgba(210, 105, 30, 0) 73.14%)'
    }}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900">Try Before You Buy</h2>
          <p className="mt-3 text-gray-600">See how you look in our outfits with AI powered virtual try-on</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-[#D2691E1A] flex items-center justify-center">
                <Camera className="w-7 h-7 text-[#d7824b]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">Instant Virtual Try-On</h4>
                <p className="text-gray-600">Upload your photo and see how any outfit looks on you in real-time.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-[#D2691E1A] flex items-center justify-center">
                <Sparkles className="w-7 h-7 text-[#d7824b]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">AI-Powered Accuracy</h4>
                <p className="text-gray-600">Advanced AI ensures realistic fit and draping visualization.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-xl bg-[#D2691E1A] flex items-center justify-center">
                <Lock className="w-7 h-7 text-[#d7824b]" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-900">Privacy Protected</h4>
                <p className="text-gray-600">Your photos are processed securely and deleted after use.</p>
              </div>
            </div>
          </div>
          <div className=" overflow-hidden  min-h-[360px] flex items-center justify-center">
            <img src={try4urself} alt="virtual-tryon" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TryBefore;

