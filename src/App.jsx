import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './user/pages/homePage/HomePage';
import ViewAllPage from './user/pages/ViewAllPage';
import ProductDetail from './user/pages/ProductDetail';
import Wishlist from './user/pages/Wishlist';
import Login from './user/pages/Login';
import Register from './user/pages/Register';
import OTPVerification from './user/pages/OTPVerification';
import Profile from './user/pages/Profile/Profile';
import ProfileComponent from './user/pages/Profile/Profile';
import OrderHistory from './user/pages/Profile/OrderHistory';
import SavedAddress from './user/pages/Profile/SavedAddress';
import BecomePartner from './user/pages/Profile/BecomePartner';
import ProtectedRoute from './user/components/ProtectedRoute';
import Cart from './user/pages/Cart';
import Payment from './user/pages/Payment';
import OrderDetails from './user/pages/OrderDetails';
import CancelOrder from './user/pages/CancelOrder';

// Wrapper component to force re-render when route changes
const ViewAllPageWrapper = () => {
  const location = useLocation();
  return <ViewAllPage key={location.pathname} />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* Dynamic ViewAllPage routes - supports all flow types */}
        <Route path="/view-all/:sectionName" element={<ViewAllPageWrapper />} />
        <Route path="/view-all/category/:categoryId" element={<ViewAllPageWrapper />} />
        <Route path="/view-all/subcategory/:subcategoryId" element={<ViewAllPageWrapper />} />
        <Route path="/view-all/brand/:brandId" element={<ViewAllPageWrapper />} />
        <Route path="/view-all/campaign/:campaignId" element={<ViewAllPageWrapper />} />
        <Route path="/view-all/search" element={<ViewAllPageWrapper />} />
        
        {/* Legacy routes for backward compatibility */}
        <Route path="/mostly-bought" element={<ViewAllPageWrapper />} />
        <Route path="/category/:categoryId" element={<ViewAllPageWrapper />} />
        <Route path="/subcategory/:subcategoryId" element={<ViewAllPageWrapper />} />
        
        {/* Product detail route */}
        <Route path="/product/:id" element={<ProductDetail />} />
        
        {/* Wishlist route - Protected */}
        <Route path="/wishlist" element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        } />

        <Route path="/cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />
        
        <Route path="/payment" element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        } />
        
        {/* Order confirmation route - Protected */}
        <Route path="/order-confirmation" element={
          <ProtectedRoute>
            <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">✅</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Confirmed!</h1>
                <p className="text-gray-600 mb-4">Your order has been placed successfully.</p>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </ProtectedRoute>
        } />
        
        {/* Authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/otp" element={<OTPVerification />} />
        
        {/* Profile routes - Protected */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        
        {/* Individual Profile component routes - Protected */}
        <Route path="/profile/edit" element={
          <ProtectedRoute>
            <ProfileComponent />
          </ProtectedRoute>
        } />
        
        <Route path="/orderhistory" element={
          <ProtectedRoute>
            <OrderHistory />
          </ProtectedRoute>
        } />
        
        <Route path="/savedaddress" element={
          <ProtectedRoute>
            <SavedAddress />
          </ProtectedRoute>
        } />
        
        <Route path="/partner" element={
          <ProtectedRoute>
            <BecomePartner />
          </ProtectedRoute>
        } />
        
        {/* Additional Profile component routes */}
        <Route path="/tbyb" element={
          <ProtectedRoute>
            <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">👗</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Try Before You Buy</h1>
                <p className="text-gray-600 mb-4">TBYB feature coming soon...</p>
                <button 
                  onClick={() => window.location.href = '/profile'}
                  className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Back to Profile
                </button>
              </div>
            </div>
          </ProtectedRoute>
        } />
        
        <Route path="/settings" element={
          <ProtectedRoute>
            <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">⚙️</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Settings</h1>
                <p className="text-gray-600 mb-4">Settings feature coming soon...</p>
                <button 
                  onClick={() => window.location.href = '/profile'}
                  className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Back to Profile
                </button>
              </div>
            </div>
          </ProtectedRoute>
        } />
        
        <Route path="/helpcenter" element={
          <ProtectedRoute>
            <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">❓</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Help Center</h1>
                <p className="text-gray-600 mb-4">Help Center feature coming soon...</p>
                <button 
                  onClick={() => window.location.href = '/profile'}
                  className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Back to Profile
                </button>
              </div>
            </div>
          </ProtectedRoute>
        } />
        
        {/* Order history route - Protected */}
        <Route path="/orders" element={
          <ProtectedRoute>
            <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📦</div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Order History</h1>
                <p className="text-gray-600 mb-4">View and manage your orders.</p>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
                >
                  Back to Home
                </button>
              </div>
            </div>
          </ProtectedRoute>
        } />
        
        {/* Cancel order route - Protected (must come before /orders/:orderId) */}
        <Route path="/orders/:orderId/cancel" element={
          <ProtectedRoute>
            <CancelOrder />
          </ProtectedRoute>
        } />
        
        {/* Order details route - Protected */}
        <Route path="/orders/:orderId" element={
          <ProtectedRoute>
            <OrderDetails />
          </ProtectedRoute>
        } />
        
        {/* 404 - Catch all route */}
        <Route path="*" element={
          <div className="pt-24 bg-white min-h-screen flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h1>
              <p className="text-gray-600 mb-4">The page you're looking for doesn't exist.</p>
              <button 
                onClick={() => window.location.href = '/'}
                className="px-6 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
              >
                Go Home
              </button>
            </div>
          </div>
        } />
      </Routes>
    </Router>
  )
}

export default App


