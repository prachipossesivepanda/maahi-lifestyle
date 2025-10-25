import React, { useState, useEffect } from "react";
import { X, Heart, ShoppingCart } from "lucide-react";

const SizeChartModal = ({ open, onClose, sizeChart = [], howToMeasure = [] }) => {
	const [activeTab, setActiveTab] = useState('inches');
	const [selectedSizes, setSelectedSizes] = useState([]);

	// Prevent body scroll when modal is open
	useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'unset';
		}

		// Cleanup on unmount
		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [open]);

	// Handle ESC key press
	useEffect(() => {
		const handleEscKey = (event) => {
			if (event.key === 'Escape') {
				onClose();
			}
		};

		if (open) {
			document.addEventListener('keydown', handleEscKey);
		}

		return () => {
			document.removeEventListener('keydown', handleEscKey);
		};
	}, [open, onClose]);

	// Convert backend size chart data to the format expected by the component
	const rowsInches = sizeChart.length > 0 ? sizeChart.map(item => {
		const inchesData = item.inches || {};
		return {
			size: item.size,
			available: item.available !== false, // Default to available unless explicitly false
			...inchesData // Spread all inch measurements (chest, length, etc.)
		};
	}) : [
		{ size: 'XS', chest: 38, shoulder: 16, length: 27, available: false },
		{ size: 'S', chest: 40, shoulder: 17, length: 28, available: true },
		{ size: 'M', chest: 42, shoulder: 18, length: 29, available: true },
		{ size: 'L', chest: 44, shoulder: 19, length: 30, available: true },
		{ size: 'XL', chest: 46, shoulder: 20, length: 31, available: true },
		{ size: '2XL', chest: 48, shoulder: 21, length: 32, available: true },
		{ size: '3XL', chest: 50, shoulder: 22, length: 33, available: true },
	];

	const rowsCM = sizeChart.length > 0 ? sizeChart.map(item => {
		const cmData = item.cm || {};
		return {
			size: item.size,
			available: item.available !== false, // Default to available unless explicitly false
			...cmData // Spread all cm measurements (chest, length, etc.)
		};
	}) : [
		{ size: 'XS', chest: 97, shoulder: 41, length: 69, available: false },
		{ size: 'S', chest: 102, shoulder: 43, length: 71, available: true },
		{ size: 'M', chest: 107, shoulder: 46, length: 74, available: true },
		{ size: 'L', chest: 112, shoulder: 48, length: 76, available: true },
		{ size: 'XL', chest: 117, shoulder: 51, length: 79, available: true },
		{ size: '2XL', chest: 122, shoulder: 53, length: 81, available: true },
		{ size: '3XL', chest: 127, shoulder: 56, length: 84, available: true },
	];

	const toggleSize = (size) => {
		setSelectedSizes((prev) =>
			prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
		);
	};

	const currentRows = activeTab === 'inches' ? rowsInches : rowsCM;

	return (
		<div className={`fixed inset-0 z-50 transition-opacity duration-700 ease-in-out ${
			open ? 'opacity-100' : 'opacity-0 pointer-events-none'
		}`}>
			{/* Backdrop */}
			<div 
				className="absolute inset-0 bg-black bg-opacity-50 transition-opacity duration-700 ease-in-out"
				onClick={onClose}
			/>
			
			{/* Modal Content */}
			<div className={`absolute top-20 right-0 w-[45%] h-screen bg-white transform transition-transform duration-700 ease-in-out ${
				open ? 'translate-x-0' : 'translate-x-full'
			}`}>
				<div className="h-full flex flex-col">
					{/* Header */}
					<div className="flex items-center gap-2 p-3 border-b border-gray-200">
						<button
							onClick={onClose}
							className="text-gray-600 hover:text-gray-900"
						>
							<X className="w-3 h-3" />
						</button>
						<h2 className="text-sm font-bold text-gray-800 uppercase">SIZE CHART</h2>
					</div>

					{/* Tabs */}
					<div className="flex items-center gap-6 px-4 py-2 border-b border-gray-200">
						<button
							onClick={() => setActiveTab('inches')}
							className={`text-xs font-medium pb-1 ${
								activeTab === 'inches'
									? 'text-black border-b-2 border-[#D2691E]'
									: 'text-gray-400'
							}`}
						>
							In Inches
						</button>
						<button
							onClick={() => setActiveTab('cm')}
							className={`text-xs font-medium pb-1 ${
								activeTab === 'cm'
									? 'text-black border-b-2 border-[#D2691E]'
									: 'text-gray-400'
							}`}
						>
							In CM
						</button>
					</div>

					{/* Content */}
					<div className="flex-1 overflow-y-auto p-4">
						{/* Table Headers */}
						<div className="grid grid-cols-5 gap-2 mb-2">
							<div className="col-span-1"></div>
							<div className="text-xs font-bold text-gray-800">Size</div>
							<div className="text-xs font-bold text-gray-800">Chest</div>
							<div className="text-xs font-bold text-gray-800">Shoulder</div>
							<div className="text-xs font-bold text-gray-800">Length</div>
						</div>

						{/* Table Rows */}
						<div className="space-y-0">
							{currentRows.map((row, index) => {
								const checked = selectedSizes.includes(row.size);
								const isAvailable = row.available !== false;
								return (
									<div key={row.size} className={`grid grid-cols-5 gap-2 py-1 ${index < currentRows.length - 1 ? 'border-b border-gray-200' : ''}`}>
										<div className="col-span-1 flex items-center">
											<input
												type="checkbox"
												checked={checked}
												onChange={() => toggleSize(row.size)}
												disabled={!isAvailable}
												className="w-3 h-3 text-[#D2691E] border-gray-300 rounded focus:ring-[#D2691E] disabled:opacity-50 disabled:cursor-not-allowed"
											/>
										</div>
										<div className={`text-xs ${isAvailable ? 'text-gray-800' : 'text-gray-400 line-through'}`}>{row.size}</div>
										<div className={`text-xs ${isAvailable ? 'text-gray-800' : 'text-gray-400 line-through'}`}>{row.chest}</div>
										<div className={`text-xs ${isAvailable ? 'text-gray-800' : 'text-gray-400 line-through'}`}>{row.shoulder}</div>
										<div className={`text-xs ${isAvailable ? 'text-gray-800' : 'text-gray-400 line-through'}`}>{row.length}</div>
									</div>
								);
							})}
						</div>

						{/* How to Measure Section */}
						<div className="mt-4">
							<div className="px-3 py-2 mb-2" style={{backgroundColor: '#D2691E1A'}}>
								<h3 className="text-xs font-bold text-gray-800">How to Measure</h3>
							</div>
							<div className="space-y-1 text-xs text-gray-800">
								{howToMeasure.length > 0 ? (
									howToMeasure.map((measure, index) => (
										<div key={index}>
											{Object.entries(measure).map(([key, value]) => (
												<div key={key}>
													<span className="font-bold">{key}:</span> {value}
												</div>
											))}
										</div>
									))
								) : (
									<>
										<div>
											<span className="font-bold">Chest:</span> Measure around the body under the arms at the fullest part of the chest with your arms relaxed at both sides.
										</div>
										<div>
											<span className="font-bold">Shoulder:</span> Measure the shoulder at the back, from edge to edge with arms relaxed on both sides.
										</div>
										<div>
											<span className="font-bold">Length:</span> Measure from the highest point of the shoulder seam to the bottom hem of the garment.
										</div>
									</>
								)}
							</div>
						</div>

						{/* Action Buttons */}
						<div className="mt-4 grid grid-cols-2 gap-3">
							<button className="h-8 border flex items-center justify-center gap-1 font-medium text-xs transition-colors bg-white border-black text-black hover:bg-gray-50 hover:border-[#D2691E] hover:text-[#D2691E]">
								<Heart className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} />
								WISHLIST
							</button>
							<button 
								disabled={selectedSizes.length === 0}
								className={`h-8 flex items-center justify-center gap-1 font-medium text-xs transition-colors ${
									selectedSizes.length === 0 
										? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
										: 'bg-black text-white hover:bg-[#D2691E]'
								}`}
							>
								<svg width="12" height="12" viewBox="0 0 27 20" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M26.6647 0L26.0548 2.27873H23.6662L23.0589 4.55493L22.5176 6.58047L21.8417 9.11239L21.303 11.1379L20.2205 15.189H4.46064L3.60938 13.1635H18.2207L18.7619 11.1379L19.3006 9.11239L19.9765 6.58047L20.5178 4.55493L21.1251 2.27873L21.7324 0H26.6647Z" fill="currentColor"/>
									<path d="M0 4.55469H18.4534L17.9147 6.58023H0.851266L0 4.55469Z" fill="currentColor"/>
									<path d="M1.91406 8.85938H17.2394L16.6981 10.8849H2.76279L1.91406 8.85938Z" fill="currentColor"/>
									<path d="M9.56783 19.9978C10.5502 19.9978 11.3466 19.2043 11.3466 18.2255C11.3466 17.2466 10.5502 16.4531 9.56783 16.4531C8.58544 16.4531 7.78906 17.2466 7.78906 18.2255C7.78906 19.2043 8.58544 19.9978 9.56783 19.9978Z" fill="currentColor"/>
									<path d="M14.9047 19.9978C15.8871 19.9978 16.6835 19.2043 16.6835 18.2255C16.6835 17.2466 15.8871 16.4531 14.9047 16.4531C13.9224 16.4531 13.126 17.2466 13.126 18.2255C13.126 19.2043 13.9224 19.9978 14.9047 19.9978Z" fill="currentColor"/>
								</svg>
								ADD TO CART
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SizeChartModal;