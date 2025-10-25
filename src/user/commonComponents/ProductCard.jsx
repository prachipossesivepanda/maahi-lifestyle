import React, { useState } from "react";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuthGuard } from "../hooks/useAuthGuard.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { Heart, Star } from "lucide-react";

const ProductCard = ({
  id,
  image,
  primaryImage,
  secondaryImage,
  name,
  category,
  price,
  mrp,
  discount,
  rating,
  color = 'default', // Default color for wishlist
  onWishlistToggle,
  isWishlisted = false,
  className = ""
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const { toggle, isInWishlist, loading: wishlistLoading } = useWishlist();
  const { requireAuth } = useAuthGuard();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();


  const handleWishlistClick = requireAuth(async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isWishlistLoading || wishlistLoading) return;
    
    try {
      setIsWishlistLoading(true);
      console.log('❤️ Adding/removing from wishlist:', { id, name, color });
      
      if (onWishlistToggle) {
        onWishlistToggle();
        return;
      }
      
      if (id !== undefined) {
        const product = { 
          id, 
          color,
          image, 
          name, 
          category, 
          price, 
          originalPrice: mrp, 
          discount, 
          rating 
        };
        await toggle(product);
        console.log('✅ Wishlist updated successfully');
      }
    } catch (error) {
      console.error('❌ Error toggling wishlist:', error);
      // You could show a toast notification here
    } finally {
      setIsWishlistLoading(false);
    }
  }, {
    showMessage: true, // Show authentication required message
    redirectTo: '/login' // Redirect to login page
  });

  // Debug logging
  console.log('🔍 ProductCard render:', { 
    id, 
    name, 
    color, 
    isWishlisted, 
    isInWishlistResult: isInWishlist({ id, color }),
    isAuthenticated 
  });

  const handleCardClick = () => {
    // Navigate to product detail page
    const product = { id, image, name, category, price, originalPrice: mrp, discount, rating, images: [image] };
    navigate(`/product/${id}`, { state: { product } });
  };


  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-4 h-4 fill-[#D2691E] text-orange-500" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative w-4 h-4">
          <Star className="w-4 h-4 text-gray-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className="w-4 h-4 fill-[#D2691E] text-[#D2691E]" />
          </div>
        </div>
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
      );
    }

    return stars;
  };

  return (
    <div 
      className={`group relative bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden">
        {/* Primary Image - Always visible initially */}
        <img
          src={primaryImage || image}
          alt={name}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:opacity-0 group-hover:scale-110"
        />
        
        {/* Secondary Image - Appears on hover with zoom effect */}
        {secondaryImage && (
          <img
            src={secondaryImage}
            alt={`${name} - Secondary view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out opacity-0 scale-110 group-hover:opacity-100 group-hover:scale-100"
          />
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          disabled={isWishlistLoading || wishlistLoading}
          className={`absolute top-3 right-3 p-2 transition-all duration-200 ${
            isWishlisted || isInWishlist({ id, color })
              ? 'text-red-500'
              : 'text-gray-700 hover:text-red-500'
          } ${
            isWishlistLoading || wishlistLoading ? 'opacity-50 cursor-not-allowed' : 'opacity-100'
          }`}
          title={!isAuthenticated ? 'Login to add to wishlist' : (isWishlisted || isInWishlist({ id, color }) ? 'Remove from wishlist' : 'Add to wishlist')}
          aria-label="Toggle wishlist"
        >
          <Heart 
            className={`w-4 h-4 ${isWishlisted || isInWishlist({ id, color }) ? 'fill-current' : ''}`} 
            strokeWidth={isWishlisted || isInWishlist({ id, color }) ? 0 : 2}
          />
        </button>
        

      </div>

      {/* Product Details */}
      <div className="p-3">
        {/* Product Name */}
        <h3 className="text-sm font-bold text-black mb-1 line-clamp-2">
          {name}
        </h3>

        {/* Category */}
        <p className="text-xs text-gray-500 mb-2">
          {category}
        </p>

        {/* Price Section */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs text-gray-500">
            MRP
          </span>
          <span className="text-xs text-gray-500 line-through">
            {mrp}
          </span>
          <span className="text-sm font-bold text-black">
            {price}
          </span>
          {discount && discount !== '0' && discount !== 0 && (
            <span className="text-xs text-orange-500 font-medium">
              ({discount})
            </span>
          )}
        </div>

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-black">
              {rating}
            </span>
            <div className="flex items-center">
              {renderStars(rating)}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

export default ProductCard;
