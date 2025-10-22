import React from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../commonComponents/Header';
import Footer from '../commonComponents/Footer';

const Layout = ({ children }) => {
  const location = useLocation();
  
  // Pages where footer should be hidden
  const hideFooterOn = ['/checkout', '/payment', '/order-confirmation'];
  const isFooterHidden = hideFooterOn.includes(location.pathname);
  
  // Pages where header should be hidden (like login pages)
  const hideHeaderOn = ['/login', '/register', '/otp'];
  const isHeaderHidden = hideHeaderOn.includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Hidden on auth pages */}
      {!isHeaderHidden && <Header />}
      
      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
      
      {/* Footer - Hidden on specific pages */}
      {!isHeaderHidden && !isFooterHidden && <Footer />}
    </div>
  );
};

export default Layout;
