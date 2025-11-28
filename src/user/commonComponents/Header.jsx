import React, { useState, useEffect } from "react";
import { Heart, Menu, X } from "lucide-react";
import SearchOverlay from "./SearchOverlay";
import { categoryApi } from "../services/headerApi";
import "../services/testApi";
import { useWishlist } from "../context/WishlistContext.jsx";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { count } = useWishlist();
  const { items } = useCart();
  const { user } = useAuth();

  // Check if we're on the home page
  const isHomePage = location.pathname === '/';

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await categoryApi.getAllCategories();
        console.log('Categories fetched:', response);
        setCategories(response || []);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);


  // Handle scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Prevent body scroll when mobile menu is open (but allow menu to scroll)
  useEffect(() => {
    if (isMenuOpen) {
      // Prevent body scroll while allowing menu to scroll
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    return () => {
      // Cleanup on unmount
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header 
        className={`
          group fixed top-0 left-0 right-0 w-full z-50
          transition-all duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
          ${isHomePage 
        ? 'bg-transparent hover:bg-white hover:shadow-lg' 
            : 'bg-[#FAFAFA] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]'
          }
        `}
      >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
            <button 
              onClick={() => navigate('/')}
              className={`flex items-center transition-colors duration-300 ${
                isHomePage 
                  ? 'text-white group-hover:text-gray-800' 
                  : 'text-gray-800'
              }`}
            >
                <svg width="50" height="50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2 sm:mr-3 sm:w-[60px] sm:h-[60px]">
                  <path d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z" fill="currentColor"/>
                  <path d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z" fill="currentColor"/>
                </svg>
                <div className="flex flex-col leading-none">
                  <div className="text-lg sm:text-xl font-bold tracking-widest">MAAHI</div>
                  <div className="text-[10px] sm:text-xs font-light tracking-wider opacity-80">LIFESTYLE</div>
              </div>
            </button>

            {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {loading ? (
              <div className="flex space-x-8">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="h-4 w-20 bg-gray-300 animate-pulse rounded"></div>
                ))}
              </div>
            ) : categories.length > 0 ? (
                categories.slice(0, 5).map((category) => (
            <button
                      key={category._id}
                    onClick={() => navigate(`/category/${category._id}`)}
                      className={`relative transition-colors duration-300 text-sm tracking-wider font-medium group ${
                        isHomePage 
                  ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                  : 'text-gray-800 hover:text-gray-600'
                      }`}
                  >
                    {category.name.toUpperCase()}
                      <span className="absolute bottom-0 left-0 w-0 h-px bg-[#D2691E] transition-all duration-300 group-hover:w-full"></span>
                  </button>
                ))
              ) : (
                <div className="text-sm text-gray-500">No categories available</div>
            )}
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-3 sm:space-x-6 lg:space-x-8">
              {/* Search */}
            <button
                className={`transition-colors duration-300 ${
                  isHomePage 
                  ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                  : 'text-gray-800 hover:text-gray-600'
                }`}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
            >
                <svg className="w-8 h-8 sm:w-11 sm:h-11" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M33.5917 23.2919L27.9531 23.321C28.0784 22.7959 28.1652 22.2416 28.2037 21.6776L33.582 21.6484V23.2919H33.5917Z" fill="currentColor"/>
                <path d="M33.5803 14.9844V16.6278H27.1995C26.9104 16.0541 26.573 15.4998 26.1875 14.9844H33.5803Z" fill="currentColor"/>
                <path d="M33.5811 28.3359V29.9794H31.2197L29.5137 28.3359H33.5811Z" fill="currentColor"/>
                <path d="M17.8029 28.2288C21.8897 28.2288 25.2053 25.0392 25.2053 21.1105C25.2053 17.1818 21.8993 13.9922 17.8029 13.9922C13.7065 13.9922 10.4102 17.1721 10.4102 21.1105C10.4102 25.0489 13.7258 28.2288 17.8126 28.2288H17.8029Z" stroke="currentColor" strokeWidth="1.69" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M27.0564 30.011L23.0371 26.1406" stroke="currentColor" strokeWidth="1.69" strokeLinecap="square" strokeLinejoin="round"/>
              </svg>
            </button>

              {/* Profile - Hidden on mobile, shown in hamburger menu */}
            <button
                className={`hidden lg:block transition-colors duration-300 ${
                  isHomePage 
                  ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                  : 'text-gray-800 hover:text-gray-600'
                }`}
              onClick={() => navigate(user ? '/profile' : '/login')}
              title={user ? 'Profile' : 'Login'}
              aria-label={user ? 'Profile' : 'Login'}
            >
                <svg className="w-8 h-8 sm:w-11 sm:h-11" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 31.9609V29.9609V25.9609H26H18H14V29.9609V31.9609" stroke="currentColor" strokeWidth="2"/>
                <rect x="22" y="13.4455" width="6.38896" height="6.38896" transform="rotate(45 22 13.4455)" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </button>

              {/* Wishlist */}
              <Link 
                to="/wishlist" 
                className={`transition-colors duration-300 relative ${
                  isHomePage 
                ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                : 'text-gray-800 hover:text-gray-600'
                }`}
              >
              <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-orange-500 text-white text-[10px] sm:text-xs rounded-full min-w-[18px] sm:min-w-5 h-[18px] sm:h-5 px-1 sm:px-[6px] flex items-center justify-center font-medium">
                  {count}
                </span>
              )}
            </Link>

              {/* Cart */}
            <button
                className={`transition-colors duration-300 relative ${
                  isHomePage 
                  ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                  : 'text-gray-800 hover:text-gray-600'
                }`}
              onClick={() => navigate('/cart')}
                aria-label="Cart"
            >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 27 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26.6647 0L26.0548 2.27873H23.6662L23.0589 4.55493L22.5176 6.58047L21.8417 9.11239L21.303 11.1379L20.2205 15.189H4.46064L3.60938 13.1635H18.2207L18.7619 11.1379L19.3006 9.11239L19.9765 6.58047L20.5178 4.55493L21.1251 2.27873L21.7324 0H26.6647Z" fill="currentColor"/>
                <path d="M0 4.55469H18.4534L17.9147 6.58023H0.851266L0 4.55469Z" fill="currentColor"/>
                <path d="M1.91406 8.85938H17.2394L16.6981 10.8849H2.76279L1.91406 8.85938Z" fill="currentColor"/>
                <path d="M9.56783 19.9978C10.5502 19.9978 11.3466 19.2043 11.3466 18.2255C11.3466 17.2466 10.5502 16.4531 9.56783 16.4531C8.58544 16.4531 7.78906 17.2466 7.78906 18.2255C7.78906 19.2043 8.58544 19.9978 9.56783 19.9978Z" fill="currentColor"/>
                <path d="M14.9047 19.9978C15.8871 19.9978 16.6835 19.2043 16.6835 18.2255C16.6835 17.2466 15.8871 16.4531 14.9047 16.4531C13.9224 16.4531 13.126 17.2466 13.126 18.2255C13.126 19.2043 13.9224 19.9978 14.9047 19.9978Z" fill="currentColor"/>
              </svg>
              {items.length > 0 && (
                <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-orange-500 text-white text-[10px] sm:text-xs rounded-full min-w-[18px] sm:min-w-5 h-[18px] sm:h-5 px-1 sm:px-[6px] flex items-center justify-center font-medium">
                  {items.reduce((sum, i) => sum + i.qty, 0)}
                </span>
              )}
            </button>

              {/* Mobile Menu Toggle */}
            <button
                className={`lg:hidden transition-colors duration-300 ${
                  isHomePage 
                  ? 'text-white group-hover:text-gray-800 hover:text-gray-600' 
                  : 'text-gray-800 hover:text-gray-600'
                }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      </header>

      {/* Mobile Navigation - Slide-in Menu (Outside header for proper z-index) */}
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0  z-[60] lg:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
          
          {/* Slide-in Menu */}
          <div className="fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-white shadow-2xl z-[70] lg:hidden flex flex-col transform translate-x-0 transition-transform duration-300 ease-in-out">
            {/* Menu Header */}
            <div className="flex-shrink-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              {/* <h2 className="text-lg font-bold text-gray-900">Categories</h2> */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            {/* Menu Content - Profile and Categories - Scrollable */}
            <nav className="flex-1 overflow-y-auto overscroll-contain px-6 py-4 pb-6" style={{ WebkitOverflowScrolling: 'touch', scrollBehavior: 'smooth' }}>
              {/* Profile Section */}
              <div className="mb-4 pb-4 border-b border-gray-200">
                <button
                  onClick={() => { 
                    setIsMenuOpen(false); 
                    navigate(user ? '/profile' : '/login'); 
                  }}
                  className="flex items-center w-full text-left transition-colors duration-200 text-sm font-medium tracking-wider py-3 px-4 rounded-lg hover:bg-gray-100 text-gray-800 hover:text-[#D2691E]"
                >
                  <svg className="w-7 h-7 sm:w-8 sm:h-8 mr-3 flex-shrink-0" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M30 31.9609V29.9609V25.9609H26H18H14V29.9609V31.9609" stroke="currentColor" strokeWidth="2"/>
                    <rect x="22" y="13.4455" width="6.38896" height="6.38896" transform="rotate(45 22 13.4455)" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  <span>{user ? 'Profile' : 'LOGIN'}</span>
                </button>
              </div>

              {/* Categories Section */}
              <div>
                {/* <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 px-4">Categories</h3> */}
                {loading ? (
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <div key={i} className="h-12 bg-gray-200 animate-pulse rounded"></div>
                    ))}
                  </div>
                ) : categories.length > 0 ? (
                  <div className="space-y-1">
                    {/* Display ALL categories in hamburger menu (not limited like desktop) */}
                    {categories.map((category, index) => {
                      console.log(`Category ${index}:`, category);
                      return (
                        <button
                          key={category._id || category.id || `category-${index}`}
                          onClick={() => { 
                            setIsMenuOpen(false); 
                            navigate(`/category/${category._id || category.id}`); 
                          }}
                          className="block w-full text-left transition-colors duration-200 text-sm font-medium tracking-wider py-3 px-4 rounded-lg hover:bg-gray-100 text-gray-800 hover:text-[#D2691E]"
                        >
                          {(category.name || category.categoryName || 'Category').toUpperCase()}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 py-4 text-center">
                    <p>No categories available</p>
                    <p className="text-xs mt-2 text-gray-400">Loading: {loading ? 'Yes' : 'No'}</p>
                    <p className="text-xs mt-1 text-gray-400">Categories count: {categories.length}</p>
                  </div>
                )}
              </div>
            </nav>
          </div>
        </>
      )}

      {/* Search Overlay */}
      <SearchOverlay open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;
