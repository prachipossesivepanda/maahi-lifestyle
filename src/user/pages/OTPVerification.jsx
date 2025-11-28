import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ChevronLeft, RotateCcw, Phone } from "lucide-react";

const OTPVerification = () => {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendMethod, setResendMethod] = useState('text'); // 'text' or 'voice'
  
  const { verifyOTP, resendOTPText, resendOTPVoice, login, register, loading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const { phoneNumber, from, isRegistration = false, userData } = location.state || {};

  // Timer countdown
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  // Clear error when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  const handleOTPChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setOtp(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      return;
    }

    try {
      if (isRegistration) {
        // For registration, verify OTP first, then register
        await verifyOTP(phoneNumber, otp);
        
        // After OTP verification, register the user
        if (userData) {
          await register(userData);
          // Navigate to the intended destination
          navigate(from || '/', { replace: true });
        }
      } else {
        // For login, verify OTP and login
        await verifyOTP(phoneNumber, otp);
        
        // After OTP verification, login the user
        await login(phoneNumber, otp);
        // Navigate to the intended destination
        navigate(from || '/', { replace: true });
      }
    } catch (error) {
      console.error('OTP verification failed:', error);
    }
  };

  const handleResendOTP = async () => {
    if (!canResend || isResending) return;
    
    setIsResending(true);
    try {
      if (resendMethod === 'voice') {
        await resendOTPVoice(phoneNumber);
      } else {
        await resendOTPText(phoneNumber);
      }
      
      setTimer(60);
      setCanResend(false);
    } catch (error) {
      console.error('Failed to resend OTP:', error);
    } finally {
      setIsResending(false);
    }
  };

  const formatPhoneNumber = (phone) => {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
      return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
    }
    return phone;
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: "url('/src/assets/images/login-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Logo - Top Left */}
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

      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-6 md:right-12 z-20 flex items-center gap-1.5 sm:gap-2 text-gray-900 hover:text-gray-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        <span className="text-xs sm:text-sm">Back</span>
      </button>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 md:p-10 lg:p-14 pt-20 sm:pt-24 md:pt-6">
        <div 
          className="bg-white shadow-lg border border-gray-200 rounded-lg overflow-hidden w-full"
          style={{ maxWidth: "500px" }}
        >
          <div className="p-6 sm:p-8 md:p-10">
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h1 className="text-2xl sm:text-3xl md:text-3xl font-bold text-black mb-2 sm:mb-3 font-serif">
                {isRegistration ? 'Verify Phone' : 'Verify OTP'}
              </h1>
              <p className="text-sm sm:text-base text-gray-600">
                We've sent a 6-digit code to
              </p>
              <p className="text-base sm:text-lg text-gray-900 font-medium mt-1">
                {formatPhoneNumber(phoneNumber)}
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 sm:px-4 py-2 sm:py-3 rounded mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm">{error}</p>
              </div>
            )}

            {/* OTP Form */}
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="space-y-2">
                <label className="block text-xs sm:text-sm font-medium text-gray-700">
                  Enter OTP
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={handleOTPChange}
                  placeholder="000000"
                  className="w-full border border-gray-300 rounded-md px-3 sm:px-4 py-2.5 sm:py-3 text-center text-xl sm:text-2xl font-mono tracking-widest focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  maxLength={6}
                  required
                />
              </div>

              {/* Timer and Resend */}
              <div className="text-center space-y-3 sm:space-y-4">
                {!canResend ? (
                  <p className="text-xs sm:text-sm text-gray-600">
                    Resend OTP in {timer} seconds
                  </p>
                ) : (
                  <div className="space-y-2 sm:space-y-3">
                    <p className="text-xs sm:text-sm text-gray-600">
                      Didn't receive the code?
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center">
                      <button
                        type="button"
                        onClick={() => {
                          setResendMethod('text');
                          handleResendOTP();
                        }}
                        disabled={isResending}
                        className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm text-orange-500 hover:text-orange-600 disabled:opacity-50 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Resend SMS
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setResendMethod('voice');
                          handleResendOTP();
                        }}
                        disabled={isResending}
                        className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm text-orange-500 hover:text-orange-600 disabled:opacity-50 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Call Me
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={otp.length !== 6 || loading}
                className="w-full bg-black text-white py-2.5 sm:py-3 px-6 sm:px-8 rounded-sm font-medium text-xs sm:text-sm uppercase tracking-wide hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </form>

            {/* Help Section */}
            <div className="mt-6 sm:mt-8 text-center">
              <p className="text-xs sm:text-sm text-gray-600">
                Having trouble?{" "}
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

export default OTPVerification;
