import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './user/context/AuthContext.jsx'
import { WishlistProvider } from './user/context/WishlistContext.jsx'
import { CartProvider } from './user/context/CartContext.jsx'
import './user/services/testWishlistApi' // For testing wishlist API
import './user/services/testCartApi' // For testing cart API
import './user/services/testOrderApi' // For testing order API

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  </React.StrictMode>,
)


