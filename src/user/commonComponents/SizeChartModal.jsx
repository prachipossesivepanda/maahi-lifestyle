import React, { useState, useEffect } from "react";
import { X, Heart, ShoppingCart } from "lucide-react";

const SizeChartModal = ({ open, onClose, sizeChart = [], howToMeasure = [] }) => {
	const [activeTab, setActiveTab] = useState('inches');
	const [selectedSizes, setSelectedSizes] = useState(['S']);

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

	if (!open) return null;

	// Convert backend size chart data to the format expected by the component
	const rowsInches = sizeChart.length > 0 ? sizeChart.map(item => {
		const inchesData = item.inches || {};
		return {
			size: item.size,
			...inchesData // Spread all inch measurements (chest, length, etc.)
		};
	}) : [
		{ size: 'S', chest: 41, shoulder: 17, length: 28 },
		{ size: 'M', chest: 42, shoulder: 18, length: 29 },
		{ size: 'L', chest: 44, shoulder: 19, length: 30 },
		{ size: 'XL', chest: 46, shoulder: 20, length: 31 },
		{ size: 'XXL', chest: 48, shoulder: 21, length: 32 },
		{ size: '3XL', chest: 50, shoulder: 22, length: 33 },
	];

	const rowsCM = sizeChart.length > 0 ? sizeChart.map(item => {
		const cmData = item.cm || {};
		return {
			size: item.size,
			...cmData // Spread all cm measurements (chest, length, etc.)
		};
	}) : [
		{ size: 'S', chest: 104, shoulder: 43, length: 71 },
		{ size: 'M', chest: 107, shoulder: 46, length: 74 },
		{ size: 'L', chest: 112, shoulder: 48, length: 76 },
		{ size: 'XL', chest: 117, shoulder: 51, length: 79 },
		{ size: 'XXL', chest: 122, shoulder: 53, length: 81 },
		{ size: '3XL', chest: 127, shoulder: 56, length: 84 },
	];

	const toggleSize = (size) => {
		setSelectedSizes((prev) =>
			prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
		);
	};

	const currentRows = activeTab === 'inches' ? rowsInches : rowsCM;

	return (
		<>
			<style jsx>{`
				.hide-scrollbar::-webkit-scrollbar {
					display: none;
				}
			`}</style>
			<div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
				<div className="absolute inset-0 bg-black/40" onClick={onClose} />
				<div 
					className="relative bg-white w-[600px] h-[1275px] max-h-[90vh] max-w-[95vw] rounded-lg shadow-xl overflow-y-auto hide-scrollbar animate-in fade-in-0 zoom-in-95 duration-200"
					style={{
						scrollbarWidth: 'none', // Firefox
						msOverflowStyle: 'none', // IE and Edge
					}}
					onClick={(e) => e.stopPropagation()}
				>
				{/* Header */}
				<div className="flex items-center justify-between p-6 border-b border-gray-200">
					<h2 className="text-lg font-bold text-black uppercase">SIZE CHART</h2>
					<button onClick={onClose} aria-label="Close" className="text-gray-600 hover:text-gray-900">
						<X className="w-5 h-5" />
					</button>
				</div>

				{/* Tabs */}
				<div className="flex items-center gap-8 px-6 py-4 border-b border-gray-200">
					<button
						onClick={() => setActiveTab('inches')}
						className={`text-sm font-medium pb-2 ${
							activeTab === 'inches'
								? 'text-black border-b-2 border-orange-500'
								: 'text-gray-400'
						}`}
					>
						In Inches
					</button>
					<button
						onClick={() => setActiveTab('cm')}
						className={`text-sm font-medium pb-2 ${
							activeTab === 'cm'
								? 'text-black border-b-2 border-orange-500'
								: 'text-gray-400'
						}`}
					>
						In CM
					</button>
				</div>

				{/* Table */}
				<div className="px-6 py-4">
					{/* Table Headers */}
					<div className="grid grid-cols-5 gap-4 mb-4">
						<div className="col-span-1"></div>
						<div className="col-span-1 text-sm font-bold text-black">Size</div>
						<div className="col-span-1 text-sm font-bold text-black">Chest</div>
						<div className="col-span-1 text-sm font-bold text-black">Shoulder</div>
						<div className="col-span-1 text-sm font-bold text-black">Length</div>
					</div>

					{/* Table Rows */}
					<div className="space-y-0">
						{currentRows.map((row, index) => {
							const checked = selectedSizes.includes(row.size);
							return (
								<div key={row.size} className={`grid grid-cols-5 gap-4 py-3 ${index < currentRows.length - 1 ? 'border-b border-gray-200' : ''}`}>
									<div className="col-span-1 flex items-center">
										<input
											type="checkbox"
											checked={checked}
											onChange={() => toggleSize(row.size)}
											className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
										/>
									</div>
									<div className="col-span-1 text-sm text-black">{row.size}</div>
									<div className="col-span-1 text-sm text-black">{row.chest}</div>
									<div className="col-span-1 text-sm text-black">{row.shoulder}</div>
									<div className="col-span-1 text-sm text-black">{row.length}</div>
								</div>
							);
						})}
					</div>
				</div>

				{/* How to Measure Section */}
				<div className="px-6 py-6">
					<div className="bg-yellow-100 px-4 py-2 mb-4">
						<h3 className="text-sm font-semibold text-black">How to Measure</h3>
					</div>
					<div className="space-y-3 text-sm text-black">
						{howToMeasure.length > 0 ? (
							howToMeasure.map((measure, index) => (
								<div key={index}>
									{Object.entries(measure).map(([key, value]) => (
										<div key={key}>
											<span className="font-semibold">{key}:</span> {value}
										</div>
									))}
								</div>
							))
						) : (
							<>
								<div>
									<span className="font-semibold">Chest:</span> Measure around the body under the arms at the fullest part of the chest with your arms relaxed at both sides.
								</div>
								<div>
									<span className="font-semibold">Shoulder:</span> Measure the shoulder at the back, from edge to edge with arms relaxed on both sides.
								</div>
								<div>
									<span className="font-semibold">Length:</span> Measure from the highest point of the shoulder seam to the bottom hem of the garment.
								</div>
							</>
						)}
					</div>
				</div>

				{/* Action Buttons */}
				<div className="p-6 bg-white border-t border-gray-200">
					<div className="grid grid-cols-2 gap-4">
						<button className="h-12 rounded border border-gray-300 text-black hover:bg-gray-50 flex items-center justify-center gap-2 font-medium text-sm">
							<Heart className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} />
							WISHLIST
						</button>
						<button className="h-12 rounded bg-black text-white hover:bg-gray-800 flex items-center justify-center gap-2 font-medium text-sm">
							<ShoppingCart className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} />
							ADD TO CART
						</button>
					</div>
				</div>
			</div>
		</div>
		</>
	);
};

export default SizeChartModal;


