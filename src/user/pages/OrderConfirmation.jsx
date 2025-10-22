import React from "react";
import { Heart, CheckCircle } from "lucide-react";
import img1 from "../assets/images/img1.jpg";
import img2 from "../assets/images/img2.jpg";
import img3 from "../assets/images/img3.jpg";

const OrderRow = ({ image, name }) => {
  return (
    <div className="flex items-center gap-4 rounded bg-orange-50/40 p-4">
      <div className="w-14 h-14 rounded overflow-hidden bg-gray-100">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-900">{name}</div>
        <div className="text-xs text-gray-600">Size : M , Qty : 1</div>
        <div className="mt-1 inline-flex items-center gap-2 text-xs text-gray-700">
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
      <img src={image} alt="suggestion" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
    </div>
  </div>
);

import { useLocation } from "react-router-dom";

const OrderConfirmation = () => {
  const location = useLocation();
  const { items } = location.state || { items: [] };
  const orderId = "#13459876";

  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="rounded-lg bg-white shadow-sm border p-8 text-center">
          <div className="text-2xl md:text-3xl font-serif text-gray-900">Thank you for your Order !</div>
          <p className="mt-3 text-sm text-gray-600 max-w-3xl mx-auto">
            We’ve received your order and will contact you as soon as your package is shipped. You can find your purchase information below.
          </p>
        </div>

        {/* Order Id */}
        <div className="mt-6 text-xs text-gray-700">ORDER ID : <span className="font-medium">{orderId}</span></div>

        {/* Items */}
        <div className="mt-3 space-y-3">
          {(items && items.length > 0 ? items : [{ name: "Olive Unisex Oversized Hoodie", image: img1 }])
            .slice(0, 1)
            .map((p, idx) => (
              <OrderRow key={idx} image={p.image || img1} name={p.name || 'Olive Unisex Oversized Hoodie'} />
            ))}
        </div>

        {/* Savings */}
        <div className="mt-4 rounded bg-white border shadow-sm p-4 text-center text-sm text-gray-700">
          Hooray! You saved <span className="text-orange-600 font-semibold">₹1049/-</span> in this order!
        </div>

        {/* CTA */}
        <div className="mt-4 flex items-center justify-center">
          <button className="px-5 h-10 rounded border bg-black text-white text-sm">VIEW ALL ORDERS</button>
        </div>

        {/* Suggestions */}
        <div className="mt-10">
          <div className="text-center text-xl font-serif text-gray-900 mb-6">You might also like</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SuggestionCard image={img1} />
            <SuggestionCard image={img2} />
            <SuggestionCard image={img3} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;


