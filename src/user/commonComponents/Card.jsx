import React from "react";

export const Card = ({ className = "", children }) => (
  <div className={`rounded bg-white text-gray-900 ${className}`}>{children}</div>
);

export const CardHeader = ({ className = "", children }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);

export const CardContent = ({ className = "", children }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);

export const CardFooter = ({ className = "", children }) => (
  <div className={`p-4 ${className}`}>{children}</div>
);

export const CardTitle = ({ className = "", children }) => (
  <div className={`text-base font-semibold ${className}`}>{children}</div>
);

export const CardDescription = ({ className = "", children }) => (
  <div className={`text-sm text-gray-600 ${className}`}>{children}</div>
);

export default Card;


