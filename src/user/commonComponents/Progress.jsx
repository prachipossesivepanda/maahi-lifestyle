import React from "react";

const Progress = ({ value = 0, className = "" }) => {
  const pct = Math.max(0, Math.min(100, Number(value) || 0));
  return (
    <div className={`w-full h-2 bg-gray-200 rounded ${className}`}>
      <div className="h-full bg-orange-500 rounded" style={{ width: `${pct}%` }} />
    </div>
  );
};

export default Progress;



