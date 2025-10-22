import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../user/commonComponents/Layout';

// Notched Border Input Component
const NotchedInput = ({ 
  label, 
  name, 
  value, 
  onChange, 
  type = 'text', 
  required = false, 
  placeholder = '',
  className = '',
  rows = 1 
}) => {
  const requiredSpan = required ? <span className="text-orange-500">*</span> : null;

  return (
    <div className="relative">
      <div className="relative">
        {rows > 1 ? (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            className={`
              w-full px-4 py-3 border border-gray-300 rounded 
              focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
              transition-all duration-200 ease-in-out resize-none
              ${className}
            `}
            required={required}
          />
        ) : (
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`
              w-full px-4 py-3 border border-gray-300 rounded 
              focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent
              transition-all duration-200 ease-in-out
              ${className}
            `}
            required={required}
          />
        )}
        {/* Notched Label */}
        <div className="absolute -top-2 left-4 bg-white px-2">
          <label className="text-sm text-gray-500">
            {label} {requiredSpan}
          </label>
        </div>
      </div>
    </div>
  );
};

const SidebarLink = ({ label, active = false }) => {
  return (
    <button
      className={`block w-full text-left px-5 py-3 text-[14px]  ${
        active
          ? 'bg-[#D2691E] text-white font-medium border-t border-b border-gray-200'
          : 'text-[#4B5563] hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );
};

const AddAddress = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    pincode: '',
    city: '',
    address: '',
    landmark: '',
    alternatePhone: '',
    saveAsDefault: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Address data:', formData);
    // Handle save address logic here
    navigate('/addresses');
  };

  return (
    <Layout>
      <section className="px-0 pt-0 bg-white">
        <div className="w-full flex">
          {/* Left Sidebar */}
          <aside className="bg-gray-50 border border-gray-200 flex flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <SidebarLink label="Profile" />
            <Link to="/orderhistory"><SidebarLink label="Order History" /></Link>
            <SidebarLink label="Saved Address" active />
            <Link to="/tbyb"><SidebarLink label="TBYB Gallery" /></Link>
            <Link to="/partner"><SidebarLink label="Become Partner" /></Link>
            <Link to="/settings"><SidebarLink label="Settings" /></Link>
            <Link to="/helpcenter"><SidebarLink label="Help Center" /></Link>
            <div className="mt-auto pt-2">
              <button className="w-full text-left px-5 py-3 text-[14px] rounded text-[#B91C1C] hover:bg-red-50">Logout</button>
            </div>
          </aside>

          {/* Right Content */}
          <div className="relative min-w-0 flex-1 mx-10 pt-8">
            {/* Header */}
            <div className="flex items-start justify-between mb-8">
              <div className="flex items-center">
                <button 
                  onClick={() => navigate('/addresses')}
                  className="mr-4 p-2 hover:bg-gray-100 rounded"
                >
                  <ArrowLeft size={20} className="text-gray-600" />
                </button>
                <div>
                  <h1 className="text-2xl font-semibold text-gray-800">Add New Address</h1>
                  <p className="text-sm text-gray-500 mt-1">Enter required details to add new address.</p>
                </div>
              </div>
              <span className="text-orange-500 text-sm">* Required</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name and Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <NotchedInput
                    label="NAME"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>
                <div>
                  <NotchedInput
                    label="MOBILE NO"
                    name="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>
              </div>

              {/* Row 2: Pincode and City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <NotchedInput
                    label="PINCODE"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>
                <div>
                  <NotchedInput
                    label="CITY / DISTRICT / TOWN"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required={true}
                  />
                </div>
              </div>

              {/* Row 3: Address */}
              <div>
                <NotchedInput
                  label="ADDRESS"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  required={true}
                />
              </div>

              {/* Row 4: Landmark and Alternate Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <NotchedInput
                    label="LANDMARK (OPTIONAL)"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleInputChange}
                    required={false}
                  />
                </div>
                <div>
                  <NotchedInput
                    label="ALTERNATE PHONE (OPTIONAL)"
                    name="alternatePhone"
                    type="tel"
                    value={formData.alternatePhone}
                    onChange={handleInputChange}
                    required={false}
                  />
                </div>
              </div>

              {/* Checkbox */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="saveAsDefault"
                  checked={formData.saveAsDefault}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
                />
                <label className="ml-2 text-sm text-gray-700">
                  Save as default address
                </label>
              </div>

              {/* Help Link */}
              <div className="text-sm text-gray-600">
                <p>
                  Need help?{' '}
                  <a href="https://wa.me/919876543210" className="text-orange-500 hover:text-orange-600 underline">
                    Whatsapp Us
                  </a>
                </p>
              </div>

              {/* Save Button */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-gray-700 text-white px-8 py-3 rounded hover:bg-gray-800 transition-colors duration-300 font-medium"
                >
                  SAVE ADDRESS
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AddAddress;

