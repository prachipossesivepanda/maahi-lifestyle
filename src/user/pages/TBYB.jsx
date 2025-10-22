import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Mock product data for TBYB picks
const TBYB_PRODUCTS = [
  {
    id: 1,
    name: "Mustard Yellow Shirt",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&auto=format",
    category: "Shirts"
  },
  {
    id: 2,
    name: "Light Yellow Top",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&auto=format",
    category: "Tops"
  },
  {
    id: 3,
    name: "Orange Knit Cardigan",
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=500&fit=crop&auto=format",
    category: "Cardigans"
  },
  {
    id: 4,
    name: "Beige Blazer Set",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&auto=format",
    category: "Blazers"
  },
  {
    id: 5,
    name: "Coral Orange Top",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&auto=format",
    category: "Tops"
  },
  {
    id: 6,
    name: "Beige Oversized Blazer",
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=500&fit=crop&auto=format",
    category: "Blazers"
  },
  {
    id: 7,
    name: "Dark Green Blazer",
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop&auto=format",
    category: "Blazers"
  },
  {
    id: 8,
    name: "Dark Gray Turtleneck",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&auto=format",
    category: "Sweaters"
  },
  {
    id: 9,
    name: "Black Long Coat",
    image: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=500&fit=crop&auto=format",
    category: "Coats"
  }
];

const TBYB = () => {
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState('Select Sorting Options');

  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="text-sm text-gray-500 mb-4">
          Maahi Lifestyle / Try Before You Buy Picks
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
            Try Before You Buy Picks
          </h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            {/* Filter Button */}
            <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              FILTER
            </button>

            {/* Product Count */}
            <div className="text-sm text-gray-500">
              Showing 78 products
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
                {sortBy}
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {TBYB_PRODUCTS.map((product) => (
            <div key={product.id} className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Overlay Icons */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm p-3 flex items-center justify-between">
                  {/* Try On Icon */}
                  <button className="flex items-center justify-center w-8 h-8 bg-orange-500 rounded-sm hover:bg-orange-600 transition-colors">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  
                  {/* View Product Icon */}
                  <button className="flex items-center justify-center w-8 h-8 bg-white border border-gray-300 rounded-sm hover:bg-gray-50 transition-colors">
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                  </div>
                </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                <p className="text-sm text-gray-500">{product.category}</p>
                </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TBYB;


