import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { sendOTP, register, loading, error, clearError, isAuthenticated } = useAuth();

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
    
    if (!name.trim() || !email.trim() || mobile.length !== 10) {
      return;
    }

    try {
      const fullPhoneNumber = "+91" + mobile;
      await sendOTP(fullPhoneNumber);
      
      // Navigate to OTP verification page
      const from = location.state?.from?.pathname || "/";
      navigate("/otp", { 
        state: { 
          phoneNumber: fullPhoneNumber,
          from, 
          isRegistration: true,
          userData: { name, email, phoneNumber: fullPhoneNumber }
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
        backgroundImage: "url('/src/assets/images/login-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Logo - Top Left (same as navbar) */}
      <div className="absolute top-6 left-12 z-20">
        <div className="flex items-center gap-3 text-gray-900">
          <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
            <path d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z" fill="currentColor"/>
            <path d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z" fill="currentColor"/>
          </svg>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-bold tracking-widest">MAAHI</span>
            <span className="text-xs font-light tracking-wider opacity-80">LIFESTYLE</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="min-h-screen flex items-center justify-center p-6 md:p-10 lg:p-14">
        <div 
          className="bg-white shadow-lg border border-gray-200 flex flex-row-reverse rounded-lg overflow-hidden w-full"
          style={{ maxWidth: "1100px", height: "560px" }}
        >
          <div className="w-[40%] relative overflow-hidden">
            <img 
              src="/src/assets/images/register-bg.jpg" 
              alt="Register Visual" 
              className="w-full h-full object-cover object-top"
              style={{ objectPosition: "center top" }}
            />
          </div>

          <div className="w-[60%] p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-black mb-3 font-serif">Register</h1>
              <p className="text-lg text-gray-600">Looks like you are new here!</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
                <p className="text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</label>
                <div className="flex border border-gray-300 rounded-md overflow-hidden">
                  <div className="flex items-center bg-gray-50 border-r border-gray-300 px-4 py-3">+91</div>
                  <input 
                    type="tel" 
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="6370100190"
                    className="flex-1 px-4 py-3 focus:outline-none"
                    required
                    maxLength={10}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">Email</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email-id"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none"
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button 
                  type="submit" 
                  disabled={!name.trim() || !email.trim() || mobile.length !== 10 || loading}
                  className="bg-black text-white py-3 px-8 rounded-sm uppercase tracking-wide text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending OTP...' : 'Register'}
                </button>
                <div className="text-sm text-gray-600">Having trouble logging in? <a href="#" className="text-orange-500 font-medium">WHATSAPP NOW</a></div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;


