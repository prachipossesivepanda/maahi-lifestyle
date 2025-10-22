import React from 'react';
import { Link } from 'react-router-dom';
// import insta from '../../../public/assets/user/footer/insta.svg';

const Footer = () => {
  return (
    <footer className="text-white py-12" style={{ backgroundColor: '#1A1A1A', fontFamily: 'Poppins, sans-serif' }}>
      <div className="container mx-auto pl-8 pr-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section - "FOR EVERY SHADES OF YOU" */}
          <div className="lg:col-span-1">
            {/* MAAHI Logo and Tagline in same line */}
            <div className="flex items-center mb-6">
              <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-4 flex-shrink-0">
                <path d="M70.6712 49.784L67.2053 58.438L59.529 46.366L57.7605 43.5858L49.1992 30.1206L41.4241 43.5858H40L48.4532 28.9483L52.7207 21.5547L53.4667 22.727L66.7296 43.5858L68.498 46.366L70.6712 49.784Z" fill="white"/>
                <path d="M90.1377 43.5117L85.7883 51.0443L81.5208 58.438L80.7748 57.2657L63.5703 30.2087L67.0362 21.5547L85.0423 49.872L88.7152 43.5117H90.1377Z" fill="white"/>
              </svg>
              <div className="text-sm font-bold tracking-wide text-white leading-tight uppercase flex-1 flex items-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
                FOR EVERY SHADES OF YOU
              </div>
            </div>
            <p className="text-gray-300 text-xs leading-relaxed">
              Maahi is where timeless craftsmanship meets contemporary elegance. 
              Trusted by boutiques across India, Maahi is your partner in quality, style, and simplicity.
            </p>
          </div>

          {/* Legal Section */}
          <div>
            <h4 className="font-bold text-base mb-6 text-white uppercase tracking-wide">LEGAL</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/terms" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/returns" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  Return & Exchange Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="font-bold text-base mb-6 text-white uppercase tracking-wide">QUICK LINKS</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/track-order" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  Track My Order
                </Link>
              </li>
              <li>
                <Link to="/order-history" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  Order History
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs block">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay Connected / Reach Us Section */}
          <div>
            <h4 className="font-bold text-base mb-4 text-white uppercase tracking-wide">STAY CONNECTED</h4>
            <div className="mb-8">
              <p className="text-gray-300 text-xs mb-2">Write to us at:</p>
              <a href="mailto:helpdesk@maahi.in" className="text-gray-300 hover:text-white transition-colors duration-300 text-xs">
                helpdesk@maahi.in
              </a>
            </div>
            
            <h4 className="font-bold text-base mb-4 text-white uppercase tracking-wide">REACH US</h4>
            <div className="flex space-x-4">
              {/* Facebook Icon */}
              <a href="#" aria-label="Facebook" className="hover:opacity-90 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#1877F2"/>
                  <path fill="#fff" d="M13.65 8.5h1.68V6.2c-.29-.04-.98-.1-1.86-.1-1.84 0-3.1 1.12-3.1 3.18V11H8.3v2.5h2.07V20h2.55v-6.5h2.2l.4-2.5h-2.6V9.57c0-.7.2-1.07 1.13-1.07z"/>
                </svg>
              </a>
              
              {/* Instagram Icon */}
              <a href="#" aria-label="Instagram" className="hover:opacity-90 transition-opacity">
              <img 
    src="/assets/user/footer/insta.svg" // Path from public folder
    alt="Instagram" 
    className="w-6 h-6"   // adjust size (24px = same as other icons)
  />
              </a>
              
              {/* WhatsApp Icon */}
              <a href="#" aria-label="WhatsApp" className="hover:opacity-90 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" fill="#25D366"/>
                  <path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
