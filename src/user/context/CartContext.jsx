import React, { createContext, useContext, useEffect, useState } from "react";
import { cartApi } from "../services/cartApi";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();

  // Load cart when user is authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadCart();
    } else {
      setItems([]);
      setError(null);
    }
  }, [isAuthenticated]);

  const loadCart = async () => {
    if (!isAuthenticated) {
      console.log('🔒 User not authenticated, skipping cart load');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading cart from backend...');

      const response = await cartApi.getCart();
      console.log('📦 Raw cart response:', response);

      // Handle both direct response and apiResponse format
      const cartData = response?.data || response;
      const cartItems = cartData?.items || [];

      if (cartItems && Array.isArray(cartItems)) {
        // Transform backend cart items to frontend format
        const transformedItems = cartItems.map((item, index) => ({
          key: `${item.itemId._id}_${item.color}_${item.size}_${item.skuId}`, // Unique key
          id: item.itemId._id,
          name: item.itemId.name,
          description: item.itemId.description,
          image: item.itemId.image || '/placeholder-image.jpg',
          price: item.itemId.discountedPrice || item.itemId.MRP || 0,
          mrp: item.itemId.MRP || 0,
          qty: item.quantity,
          size: item.size,
          color: item.color,
          skuId: item.skuId,
          selected: true, // Default to selected for checkout
          // Additional fields for compatibility
          category: 'General',
          rating: 4.5
        }));

        setItems(transformedItems);
        console.log('✅ Cart loaded successfully:', transformedItems);
      } else {
        setItems([]);
        console.log('📭 Cart is empty');
      }
    } catch (error) {
      console.error('❌ Error loading cart:', error);
      setError(error.message || 'Failed to load cart');
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (itemData) => {
    if (!isAuthenticated) {
      throw new Error('User must be authenticated to add items to cart');
    }

    try {
      setLoading(true);
      setError(null);
      console.log('🛒 Adding item to cart:', itemData);

      const response = await cartApi.addToCart(itemData);
      console.log('✅ Item added to cart successfully');

      // Reload cart to get updated data
      await loadCart();
      return response;
    } catch (error) {
      console.error('❌ Error adding to cart:', error);
      setError(error.message || 'Failed to add item to cart');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (itemData) => {
    if (!isAuthenticated) {
      throw new Error('User must be authenticated to remove items from cart');
    }

    try {
      setLoading(true);
      setError(null);
      console.log('🗑️ Removing item from cart:', itemData);

      const response = await cartApi.removeFromCart(itemData);
      console.log('✅ Item removed from cart successfully');

      // Reload cart to get updated data
      await loadCart();
      return response;
    } catch (error) {
      console.error('❌ Error removing from cart:', error);
      setError(error.message || 'Failed to remove item from cart');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemData) => {
    if (!isAuthenticated) {
      throw new Error('User must be authenticated to update cart');
    }

    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Updating cart item quantity:', itemData);

      const response = await cartApi.updateQuantity(itemData);
      console.log('✅ Cart item quantity updated successfully');

      // Reload cart to get updated data
      await loadCart();
      return response;
    } catch (error) {
      console.error('❌ Error updating cart quantity:', error);
      setError(error.message || 'Failed to update cart item quantity');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Frontend-only cart actions (for UI state management)
  const toggleSelect = (key) => {
    setItems(prev => prev.map(item => 
      item.key === key ? { ...item, selected: !item.selected } : item
    ));
  };

  const clearError = () => {
    setError(null);
  };

  const refresh = () => {
    if (isAuthenticated) {
      loadCart();
    }
  };

  // Calculate totals
  const subtotal = items.reduce((sum, item) => {
    const price = typeof item.price === 'number' ? item.price : parseFloat(String(item.price).replace(/[^0-9.]/g, '')) || 0;
    return sum + price * item.qty;
  }, 0);

  const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

  const count = items.length;

  const value = {
    items,
    loading,
    error,
    subtotal,
    totalQty,
    count,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleSelect,
    clearError,
    refresh,
    loadCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
