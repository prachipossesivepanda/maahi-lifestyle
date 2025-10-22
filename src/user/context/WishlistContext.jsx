import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { wishlistApi } from "../services/wishlistApi";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  // Load wishlist from backend when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadWishlist();
    } else {
      // Clear wishlist when not authenticated
      setItems([]);
      setError(null);
    }
  }, [isAuthenticated]);

  /**
   * Load wishlist from backend API
   */
  const loadWishlist = async () => {
    if (!isAuthenticated) {
      console.log('🔒 User not authenticated, skipping wishlist load');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading wishlist from backend...');
      
      const response = await wishlistApi.getWishlist();
      console.log('📦 Raw wishlist response:', response);
      
      // Handle both direct response and apiResponse format
      const wishlistData = response?.data || response;
      const items = wishlistData?.items || [];
      
      if (items && Array.isArray(items) && items.length > 0) {
        // Transform backend data to frontend format
        const transformedItems = items.map(item => ({
          id: item.itemId?._id,
          itemId: item.itemId?._id,
          color: item.color,
          image: item.url || item.itemId?.image || '/placeholder-image.jpg',
          name: item.itemId?.name || 'Unknown Product',
          category: item.itemId?.category || '',
          price: item.itemId?.discountedPrice || item.itemId?.MRP || '0',
          originalPrice: item.itemId?.MRP || '0',
          discount: item.itemId?.discountPercentage || '0',
          rating: 4.5, // Default rating since it's not in backend response
          description: item.itemId?.description || ''
        }));
        
        setItems(transformedItems);
        console.log('✅ Wishlist loaded successfully:', transformedItems);
      } else {
        setItems([]);
        console.log('📭 Wishlist is empty');
      }
    } catch (error) {
      console.error('❌ Error loading wishlist:', error);
      setError(error.message || 'Failed to load wishlist');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Add item to wishlist
   * @param {Object} product - Product object with id and color
   */
  const addToWishlist = async (product) => {
    if (!isAuthenticated) {
      throw new Error('Authentication required to add to wishlist');
    }

    try {
      setLoading(true);
      setError(null);
      
      const { id: itemId } = product;
      
      if (!itemId) {
        throw new Error('Product ID is required');
      }

      console.log('➕ Adding to wishlist:', { itemId });
      
      await wishlistApi.addToWishlist(itemId);
      
      // Reload wishlist to get updated data
      await loadWishlist();
      
      console.log('✅ Added to wishlist successfully');
    } catch (error) {
      console.error('❌ Error adding to wishlist:', error);
      setError(error.message || 'Failed to add to wishlist');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Remove item from wishlist
   * @param {Object} product - Product object with id
   */
  const removeFromWishlist = async (product) => {
    if (!isAuthenticated) {
      throw new Error('Authentication required to remove from wishlist');
    }

    try {
      setLoading(true);
      setError(null);
      
      const { id: itemId } = product;
      
      if (!itemId) {
        throw new Error('Product ID is required');
      }

      console.log('➖ Removing from wishlist:', { itemId });
      
      await wishlistApi.removeFromWishlist(itemId);
      
      // Reload wishlist to get updated data
      await loadWishlist();
      
      console.log('✅ Removed from wishlist successfully');
    } catch (error) {
      console.error('❌ Error removing from wishlist:', error);
      setError(error.message || 'Failed to remove from wishlist');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  /**
   * Toggle item in wishlist (add if not present, remove if present)
   * @param {Object} product - Product object
   */
  const toggle = async (product) => {
    try {
      const { id: itemId } = product;
      
      // Check if item is already in wishlist
      const isInWishlist = items.some(item => 
        item.id === itemId
      );
      
      if (isInWishlist) {
        await removeFromWishlist(product);
      } else {
        await addToWishlist(product);
      }
    } catch (error) {
      console.error('❌ Error toggling wishlist:', error);
      throw error;
    }
  };

  /**
   * Check if product is in wishlist
   * @param {Object} product - Product object
   * @returns {boolean} True if product is in wishlist
   */
  const isInWishlist = (product) => {
    if (!product?.id) return false;
    
    const { id: itemId } = product;
    
    return items.some(item => 
      item.id === itemId
    );
  };

  /**
   * Clear all items from wishlist
   */
  const clear = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Remove all items one by one
      for (const item of items) {
        await wishlistApi.removeFromWishlist(item.id, item.color);
      }
      
      setItems([]);
      console.log('✅ Wishlist cleared successfully');
    } catch (error) {
      console.error('❌ Error clearing wishlist:', error);
      setError(error.message || 'Failed to clear wishlist');
    } finally {
      setLoading(false);
    }
  };

  const value = useMemo(() => ({
    items,
    count: items.length,
    loading,
    error,
    isInWishlist,
    toggle,
    addToWishlist,
    removeFromWishlist,
    clear,
    refresh: loadWishlist
  }), [items, loading, error]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};
