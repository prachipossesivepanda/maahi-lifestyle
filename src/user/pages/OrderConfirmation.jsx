import React from "react";
import { Heart, CheckCircle } from "lucide-react";
import Layout from "../commonComponents/Layout";
import { useCart } from "../context/CartContext.jsx";

const OrderRow = ({ image, name, size = "M", qty = 1 }) => {
  return (
    <div className="flex items-center gap-4 rounded-lg p-4" style={{backgroundColor: '#D2691E1A'}}>
      <div className="w-24 h-24 rounded overflow-hidden bg-gray-100 flex-shrink-0">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik00OCAyNEw2MCA0OEgzNkw0OCAyNFoiIGZpbGw9IiM5Q0EzQUYiLz4KPHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB4PSIzNiIgeT0iMzYiPgo8cGF0aCBkPSJNMTIgMkM2LjQ3NyAyIDIgNi40NzcgMiAxMlM2LjQ3NyAyMiAxMiAyMlMyMiAxNy41MjMgMjIgMTJTMTcuNTIzIDIgMTIgMloiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+Cjwvc3ZnPgo=';
          }}
        />
      </div>
      <div className="flex-1">
        <div className="font-bold text-gray-900 text-lg">{name}</div>
        <div className="text-sm text-gray-600 mt-1">Size: {size}, Qty: {qty}</div>
        <div className="mt-2 inline-flex items-center gap-2 text-sm text-gray-700">
          <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
          <span>Confirmed</span>
        </div>
      </div>
    </div>
  );
};

const SuggestionCard = ({ image }) => (
  <div className="group relative rounded-xl overflow-hidden shadow-md bg-white">
    <button className="absolute top-3 right-3 z-10 bg-white/80 rounded-full p-2 text-gray-700 hover:text-red-500">
      <Heart className="w-4 h-4" />
    </button>
    <div className="aspect-[3/4] bg-gray-100">
      <img 
        src={image} 
        alt="suggestion" 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwTDIwMCAyMDBIMTAwTDE1MCAxMDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=';
        }}
      />
    </div>
  </div>
);

import { useLocation } from "react-router-dom";

const OrderConfirmation = () => {
  const location = useLocation();
  const { order, paymentMethod } = location.state || {};
  const { items } = useCart();
  
  // Extract data from order or use cart items as fallback
  const selectedItems = order?.items || order?.selectedItems || items?.filter(item => item.selected) || [];
  const orderId = order?.orderId || order?._id || "#13459876";
  const totalSavings = order?.savings || 1049;
  
  console.log('OrderConfirmation - location.state:', location.state);
  console.log('OrderConfirmation - order:', order);
  console.log('OrderConfirmation - selectedItems:', selectedItems);

  return (
    <Layout>
      <div className="pt-24 bg-white min-h-screen">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">Thank you for your Order !</div>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              We've received your order and will contact you as soon as your package is shipped. You can find your purchase information below.
            </p>
          </div>

          {/* Order Id */}
          <div className="text-sm text-gray-700 mb-4">ORDER ID: <span className="font-bold">{orderId}</span></div>

          {/* Items */}
          <div className="space-y-4 mb-6">
            {selectedItems && selectedItems.length > 0 ? (
              selectedItems.map((item, idx) => (
                <OrderRow 
                  key={idx} 
                  image={item.image} 
                  name={item.name} 
                  size={item.size}
                  qty={item.qty}
                />
              ))
            ) : (
              items && items.length > 0 ? (
                items.slice(0, 2).map((item, idx) => (
                  <OrderRow 
                    key={idx} 
                    image={item.image} 
                    name={item.name} 
                    size={item.size}
                    qty={item.qty}
                  />
                ))
              ) : (
                <OrderRow 
                  image="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTYiIGhlaWdodD0iOTYiIHZpZXdCb3g9IjAgMCA5NiA5NiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9Ijk2IiBoZWlnaHQ9Ijk2IiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik00OCAyNEw2MCA0OEgzNkw0OCAyNFoiIGZpbGw9IiM5Q0EzQUYiLz4KPC9zdmc+Cg==" 
                  name="Olive Unisex Oversized Hoodie" 
                  size="M"
                  qty={1}
                />
              )
            )}
          </div>

          {/* Savings */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 text-center mb-6">
            <div className="text-sm text-gray-700">
              Hooray! You saved <span className="text-[#D2691E] font-bold">₹{totalSavings}/-</span> in this order!
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center justify-center mb-16">
            <button className="px-6 py-3 border border-black rounded bg-white text-black text-sm font-medium hover:bg-gray-50 transition-colors">
              VIEW ALL ORDERS
            </button>
          </div>

          {/* Suggestions */}
          <div className="mt-10">
            <div className="text-center text-xl font-serif text-gray-900 mb-6">You might also like</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <SuggestionCard image="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwTDIwMCAyMDBIMTAwTDE1MCAxMDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=" />
              <SuggestionCard image="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwTDIwMCAyMDBIMTAwTDE1MCAxMDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=" />
              <SuggestionCard image="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDMwMCA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik0xNTAgMTAwTDIwMCAyMDBIMTAwTDE1MCAxMDBaIiBmaWxsPSIjOUNBM0FGIi8+Cjwvc3ZnPgo=" />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderConfirmation;


