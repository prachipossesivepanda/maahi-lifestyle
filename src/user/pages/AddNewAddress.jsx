import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/slices/userSlice";

const AddNewAddress = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user || { user: null });
  
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    pincode: "",
    city: "",
    address: "",
    landmark: "",
    alternatePhone: "",
    saveAsDefault: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Regular Input Component with Label Above
  const FormInput = ({ label, name, value, onChange, type = "text", required = false, optional = false, placeholder = "Enter here" }) => {
    return (
      <div>
        <label className="block text-xs text-gray-500 font-medium mb-2 uppercase tracking-wide">
          {label} {required && <span className="text-orange-500">*</span>}
          {optional && <span className="text-gray-400 font-normal"> (OPTIONAL)</span>}
        </label>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className="w-full h-10 px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium placeholder-gray-400 focus:outline-none focus:ring-0 focus:border-gray-400 transition-colors"
          placeholder={placeholder}
        />
      </div>
    );
  };

  const handleSaveAddress = () => {
    // Validate required fields
    if (!formData.name || !formData.mobile || !formData.pincode || !formData.city || !formData.address) {
      alert('Please fill in all required fields');
      return;
    }

    // Create address object
    const newAddress = {
      name: formData.name,
      mobile: formData.mobile,
      pincode: formData.pincode,
      city: formData.city,
      address: formData.address,
      landmark: formData.landmark,
      alternatePhone: formData.alternatePhone,
      isDefault: formData.saveAsDefault,
      id: Date.now().toString()
    };

    try {
      // Get existing addresses
      const existingAddresses = JSON.parse(localStorage.getItem('maahi_addr_book_v1') || '[]');
      
      // If saving as default, remove default from other addresses
      if (formData.saveAsDefault) {
        const updatedAddresses = existingAddresses.map(addr => ({ ...addr, isDefault: false }));
        updatedAddresses.unshift(newAddress);
        localStorage.setItem('maahi_addr_book_v1', JSON.stringify(updatedAddresses));
      } else {
        existingAddresses.push(newAddress);
        localStorage.setItem('maahi_addr_book_v1', JSON.stringify(existingAddresses));
      }

      // Navigate back to profile with saved address tab
      navigate('/profile?tab=Saved Address');
    } catch (error) {
      console.error('Failed to save address:', error);
      alert('Failed to save address. Please try again.');
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-2xl font-semibold">You are not logged in.</h1>
        <p className="text-gray-600">Please login or register.</p>
      </div>
    );
  }

  return (
    <div className="w-full scroll-smooth">
      {/* Mobile top bar with back button */}
      <div className="lg:hidden px-4 py-4 flex items-center gap-4 bg-white border-b border-gray-200">
        <button
          onClick={() => navigate('/profile?tab=Saved Address')}
          className="p-2 hover:bg-gray-100 rounded"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-semibold">Add New Address</h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-0 min-h-screen">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex w-64 shrink-0 bg-gray-50 border-r border-gray-200 sticky top-20 h-[calc(100vh-5rem)] overflow-auto z-30">
          <div className="flex flex-col h-full w-full">
            <nav className="py-1">
              {[
                "Profile",
                "Order History", 
                "Saved Address",
                "TBYB Gallery",
                "Become Partner",
                "Settings",
                "Help Center"
              ].map((item) => (
                <button
                  key={item}
                  className={`w-full text-left px-4 py-2 text-xs uppercase tracking-wide hover:bg-gray-100 border-l-4 transition-colors ${
                    item === "Saved Address"
                      ? "border-orange-500 bg-orange-500 text-white"
                      : "border-transparent text-gray-700 hover:text-gray-900"
                  }`}
                  onClick={() => {
                    if (item === "Saved Address") {
                      navigate('/profile?tab=Saved Address');
                    } else if (item === "Profile") {
                      navigate('/profile');
                    }
                    // Add other navigation as needed
                  }}
                >
                  {item}
                </button>
              ))}
            </nav>
            <div className="mt-auto border-t border-gray-200" />
            <button
              className="w-full text-left px-4 py-2 text-xs uppercase tracking-wide text-red-600 hover:bg-gray-100 transition-colors"
              onClick={() => {
                dispatch(logout());
                navigate('/login');
              }}
            >
              Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 bg-white min-h-full pt-20">
          <div className="w-full px-6 lg:px-8 py-8">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <button
                  onClick={() => navigate('/profile?tab=Saved Address')}
                  className="p-2 hover:bg-gray-100 rounded"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <h1 className="text-2xl font-bold text-gray-900">Add New Address</h1>
              </div>

              {/* Instructions */}
              <div className="flex items-center justify-between mb-8">
                <p className="text-sm text-gray-600">Enter required details to add new address.</p>
                <span className="text-sm text-orange-500">* Required</span>
              </div>

              {/* Form */}
              <form className="space-y-6 w-full">
                {/* Row 1: Name and Mobile */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FormInput
                    label="NAME"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={true}
                  />
                  <FormInput
                    label="MOBILE NO"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    type="tel"
                    required={true}
                  />
                </div>

                {/* Row 2: Pincode and City */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FormInput
                    label="PINCODE"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required={true}
                  />
                  <FormInput
                    label="CITY / DISTRICT / TOWN"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>

                {/* Row 3: Address (full width) */}
                <div>
                  <FormInput
                    label="ADDRESS"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>

                {/* Row 4: Landmark and Alternate Phone */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <FormInput
                    label="LANDMARK"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleInputChange}
                    optional={true}
                  />
                  <FormInput
                    label="ALTERNATE PHONE"
                    name="alternatePhone"
                    value={formData.alternatePhone}
                    onChange={handleInputChange}
                    type="tel"
                    optional={true}
                  />
                </div>

                {/* Checkbox */}
                <div className="flex items-center gap-3 mt-8">
                  <input
                    type="checkbox"
                    id="saveAsDefault"
                    name="saveAsDefault"
                    checked={formData.saveAsDefault}
                    onChange={handleInputChange}
                    className="w-4 h-4 border-gray-300 rounded focus:ring-0 focus:ring-offset-0"
                  />
                  <label htmlFor="saveAsDefault" className="text-sm text-gray-700">
                    Save as default address.
                  </label>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    Need help? <a href="#" className="text-orange-500 hover:underline">Whatsapp Us</a>
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveAddress}
                    className="px-5 py-2 bg-black text-white rounded text-sm font-medium hover:bg-gray-900 transition-colors"
                  >
                    SAVE ADDRESS
                  </button>
                </div>
              </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddNewAddress;
