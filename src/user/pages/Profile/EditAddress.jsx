import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Layout from '../user/commonComponents/Layout';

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

const EditAddress = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: 'Pulkit Sharma',
    mobile: '6780954326',
    pincode: '738906',
    city: 'Raniganj',
    address: 'Flat- A/105. Rayganj Residency, Near Hanspal Clinic, Raniganj',
    landmark: '',
    alternatePhone: '7393930864',
    saveAsDefault: true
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
    console.log('Updated address data:', formData);
    // Handle update address logic here
    navigate('/addresses');
  };

  return (
    <Layout>
      <section className="px-0 pt-0 bg-white">
        <div className="w-full flex">
          {/* Left Sidebar */}
          <aside className="bg-gray-50 border border-gray-200 flex flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <Link to="/profile"><SidebarLink label="Profile" /></Link>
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
                  <h1 className="text-2xl font-semibold text-gray-800">Edit Address</h1>
                  <p className="text-sm text-gray-500 mt-1">Enter required details to add new address.</p>
                </div>
              </div>
              <span className="text-orange-500 text-sm">* Required</span>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Name and Mobile */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative border border-gray-200 ">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">NAME <span className="text-orange-500">*</span></span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    required
                  />
                </div>
                <div className="relative border border-gray-200 ">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">MOBILE NO <span className="text-orange-500">*</span></span>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    required
                  />
                </div>
              </div>

              {/* Row 2: Pincode and City */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative border border-gray-200">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">PINCODE <span className="text-orange-500">*</span></span>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    required
                  />
                </div>
                <div className="relative border border-gray-200 ">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">CITY / DISTRICT / TOWN <span className="text-orange-500">*</span></span>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    required
                  />
                </div>
              </div>

              {/* Row 3: Address */}
              <div className="relative border border-gray-200 ">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">ADDRESS <span className="text-orange-500">*</span></span>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter here"
                  rows={1}
                  className="w-full px-4 py-2 text-sm bg-transparent outline-none resize-none h-[72px]"
                  required
                />
              </div>

              {/* Row 4: Landmark and Alternate Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative border border-gray-200 ">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">LANDMARK <span className="text-gray-400">(OPTIONAL)</span></span>
                  <input
                    type="text"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                  />
                </div>
                <div className="relative border border-gray-200 ">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">ALTERNATE PHONE <span className="text-gray-400">(OPTIONAL)</span></span>
                  <input
                    type="tel"
                    name="alternatePhone"
                    value={formData.alternatePhone}
                    onChange={handleInputChange}
                    placeholder="Enter here"
                    className="w-full h-12 px-4 text-sm bg-transparent outline-none"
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
                  className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-300 "
                />
                <label className="ml-2 text-sm text-gray-700">
                  Save as default address.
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

export default EditAddress;

