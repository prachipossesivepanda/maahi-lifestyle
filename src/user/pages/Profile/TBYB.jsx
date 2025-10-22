import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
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

const TBYBProductCard = ({ image, name, category, dateAdded, isSelected = false, onViewProduct }) => (
  <div className={`relative  shadow-sm border ${isSelected ? 'border-transparent' : 'border-gray-200'}`}>
    {/* Product Image */}
    <div className="relative">
      <img 
        src={image} 
        alt={name}
        className="w-full h-64 object-cover "
      />
      {/* Delete Icon */}
      <button className="absolute top-2 right-2 p-1 bg-white  shadow-md hover:bg-gray-50">
        <Trash2 size={16} className="text-gray-600" />
      </button>
      {/* Selection Overlay */}
     
    </div>
    
    {/* Product Info */}
    <div className="p-4">
      <h3 className="font-semibold text-gray-800 text-sm mb-1">{name}</h3>
      <p className="text-xs text-gray-500 mb-1">{category}</p>
      {/* <p className="text-xs text-gray-400 mb-3">Added on {dateAdded}</p> */}
      <p className="text-xs mb-3">
  <span className="text-gray-400">Added on </span>
  <span className="text-[#D2691E] font-medium">{dateAdded}</span>
</p>

      
      {/* View Product Button */}
      <button 
        onClick={onViewProduct}
        className="w-full bg-gray-900 hover:bg-gray-200 text-white text-xs py-2 px-3  transition-colors duration-200"
      >
        VIEW PRODUCT
      </button>
    </div>
  </div>
);

const TBYB = () => {
  const navigate = useNavigate();

  const handleViewProduct = () => {
    navigate('/tbyb-gallery');
  };

  const products = [
    {
      id: 1,
      image: '/assets/images/tbyb.svg',
      name: 'MAAHI Winter Hoodie',
      category: 'Unisex Collections',
      dateAdded: '3rd March',
      isSelected: false
    },
    {
      id: 2,
      image: '/assets/images/tbyb boy.svg',
      name: 'MAAHI Winter Hoodie',
      category: 'Unisex Collections',
      dateAdded: '3rd March',
      isSelected: false
    },
    {
      id: 3,
      image: '/assets/images/boyy.svg',
      name: 'MAAHI Winter Hoodie',
      category: 'Unisex Collections',
      dateAdded: '3rd March',
      isSelected: false
    },
    {
      id: 4,
      image: '/assets/images/tbyb.svg',
      name: 'MAAHI Winter Hoodie',
      category: 'Unisex Collections',
      dateAdded: '3rd March',
      isSelected: true
    },
    {
      id: 5,
      image: '/assets/images/boyy.svg',
      name: 'MAAHI Winter Hoodie',
      category: 'Unisex Collections',
      dateAdded: '3rd March',
      isSelected: false
    }
  ];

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
            <h1 className="text-2xl font-semibold text-gray-800 mb-8">TBYB Gallery</h1>
            
            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <TBYBProductCard
                  key={product.id}
                  image={product.image}
                  name={product.name}
                  category={product.category}
                  dateAdded={product.dateAdded}
                  isSelected={product.isSelected}
                  onViewProduct={handleViewProduct}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TBYB;
