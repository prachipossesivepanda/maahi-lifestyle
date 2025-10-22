import React from "react";

const Button = ({ children, className = "", variant = "default", ...props }) => {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-10 px-4 py-2";
  const variants = {
    default: "bg-black text-white hover:bg-gray-800 focus:ring-gray-300",
    outline: "border bg-white hover:bg-gray-50",
    destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-300",
    secondary: "bg-gray-100 hover:bg-gray-200",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;



