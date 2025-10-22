import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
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

const TBYBGallery = () => {
  const navigate = useNavigate();
  const [selectedColor, setSelectedColor] = useState(0);

  const colorVariants = [
    { id: 0, name: 'Olive', image: '/assets/images/b1.svg', selected: true },
    { id: 1, name: 'Maroon', image: '/assets/images/b2.svg', selected: false },
    { id: 2, name: 'Dark Grey', image: '/assets/images/b3.svg', selected: false },
    { id: 3, name: 'Navy Blue', image: '/assets/images/b4.svg', selected: false },
    { id: 4, name: 'Mustard', image: '/assets/images/b5.svg', selected: false }
  ];

  const product = {
    name: 'Olive Unisex Oversized Hoodie',
    mrp: '₹1499.00',
    price: '₹1000.00',
    discount: '33% Off',
    mainImage: '/assets/images/main boy.svg'
  };

  return (
    <Layout>
      <section className="px-0 pt-0 bg-white">
        <div className="w-full flex">
          {/* Left Sidebar */}
          <aside className="bg-gray-50 border border-gray-200 flex flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <SidebarLink label="Profile" />
            <Link to="/orderhistory"><SidebarLink label="Order History" /></Link>
            <Link to="/savedaddress"><SidebarLink label="Saved Address" /></Link>
            <SidebarLink label="TBYB Gallery" active />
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
            <div className="flex items-center mb-6">
              <button 
                onClick={() => navigate('/tbyb')}
                className="mr-4 p-2 hover:bg-gray-100 rounded"
              >
                <ArrowLeft size={20} className="text-gray-600" />
              </button>
              <h1 className="text-lg font-medium text-gray-800">TBYB Gallery</h1>
            </div>

            {/* Product Summary Bar */}
            <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg mb-8">
              <div className="flex items-center space-x-4">
                <img 
                  src={product.mainImage} 
                  alt={product.name}
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h2 className="font-semibold text-gray-800 text-sm mb-1">{product.name}</h2>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500 line-through">{product.mrp}</span>
                    <span className="font-bold text-gray-800 text-sm">{product.price}</span>
                    <span className="text-sm text-orange-500 font-medium">({product.discount})</span>
                  </div>
                </div>
              </div>
              <button className="p-1 hover:bg-gray-200 rounded">
                <ExternalLink size={16} className="text-gray-600" />
              </button>
            </div>

            {/* Main Product Image */}
            <div className="mb-8 flex justify-center">
              <img 
                src="/assets/images/main boy.svg" 
                alt={product.name}
                className="w-80 h-96 object-cover"
              />
            </div>

            {/* Color Thumbnails */}
            <div className="flex justify-center space-x-3">
              {colorVariants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedColor(variant.id)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                    selectedColor === variant.id 
                      ? 'border-orange-500' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img 
                    src={variant.image} 
                    alt={variant.name}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TBYBGallery;
