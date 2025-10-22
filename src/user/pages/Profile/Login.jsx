import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../user/commonComponents/Layout';

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    // Handle login logic here
    console.log('Login attempt with:', countryCode, mobileNumber);
    navigate('/profile');
  };

  return (
    <Layout>
      <div className="flex min-h-screen">
        {/* Left side - Girl Image */}
        <div className="hidden lg:flex lg:w-1/2 relative">
          <img
            src="/assets/images/girl.svg"
            alt="Fashion Model"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right side - Login Form */}
        <div className="w-full lg:w-1/2 flex flex-col px-8 py-12">
          <div className="w-full max-w-lg mx-auto">
            {/* Title + Logo Row */}
            <div className="flex items-start justify-between mb-8">
              <div>
                <h1 className="text-3xl font-semibold text-gray-800 mb-2">
                  Login
                </h1>
                <p className="text-gray-600 whitespace-nowrap">
                  Login to enjoy the benefits of your account
                </p>
              </div>
              <div className="flex items-center ml-4">
                <svg
                  width="56"
                  height="56"
                  viewBox="0 0 100 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-3 text-gray-800"
                >
                  <path
                    d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z"
                    fill="currentColor"
                  />
                  <path
                    d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="text-orange-500 text-sm">* Required</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Mobile Number Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  MOBILE
                </label>
                <div className="flex gap-2">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="px-4 py-3 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
                  >
                    <option value="+91">+91</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+61">+61</option>
                  </select>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter mobile number"
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              {/* Terms and Privacy */}
              <div className="text-sm text-gray-600">
                <p>
                  By continuing, I agree to the{' '}
                  <Link
                    to="/terms"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    Terms of Use
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/privacy"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    Privacy Policies
                  </Link>
                  .
                </p>
              </div>

              {/* Having Trouble + Continue Button in one row */}
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Having trouble logging in?{' '}
                  <a
                    href="https://wa.me/919876543210"
                    className="text-orange-500 hover:text-orange-600 underline"
                  >
                    WHATSAPP NOW
                  </a>
                </p>
                <button
                  type="submit"
                  className="bg-gray-700 text-white py-2 px-5 text-sm  hover:bg-gray-800 transition-colors duration-300"
                >
                  CONTINUE
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Login;
