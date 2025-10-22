import React from "react";

const ViewAllButton = ({ 
  text = "VIEW ALL", 
  variant = "default", 
  onClick, 
  className = "",
  size = "md",
  href = null,
  navigateTo = null
}) => {
  const baseClasses = "px-6 py-2 border border-gray-800 rounded bg-white text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] hover:bg-gray-900 hover:text-white transition-all duration-300";
  
  const variants = {
    default: "px-6 py-2 border border-gray-800 rounded bg-white text-gray-900 uppercase tracking-[0.2em] text-xs md:text-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.15)] hover:bg-gray-900 hover:text-white transition-all duration-300",
    dark: "bg-black text-white px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-wider rounded-sm hover:bg-gray-800 transition-colors duration-300 shadow-lg",
    products: "bg-black text-white px-6 sm:px-8 py-2 sm:py-3 text-xs sm:text-sm font-medium uppercase tracking-wider rounded-sm hover:bg-gray-800 transition-colors duration-300 shadow-lg"
  };
  
  const sizes = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-6 py-2 text-xs md:text-sm",
    lg: "px-8 py-3 text-sm md:text-base"
  };

  const buttonClasses = `${variants[variant]} ${sizes[size]} ${className}`;

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
    if (navigateTo) {
      window.location.href = navigateTo;
    }
  };

  if (href) {
    return (
      <a 
        href={href}
        className={buttonClasses}
      >
        {text}
      </a>
    );
  }

  return (
    <button 
      className={buttonClasses}
      onClick={handleClick}
    >
      {text}
    </button>
  );
};

export default ViewAllButton;

