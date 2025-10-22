import React from "react";
import { Shirt } from "lucide-react";

const TryBeforeButton = ({ onClick, className = "" }) => {
	return (
		<button
			onClick={onClick}
			className={`trybefore-btn inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-white font-medium transition-transform duration-200 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-white/50 ${className}`}
		>
			<Shirt size={18} className="text-white" />
			<span>TRY BEFORE YOU BUY</span>
		</button>
	);
};

export default TryBeforeButton;


