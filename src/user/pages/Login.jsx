import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ChevronDown } from "lucide-react";
import loginBg from "../../assets/images/login-bg.jpg";
import loginImg from "../../assets/images/login-img.jpg";

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const navigate = useNavigate();
  const location = useLocation();
  const { sendOTP, loading, error, clearError, isAuthenticated } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || "/";
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location.state]);

  // Clear error when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (mobileNumber.length !== 10) {
      return;
    }

    try {
      const fullPhoneNumber = countryCode + mobileNumber;
      await sendOTP(fullPhoneNumber);
      
      // Navigate to OTP verification page
      const from = location.state?.from?.pathname || "/";
      navigate("/otp", { 
        state: { 
          phoneNumber: fullPhoneNumber,
          from, 
          isRegistration: false 
        } 
      });
    } catch (error) {
      console.error('Failed to send OTP:', error);
    }
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url(${loginBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Logo - Top of Page Header */}
      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 md:top-6 md:left-12 z-20">
        <div className="flex items-center gap-2 sm:gap-3 text-gray-900">
          <svg 
            width="40" 
            height="40" 
            viewBox="0 0 100 100" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg" 
            className="mr-1 sm:w-[50px] sm:h-[50px] md:w-[60px] md:h-[60px]"
          >
            <path d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z" fill="currentColor"/>
            <path d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z" fill="currentColor"/>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="text-sm sm:text-base md:text-xl font-bold tracking-widest">MAAHI</span>
            <span className="text-[10px] sm:text-xs font-light tracking-wider opacity-80">LIFESTYLE</span>
          </div>
        </div>
      </div>

      {/* Main Content - Centered */}
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-10 lg:p-14 pt-20 sm:pt-24 md:pt-6">

      {/* Main Login Card - Inner Layout */}
      <div 
        className="bg-white shadow-lg border border-gray-200 flex flex-col md:flex-row rounded-lg overflow-hidden w-full"
        style={{
          maxWidth: "1100px",
          minHeight: "560px"
        }}
      >
        {/* Left Section - Image */}
        <div className="w-full md:w-[40%] h-48 sm:h-64 md:h-auto relative overflow-hidden">
          <img 
            src={loginImg} 
            alt="Fashion Model" 
            className="w-full h-full object-cover object-top"
            style={{
              objectPosition: "center top"
            }}
          />
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full md:w-[60%] p-6 sm:p-8 md:p-12 flex flex-col justify-center relative">
          {/* Required Top Right */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 text-orange-500 text-xs sm:text-sm">* Required</div>
          {/* Header */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black mb-2 sm:mb-3 font-serif">Login</h1>
            <p className="text-base sm:text-lg text-gray-600">Login to enjoy the benefits of your account</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded mb-4 sm:mb-6">
              <p className="text-xs sm:text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
            {/* Mobile Number Input */}
            <div className="space-y-3">
              <div className="flex border border-gray-300 rounded-md overflow-hidden relative">
                {/* Country Code */}
                <div className="flex items-center bg-gray-50 border-r border-gray-300 px-3 sm:px-4 py-2.5 sm:py-3">
                  <span className="text-gray-700 font-medium text-sm sm:text-base">+91</span>
                  <ChevronDown className="ml-1 sm:ml-2 w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
                </div>
                
                {/* Mobile Number Input */}
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder=""
                  className="flex-1 px-3 sm:px-4 pt-5 sm:pt-6 pb-2 text-gray-900 placeholder-gray-400 focus:outline-none text-sm sm:text-base"
                  required
                  maxLength={10}
                />
                {/* In-field label */}
                <span className="absolute left-[72px] sm:left-[88px] md:left-[108px] top-1 text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400">Mobile</span>
              </div>
            </div>

            {/* Terms and Privacy */}
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              By continuing, I agree to the{" "}
              <a href="#" className="text-orange-500 hover:underline">Terms of Use</a>
              {" "}and{" "}
              <a href="#" className="text-orange-500 hover:underline">Privacy Policies</a>
              .
            </p>

            {/* Continue Button */}
            <button
              type="submit"
              disabled={mobileNumber.length !== 10 || loading}
              className="w-full sm:w-auto inline-flex justify-center items-center bg-black text-white py-2.5 sm:py-3 px-6 sm:px-8 rounded-sm font-medium text-xs sm:text-sm uppercase tracking-wide hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {loading ? 'Sending OTP...' : 'Continue'}
            </button>
          </form>

          {/* Help Section */}
          <div className="mt-6 sm:mt-8 md:mt-10 text-center sm:text-right">
            <p className="text-xs sm:text-sm text-gray-600">
              Having trouble logging in?{" "}
              <a href="#" className="text-orange-500 hover:underline font-medium">
                WHATSAPP NOW
              </a>
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Login;

