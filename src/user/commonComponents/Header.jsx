import React, { useState, useEffect } from "react";
import { Heart, Menu, X, ChevronDown } from "lucide-react";
import SearchOverlay from "./SearchOverlay";
import { categoryApi, subCategoryApi } from "../services/headerApi";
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
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [subcategories, setSubcategories] = useState({});
  const [loadingSubcategories, setLoadingSubcategories] = useState({});
  
  const location = useLocation();
  const navigate = useNavigate();
  const { count } = useWishlist();
  const { items } = useCart();
  const { user } = useAuth();

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const response = await categoryApi.getAllCategories();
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

  // Fetch subcategories
  const fetchSubcategories = async (categoryId) => {
    if (subcategories[categoryId]) return;

    try {
      setLoadingSubcategories(prev => ({ ...prev, [categoryId]: true }));
      const response = await subCategoryApi.getSubCategoriesByCategory(categoryId);
      setSubcategories(prev => ({
        ...prev,
        [categoryId]: response?.subCategories || []
      }));
    } catch (error) {
      console.error('Error fetching subcategories:', error);
      setSubcategories(prev => ({
        ...prev,
        [categoryId]: []
      }));
    } finally {
      setLoadingSubcategories(prev => ({ ...prev, [categoryId]: false }));
    }
  };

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

  return (
    <>
      <header 
        className={`
          group fixed top-0 left-0 right-0 w-full z-50
          transition-all duration-300 ease-in-out
          ${isVisible ? 'translate-y-0' : '-translate-y-full'}
        `}
        style={{
          backgroundColor: 'transparent',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = 'white';
          e.currentTarget.style.boxShadow = '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button 
              onClick={() => navigate('/')}
              className="flex items-center text-white group-hover:text-gray-800 transition-colors duration-300"
            >
              <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-3">
                <path d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z" fill="currentColor"/>
                <path d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z" fill="currentColor"/>
              </svg>
              <div>
                <div className="text-xl font-bold tracking-widest">MAAHI</div>
                <div className="text-xs font-light tracking-wider opacity-80">LIFESTYLE</div>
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
                  <div 
                    key={category._id} 
                    className="relative"
                    onMouseEnter={() => {
                      setHoveredCategory(category._id);
                      fetchSubcategories(category._id);
                    }}
                    onMouseLeave={() => setHoveredCategory(null)}
                  >
                    <button
                      onClick={() => navigate(`/category/${category._id}`)}
                      className="text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm tracking-wider font-medium flex items-center gap-1"
                    >
                      {category.name.toUpperCase()}
                      <ChevronDown className="w-3 h-3" />
                    </button>
                    
                    {/* Dropdown Menu */}
                    {hoveredCategory === category._id && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50">
                        <div className="px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
                          {category.name}
                        </div>
                        
                        <div className="px-4 py-2">
                          <div className="text-xs font-medium text-gray-700 mb-2">Subcategories</div>
                          {loadingSubcategories[category._id] ? (
                            <div className="space-y-1">
                              {[1, 2, 3].map((i) => (
                                <div key={i} className="h-3 w-24 bg-gray-200 animate-pulse rounded"></div>
                              ))}
                            </div>
                          ) : subcategories[category._id] && subcategories[category._id].length > 0 ? (
                            <div className="space-y-1">
                              {subcategories[category._id].map((subcategory) => (
                                <button
                                  key={subcategory._id}
                                  onClick={() => navigate(`/subcategory/${subcategory._id}`)}
                                  className="block w-full text-left px-2 py-1 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded"
                                >
                                  {subcategory.name}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <div className="text-xs text-gray-500">No subcategories available</div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-sm text-gray-500">No categories available</div>
              )}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-8">
              {/* Search */}
              <button
                className="text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search"
              >
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M33.5917 23.2919L27.9531 23.321C28.0784 22.7959 28.1652 22.2416 28.2037 21.6776L33.582 21.6484V23.2919H33.5917Z" fill="currentColor"/>
                  <path d="M33.5803 14.9844V16.6278H27.1995C26.9104 16.0541 26.573 15.4998 26.1875 14.9844H33.5803Z" fill="currentColor"/>
                  <path d="M33.5811 28.3359V29.9794H31.2197L29.5137 28.3359H33.5811Z" fill="currentColor"/>
                  <path d="M17.8029 28.2288C21.8897 28.2288 25.2053 25.0392 25.2053 21.1105C25.2053 17.1818 21.8993 13.9922 17.8029 13.9922C13.7065 13.9922 10.4102 17.1721 10.4102 21.1105C10.4102 25.0489 13.7258 28.2288 17.8126 28.2288H17.8029Z" stroke="currentColor" strokeWidth="1.69" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M27.0564 30.011L23.0371 26.1406" stroke="currentColor" strokeWidth="1.69" strokeLinecap="square" strokeLinejoin="round"/>
                </svg>
              </button>

              {/* Profile */}
              <button
                className="text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300"
                onClick={() => navigate(user ? '/profile' : '/login')}
                title={user ? 'Profile' : 'Login'}
                aria-label={user ? 'Profile' : 'Login'}
              >
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M30 31.9609V29.9609V25.9609H26H18H14V29.9609V31.9609" stroke="currentColor" strokeWidth="2"/>
                  <rect x="22" y="13.4455" width="6.38896" height="6.38896" transform="rotate(45 22 13.4455)" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </button>

              {/* Wishlist */}
              <Link 
                to="/wishlist" 
                className="text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300 relative"
              >
                <Heart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full min-w-5 h-5 px-[6px] flex items-center justify-center font-medium">
                    {count}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                className="text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300 relative"
                onClick={() => navigate('/cart')}
                aria-label="Cart"
              >
                <svg width="20" height="20" viewBox="0 0 27 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M26.6647 0L26.0548 2.27873H23.6662L23.0589 4.55493L22.5176 6.58047L21.8417 9.11239L21.303 11.1379L20.2205 15.189H4.46064L3.60938 13.1635H18.2207L18.7619 11.1379L19.3006 9.11239L19.9765 6.58047L20.5178 4.55493L21.1251 2.27873L21.7324 0H26.6647Z" fill="currentColor"/>
                  <path d="M0 4.55469H18.4534L17.9147 6.58023H0.851266L0 4.55469Z" fill="currentColor"/>
                  <path d="M1.91406 8.85938H17.2394L16.6981 10.8849H2.76279L1.91406 8.85938Z" fill="currentColor"/>
                  <path d="M9.56783 19.9978C10.5502 19.9978 11.3466 19.2043 11.3466 18.2255C11.3466 17.2466 10.5502 16.4531 9.56783 16.4531C8.58544 16.4531 7.78906 17.2466 7.78906 18.2255C7.78906 19.2043 8.58544 19.9978 9.56783 19.9978Z" fill="currentColor"/>
                  <path d="M14.9047 19.9978C15.8871 19.9978 16.6835 19.2043 16.6835 18.2255C16.6835 17.2466 15.8871 16.4531 14.9047 16.4531C13.9224 16.4531 13.126 17.2466 13.126 18.2255C13.126 19.2043 13.9224 19.9978 14.9047 19.9978Z" fill="currentColor"/>
                </svg>
                {items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full min-w-5 h-5 px-[6px] flex items-center justify-center font-medium">
                    {items.reduce((sum, i) => sum + i.qty, 0)}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Menu"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-white/10 group-hover:border-gray-200">
            <nav className="container mx-auto px-6 py-4 space-y-3">
              {loading ? (
                <div className="space-y-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-4 w-32 bg-gray-300 animate-pulse rounded"></div>
                  ))}
                </div>
              ) : categories.length > 0 ? (
                categories.map((category) => (
                  <button
                    key={category._id}
                    onClick={() => { 
                      setIsMenuOpen(false); 
                      navigate(`/category/${category._id}`); 
                    }}
                    className="block w-full text-left text-white group-hover:text-gray-800 hover:text-gray-600 transition-colors duration-300 text-sm tracking-wider py-2"
                  >
                    {category.name.toUpperCase()}
                  </button>
                ))
              ) : (
                <div className="text-sm text-gray-500">No categories available</div>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Search Overlay */}
      <SearchOverlay open={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;
