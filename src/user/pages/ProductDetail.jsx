import React, { useMemo, useState, useEffect } from "react";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Heart, Star, ShoppingCart, Plus, Minus } from "lucide-react";
import TryBeforeButton from "../commonComponents/TryBeforeButton";
import SizeChartModal from "../commonComponents/SizeChartModal";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useAuthGuard } from "../hooks/useAuthGuard.js";
import ProductCard from "../commonComponents/ProductCard.jsx";
import mostlyBoughtData from "./mostlyBoughtData.js";
import Layout from "../commonComponents/Layout";
import { apiService } from "../services/apiConnector";
import { itemDetailsApi } from "../services/itemDetailsApi";
import { couponApi } from "../services/couponApi";

const Rating = ({ value = 4.5, count = 121, reviews = 59 }) => {
	const stars = Array.from({ length: 5 }).map((_, i) => {
		const isFilled = i < Math.floor(value);
		const isHalfFilled = i === Math.floor(value) && value % 1 !== 0;
		
		return (
			<Star 
				key={i} 
				className={`w-3 h-3 sm:w-4 sm:h-4 ${
					isFilled || isHalfFilled 
						? 'fill-[#D2691E] text-[#D2691E]' 
						: 'text-gray-300'
				}`} 
			/>
		);
	});
	
	return (
		<div className="flex flex-wrap items-center gap-2 sm:gap-3">
			<span className="text-base sm:text-lg font-semibold text-gray-800">{value}</span>
			<div className="flex items-center">{stars}</div>
			<span className="text-xs sm:text-sm text-gray-600">{count} Ratings | {reviews} Reviews</span>
		</div>
	);
};

const Breadcrumbs = ({ trail = [] }) => (
	<nav className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 overflow-x-auto">
		<div className="flex items-center whitespace-nowrap">
			{trail.map((t, i) => (
				<span key={`${t}-${i}`}>
					{i > 0 && <span className="mx-1 sm:mx-2">/</span>}
					<span className={i === trail.length - 1 ? 'text-gray-900 font-medium' : ''}>{t}</span>
				</span>
			))}
		</div>
	</nav>
);

const ProductDetail = () => {
	const { state } = useLocation();
	const navigate = useNavigate();
	const { id: routeId } = useParams();
	const { isInWishlist, toggle } = useWishlist();
	const { isAuthenticated } = useAuth();
	const { addToCart, loading: cartLoading } = useCart();
	const { requireAuth } = useAuthGuard();

	const productFromState = state?.product;
	
	// State for dynamic data
	const [product, setProduct] = useState(null);
	const [itemDetails, setItemDetails] = useState(null);
	const [itemDetailsData, setItemDetailsData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	
	// Get product data from API or fallback to static data
	const productFromId = useMemo(() => {
		if (!routeId) return null;
		return mostlyBoughtData.find((p) => String(p.id) === String(routeId)) || null;
	}, [routeId]);

	const currentProduct = useMemo(() => productFromState || product || productFromId || {}, [productFromState, product, productFromId]);
	
	// State for selected color and size
	const [selectedColor, setSelectedColor] = useState(null);
	const [selectedSize, setSelectedSize] = useState(null);
	
	// Get images based on selected color or fallback to product images
	const images = useMemo(() => {
		if (selectedColor && itemDetails && itemDetails.length > 0) {
			// Find images for selected color
			for (const detail of itemDetails) {
				if (detail.imagesByColor && detail.imagesByColor.length > 0) {
					const colorEntry = detail.imagesByColor.find(entry => 
						entry.color.toLowerCase() === selectedColor.id.toLowerCase()
					);
					if (colorEntry && colorEntry.images && colorEntry.images.length > 0) {
						// Sort images by priority and return URLs
						return colorEntry.images
							.sort((a, b) => a.priority - b.priority)
							.map(img => img.url)
							.filter(Boolean);
					}
				}
			}
		}
		
		// Fallback to product images
		return currentProduct.images && currentProduct.images.length ? 
			currentProduct.images : 
			[currentProduct.image || currentProduct.imageUrl || currentProduct?.image]?.filter(Boolean);
	}, [selectedColor, itemDetails, currentProduct]);

	// Fetch product and item details from API
	useEffect(() => {
		const fetchProductData = async () => {
			if (!routeId) {
				setLoading(false);
				return;
			}

			try {
				setLoading(true);
				setError(null);
				
				console.log('🔍 Fetching product data for ID:', routeId);
				
				// Fetch product details from items API
				const productResponse = await apiService.get(`/items/${routeId}`);
				console.log('📦 Product API response:', productResponse);
				
				if (productResponse) {
					setProduct(productResponse);
				}
				
				// Fetch item details (colors, sizes, etc.)
				try {
					const itemDetailsResponse = await itemDetailsApi.getItemDetailsByItemId(routeId);
					console.log('🎨 Item details API response:', itemDetailsResponse);
					
					if (itemDetailsResponse?.data) {
						setItemDetails(itemDetailsResponse.data);
						setItemDetailsData(itemDetailsResponse.data[0]); // Store the first item detail for easy access
					}
				} catch (itemDetailsError) {
					console.warn('⚠️ Could not fetch item details:', itemDetailsError);
					// Item details are optional, continue without them
				}
				
			} catch (error) {
				console.error('❌ Error fetching product data:', error);
				setError('Failed to load product details');
			} finally {
				setLoading(false);
			}
		};

		fetchProductData();
	}, [routeId]);

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, [currentProduct?.id]);

	const [activeImg, setActiveImg] = useState(images[0]);
	useEffect(() => {
		setActiveImg(images[0]);
	}, [currentProduct?.id, images && images[0]]);
	
	// Auto-select first available color when item details are loaded
	useEffect(() => {
		if (itemDetails && itemDetails.length > 0 && !selectedColor) {
			// Find the first available color
			for (const detail of itemDetails) {
				if (detail.imagesByColor && detail.imagesByColor.length > 0) {
					const firstColorEntry = detail.imagesByColor[0];
					if (firstColorEntry) {
						setSelectedColor({
							id: firstColorEntry.color,
							label: firstColorEntry.color,
							color: firstColorEntry.hexCode || '#000000'
						});
						break;
					}
				}
			}
		}
	}, [itemDetails, selectedColor]);

	// Update images when color is selected
	useEffect(() => {
		if (selectedColor && itemDetails && itemDetails.length > 0) {
			// Find the selected color's images
			for (const detail of itemDetails) {
				if (detail.imagesByColor && detail.imagesByColor.length > 0) {
					const colorEntry = detail.imagesByColor.find(entry => 
						entry.color.toLowerCase() === selectedColor.id.toLowerCase()
					);
					if (colorEntry && colorEntry.images && colorEntry.images.length > 0) {
						// Sort images by priority and set the first one as active
						const sortedImages = colorEntry.images.sort((a, b) => a.priority - b.priority);
						if (sortedImages[0] && sortedImages[0].url) {
							setActiveImg(sortedImages[0].url);
						}
						break;
					}
				}
			}
		}
	}, [selectedColor, itemDetails]);
	
	// Get dynamic colors and sizes from item details
	const availableColors = useMemo(() => {
		if (itemDetails && itemDetails.length > 0) {
			// Extract colors from item details
			const colors = [];
			itemDetails.forEach(detail => {
				if (detail.imagesByColor && detail.imagesByColor.length > 0) {
					detail.imagesByColor.forEach(colorEntry => {
						colors.push({
							id: colorEntry.color,
							label: colorEntry.color,
							color: colorEntry.hexCode || '#000000',
							images: colorEntry.images || []
						});
					});
				}
			});
			return colors;
		}
		// Fallback to static colors
		return [
			{id:'Olive', label:'Olive', color:'#8B6F2D'},
			{id:'Maroon', label:'Maroon', color:'#7C1D1D'},
			{id:'Black', label:'Black', color:'#111111'},
			{id:'Navy', label:'Navy', color:'#0C3A5B'},
			{id:'Mustard', label:'Mustard', color:'#E2B12B'}
		];
	}, [itemDetails]);
	
	const availableSizes = useMemo(() => {
		if (itemDetails && itemDetails.length > 0) {
			// First try to get sizes for selected color
			if (selectedColor) {
				for (const detail of itemDetails) {
					if (detail.imagesByColor && detail.imagesByColor.length > 0) {
						const colorEntry = detail.imagesByColor.find(entry => 
							entry.color.toLowerCase() === selectedColor.id.toLowerCase()
						);
						if (colorEntry && colorEntry.sizes && colorEntry.sizes.length > 0) {
							return colorEntry.sizes.map(size => size.size);
						}
					}
				}
			}
			
			// If no selected color or no sizes found, get sizes from first available color
			for (const detail of itemDetails) {
				if (detail.imagesByColor && detail.imagesByColor.length > 0) {
					const firstColorEntry = detail.imagesByColor[0];
					if (firstColorEntry && firstColorEntry.sizes && firstColorEntry.sizes.length > 0) {
						return firstColorEntry.sizes.map(size => size.size);
					}
				}
			}
		}
		// Fallback to static sizes
		return ["XS","S","M","L","XL","2XL","3XL"];
	}, [itemDetails, selectedColor]);
	const [pincode, setPincode] = useState('');
	const [pinMsg, setPinMsg] = useState('');
	const [activeTab, setActiveTab] = useState('desc');
	const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);
	const [qty, setQty] = useState(1);
	
	// Coupon state
	const [couponCode, setCouponCode] = useState('');
	const [couponDiscount, setCouponDiscount] = useState(0);
	const [appliedCoupon, setAppliedCoupon] = useState(null);
	const [couponLoading, setCouponLoading] = useState(false);
	const [showCouponSection, setShowCouponSection] = useState(false);

	const breadcrumb = ["New Collection", "Hoodies", currentProduct.name || "Olive Oversized Hoodie"];

	const onCheckPincode = () => {
		if (!/^\d{6}$/.test(pincode)) {
			setPinMsg('Please enter a valid 6-digit pincode');
			return;
		}
		setPinMsg('Delivery available to this pincode (2-5 days)');
	};

	// Calculate prices with coupon discount
	const currentPrice = useMemo(() => {
		const price = currentProduct.price || currentProduct.discountedPrice || 1000;
		return typeof price === 'number' ? price : parseFloat(String(price).replace(/[^0-9.]/g, '')) || 0;
	}, [currentProduct]);

	const totalPrice = useMemo(() => {
		return currentPrice * qty;
	}, [currentPrice, qty]);

	const finalPrice = useMemo(() => {
		return Math.max(0, totalPrice - couponDiscount);
	}, [totalPrice, couponDiscount]);

	const handleApplyCoupon = async () => {
		if (!couponCode.trim()) {
			toast.error('Please enter a coupon code');
			return;
		}

		if (!isAuthenticated) {
			toast.error('Please login to apply coupon');
			return;
		}

		try {
			setCouponLoading(true);
			
			// Fallback validation for test coupons (same as in Cart component)
			const validCoupons = {
				'MAAHI2025': 200,
				'WELCOME10': 100,
				'SAVE50': 50
			};
			
			const upperCouponCode = couponCode.toUpperCase();
			
			// Check if it's a test coupon first
			if (validCoupons[upperCouponCode]) {
				const discount = validCoupons[upperCouponCode];
				setCouponDiscount(discount);
				setAppliedCoupon({
					code: upperCouponCode,
					discountType: 'Flat',
					discountValue: discount,
					calculatedDiscount: discount
				});
				toast.success('Test coupon applied successfully!');
				setCouponLoading(false);
				return;
			}
			
			// Try backend API for real coupons
			const couponData = {
				couponCode: upperCouponCode,
				totalAmount: totalPrice,
				categories: [currentProduct.category] // Include product category for validation
			};

			console.log('🎫 Applying coupon with data:', couponData);
			console.log('📊 Product details:', {
				category: currentProduct.category,
				price: currentPrice,
				totalPrice: totalPrice
			});

			const response = await couponApi.applyCouponByUser(couponData);
			
			if (response.success) {
				const { calculatedDiscount, discountType, discountValue } = response.data;
				setCouponDiscount(calculatedDiscount);
				setAppliedCoupon({
					code: upperCouponCode,
					discountType,
					discountValue,
					calculatedDiscount
				});
				toast.success('Coupon applied successfully!');
			}
		} catch (error) {
			console.error('Error applying coupon:', error);
			const errorMessage = error.response?.data?.message || error.message || 'Failed to apply coupon';
			toast.error(errorMessage);
		} finally {
			setCouponLoading(false);
		}
	};

	const handleRemoveCoupon = () => {
		setCouponCode('');
		setCouponDiscount(0);
		setAppliedCoupon(null);
		toast.success('Coupon removed');
	};

	const onAddToWishlist = async () => {
		// Check authentication before adding to wishlist
		if (!isAuthenticated) {
			toast.error('Please login to add items to wishlist');
			navigate('/login');
			return;
		}
		
		try {
			const productData = {
				id: currentProduct.id || currentProduct._id,
				color: selectedColor?.id || 'default',
				image: images[0],
				name: currentProduct.name || 'Product',
				category: currentProduct.category || '',
				price: currentProduct.price || currentProduct.discountedPrice || 0,
				originalPrice: currentProduct.originalPrice || currentProduct.MRP || 0,
				discount: currentProduct.discount || currentProduct.discountPercentage || 0,
				rating: currentProduct.rating || 4.5
			};
			await toggle(productData);
			toast.success(isInWishlist(productData) ? 'Removed from wishlist' : 'Added to wishlist');
		} catch (error) {
			console.error('Error updating wishlist:', error);
			toast.error('Failed to update wishlist');
		}
	};

	const onAddToCart = async () => {
		if (!selectedSize) {
			toast.error('Please select a size');
			return;
		}
		
		// Check authentication before adding to cart
		if (!isAuthenticated) {
			toast.error('Please login to add items to cart');
			navigate('/login');
			return;
		}
		
		try {
			// Find the skuId for the selected color and size
			let skuId = null;
			if (itemDetails && itemDetails.length > 0 && selectedColor) {
				for (const detail of itemDetails) {
					if (detail.imagesByColor && detail.imagesByColor.length > 0) {
						const colorEntry = detail.imagesByColor.find(entry => 
							entry.color.toLowerCase() === selectedColor.id.toLowerCase()
						);
						if (colorEntry && colorEntry.sizes && colorEntry.sizes.length > 0) {
							const sizeEntry = colorEntry.sizes.find(size => size.size === selectedSize);
							if (sizeEntry) {
								skuId = sizeEntry.skuId;
								break;
							}
						}
					}
				}
			}
			
			// If no skuId found, use a fallback or show error
			if (!skuId) {
				toast.error('Unable to find product variant. Please try again.');
				return;
			}
			
			const payload = {
				itemId: currentProduct.id || currentProduct._id,
				quantity: qty,
				size: selectedSize,
				color: selectedColor?.id || 'default',
				skuId: skuId,
				couponCode: appliedCoupon?.code || null,
				couponDiscount: couponDiscount
			};
			
			console.log('🛒 Adding to cart with payload:', payload);
			await addToCart(payload);
			toast.success('Added to cart');
		} catch (error) {
			console.error('Error adding to cart:', error);
			toast.error('Failed to add to cart');
		}
	};

	// Loading state
	if (loading) {
		return (
			<Layout>
				<div className="pt-20 sm:pt-24 container mx-auto px-3 sm:px-4 md:px-6">
					<div className="flex items-center justify-center min-h-screen">
						<div className="text-center">
							<div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
							<p className="text-sm sm:text-base text-gray-600">Loading product details...</p>
						</div>
					</div>
				</div>
			</Layout>
		);
	}

	// Error state
	if (error) {
		return (
			<Layout>
				<div className="pt-20 sm:pt-24 container mx-auto px-3 sm:px-4 md:px-6">
					<div className="text-center">
						<p className="text-sm sm:text-base text-red-600 mb-4">{error}</p>
						<button 
							className="px-4 sm:px-6 py-2 sm:py-2.5 bg-orange-500 text-white rounded hover:bg-orange-600 text-sm sm:text-base"
							onClick={() => window.location.reload()}
						>
							Retry
						</button>
					</div>
				</div>
			</Layout>
		);
	}

	// Product not found
	if (!currentProduct?.id && !currentProduct?._id) {
		return (
			<Layout>
				<div className="pt-20 sm:pt-24 container mx-auto px-3 sm:px-4 md:px-6">
					<p className="text-sm sm:text-base text-gray-700">Product not found. Go back to <button className="underline" onClick={() => navigate(-1)}>previous page</button>.</p>
				</div>
			</Layout>
		);
	}

	return (
		<Layout>
			<style>
				{`
					@keyframes gradientMove {
						0% { background-position: 0% 50%; }
						50% { background-position: 100% 50%; }
						100% { background-position: 0% 50%; }
					}
				`}
			</style>
			<div className="pt-20 sm:pt-24 bg-white min-h-screen">
				<div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
					<Breadcrumbs trail={breadcrumb} />

					<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 xl:gap-12 items-start">
						{/* Left: Gallery */}
						<div className="flex gap-2 sm:gap-3 lg:gap-4 items-start w-full">
							{/* Thumbnail Gallery - Always visible on the side */}
							<div className="flex flex-col gap-2 sm:gap-3 flex-shrink-0">
								{images.map((img, idx) => (
									<button key={idx} className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 border-2 ${activeImg === img ? 'border-orange-500' : 'border-gray-300'} rounded-md overflow-hidden bg-white transition-colors`} onClick={() => setActiveImg(img)}>
										<img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover" />
									</button>
								))}
							</div>
							{/* Main Image */}
							<div className="flex-1">
								<div className="aspect-square rounded-lg overflow-hidden bg-gray-50 border border-gray-200">
									<img src={activeImg} alt={currentProduct.name} className="w-full h-full object-cover" />
								</div>
							</div>
						</div>

						{/* Right: Info Panel */}
						<div className="flex flex-col space-y-4 sm:space-y-5 lg:space-y-6">
							{/* Product Title & Category */}
							<div>
								<h1 className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-900 leading-tight">{currentProduct.name || 'Olive Unisex Oversized Hoodie'}</h1>
								<p className="text-gray-600 mt-1 text-sm sm:text-base">Winter collections</p>
							</div>

							{/* Rating + counts */}
							<div className="flex items-center">
								<Rating value={currentProduct.rating || 4.5} count={121} reviews={59} />
							</div>

							{/* Price block - Moved above MAAHI Moments */}
							<div>
								<div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
									<span className="text-xs sm:text-sm text-gray-500">MRP</span>
									<span className="text-xs sm:text-sm text-gray-500 line-through">{currentProduct.originalPrice || currentProduct.MRP || '₹1499.00'}</span>
									<span className="text-xl sm:text-2xl font-bold text-gray-900">₹{currentPrice.toFixed(2)}</span>
									<span className="text-xs sm:text-sm text-[#D2691E]">({currentProduct.discount || currentProduct.discountPercentage || '33% Off'})</span>
								</div>
								
								{/* Coupon discount display */}
								{couponDiscount > 0 && (
									<div className="mt-2 p-2 sm:p-3 bg-green-50 border border-green-200 rounded-md">
										<div className="flex items-center justify-between gap-2">
											<div className="flex-1 min-w-0">
												<div className="text-xs sm:text-sm font-medium text-green-800 truncate">
													🎫 Coupon Applied: {appliedCoupon?.code}
												</div>
												<div className="text-xs text-green-600">
													You saved ₹{couponDiscount.toFixed(2)}
												</div>
											</div>
											<button 
												onClick={handleRemoveCoupon}
												className="text-xs text-green-700 hover:text-green-900 underline flex-shrink-0"
											>
												Remove
											</button>
										</div>
									</div>
								)}
								
								<div className="text-xs sm:text-sm text-gray-700 mt-2">Fastest 2-3 days delivery to 100+ pincodes</div>
								<div className="mt-2 sm:mt-3 border-t border-gray-300" style={{borderStyle: 'dashed', borderWidth: '1px 0 0 0'}}></div>
							</div>

							{/* MAAHI Moments section - Moved below pricing */}
							<div>
								<div className="p-3 sm:p-4 rounded-lg" style={{backgroundColor: '#D2691E1A'}}>
									<div className="flex items-center gap-2 sm:gap-3 mb-2">
										<img src="/assets/user/maahiMoments.png" alt="MAAHI Moments" className="w-5 h-5 sm:w-6 sm:h-6" />
										<h3 className="font-semibold text-gray-800 text-base sm:text-lg">MAAHI Moments</h3>
									</div>
									<div className="">
										<p className="text-gray-600 text-xs sm:text-sm leading-relaxed">Perfect for a sun-drenched brunch, a stroll through an artisanal market, or a casual day out with friends.</p>
									</div>
								</div>
							</div>

							{/* Sizes */}
							<div>
								<div className="flex items-center justify-between mb-2 sm:mb-3">
									<div className="text-xs sm:text-sm font-medium text-gray-800">Select a size</div>
									<button onClick={() => setIsSizeChartOpen(true)} className="text-xs sm:text-sm text-[#D2691E] hover:underline">SIZE CHART</button>
								</div>


								<div className="flex flex-wrap gap-2">
									{availableSizes.map((s) => (
										<button
											key={s}
											onClick={() => setSelectedSize(s)}
											className={`w-10 h-9 sm:w-12 sm:h-10 rounded border text-xs sm:text-sm font-medium transition-colors 
											  ${selectedSize === s ? 'bg-[#D2691E] border-[#D2691E] text-white' : 'bg-white border-gray-300 text-gray-800 hover:border-gray-500'}`}
										>
											{s}
										</button>
									))}
								</div>
							</div>

							{/* Pincode */}
							<div>
								<div className="text-xs sm:text-sm font-medium text-gray-600 mb-2">Check Delivery at Your Pin</div>
								<div className="flex items-center gap-2 w-full">
									<input value={pincode} onChange={(e) => setPincode(e.target.value)} placeholder="Enter Pincode" className="flex-1 border border-gray-300 rounded px-2 sm:px-3 h-9 sm:h-10 text-sm outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500" />
									<button onClick={onCheckPincode} className="px-3 sm:px-5 h-9 sm:h-10 bg-gray-200 text-gray-900 rounded hover:bg-gray-300 transition-colors text-xs sm:text-sm font-medium">CHECK</button>
								</div>
								{!!pinMsg && <div className="text-xs sm:text-sm text-gray-700 mt-2">{pinMsg}</div>}
							</div>

							{/* Coupon Section */}
							{/* <div>
								<div className="flex items-center justify-between mb-2">
									<div className="text-sm font-medium text-gray-800">Have a coupon code?</div>
									<button 
										onClick={() => setShowCouponSection(!showCouponSection)}
										className="text-sm text-orange-500 hover:underline"
									>
										{showCouponSection ? 'Hide' : 'Apply'}
									</button>
								</div>
								
							{showCouponSection && (
								<div className="border border-gray-300 rounded-md p-3 bg-gray-50">
									<div className="flex items-center gap-2 w-full">
										<input 
											value={couponCode} 
											onChange={(e) => setCouponCode(e.target.value.toUpperCase())} 
											placeholder="Enter coupon code" 
											className="flex-1 border border-gray-300 rounded px-3 h-10 outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
											disabled={couponLoading}
										/>
										<button 
											onClick={handleApplyCoupon} 
											disabled={couponLoading || !couponCode.trim()}
											className="px-4 h-10 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
										>
											{couponLoading ? (
												<>
													<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
													Applying...
												</>
											) : (
												'APPLY'
											)}
										</button>
									</div>
									
 									<div className="mt-2 text-xs text-gray-600">
										💡 Test coupons: <strong>SAVE10</strong> (10% off, min ₹1000), <strong>MAAHI2025</strong>, <strong>WELCOME10</strong>
									</div>
									
									{appliedCoupon && (
										<div className="mt-2 text-xs text-green-600">
											✅ Coupon {appliedCoupon.code} applied successfully!
										</div>
									)}
								</div>
							)}
							</div> */}

							{/* Total Price Display */}
							{qty > 1 && (
								<div className="border-t border-gray-200 pt-3 sm:pt-4">
									<div className="flex items-center justify-between text-xs sm:text-sm">
										<span className="text-gray-600">Total ({qty} items):</span>
										<div className="text-right">
											<div className="font-bold text-base sm:text-lg">₹{finalPrice.toFixed(2)}</div>
											{couponDiscount > 0 && (
												<div className="text-xs text-green-600">
													You saved ₹{couponDiscount.toFixed(2)}
												</div>
											)}
										</div>
									</div>
								</div>
							)}

							{/* Actions */}
							<div>
								{/* TRY BEFORE YOU BUY Button */}
								<button
									onClick={() => {
										// Check authentication before trying before you buy
										if (!isAuthenticated) {
											toast.error('Please login to use Try Before You Buy');
											navigate('/login');
											return;
										}
										
										// Navigate to TBYB flow with product data
										navigate('/tbyb', {
											state: {
												product: {
													name: currentProduct.name || 'Olive Oversized Hoodie',
													price: currentProduct.price || currentProduct.discountedPrice || '₹1000.00',
													originalPrice: currentProduct.originalPrice || currentProduct.MRP || '₹1499.00',
													discountText: currentProduct.discount || currentProduct.discountPercentage || '33% off',
													thumb: activeImg || images?.[0],
													image: activeImg || images?.[0],
													id: currentProduct.id || currentProduct._id,
													category: currentProduct.category || 'Hoodies',
													selectedColor: selectedColor?.id || 'default',
													selectedSize: selectedSize
												},
											},
										});
									}}
									className="w-full h-11 sm:h-12 text-white font-bold text-xs sm:text-sm uppercase tracking-wide flex items-center justify-center gap-2 transition-all duration-200 relative overflow-hidden"
									style={{
										background: 'linear-gradient(90deg, #1A1A1A 0%, #D2691E 50%, #1A1A1A 100%)',
										backgroundSize: '200% 100%',
										animation: 'gradientMove 6s ease-in-out infinite'
									}}
									onMouseEnter={(e) => {
										e.target.style.background = '#D2691E';
										e.target.style.animation = 'none';
									}}
									onMouseLeave={(e) => {
										e.target.style.background = 'linear-gradient(90deg, #1A1A1A 0%, #D2691E 50%, #1A1A1A 100%)';
										e.target.style.animation = 'gradientMove 6s ease-in-out infinite';
									}}
								>
									<svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
									</svg>
									<span className="hidden sm:inline">TRY BEFORE YOU BUY</span>
									<span className="sm:hidden">TRIAL ROOM</span>
								</button>
								
								{/* WISHLIST and ADD TO CART Buttons */}
								<div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-3">
									<button 
										onClick={onAddToWishlist} 
										className={`h-11 sm:h-12 border flex items-center justify-center gap-1.5 sm:gap-2 font-medium text-xs sm:text-sm transition-colors ${
											isInWishlist({ 
												id: currentProduct.id || currentProduct._id, 
												color: selectedColor?.id || 'default' 
											}) 
												? 'bg-red-500 text-white border-red-500' 
												: 'bg-white border-black text-black hover:bg-gray-50 hover:border-[#D2691E] hover:text-[#D2691E]'
										}`}
									>
										<Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth={2} />
										<span className="hidden sm:inline">WISHLIST</span>
										<span className="sm:hidden">SAVE</span>
									</button>
									<button 
											onClick={onAddToCart} 
											disabled={!selectedSize} 
											className={`h-11 sm:h-12 flex items-center justify-center gap-1.5 sm:gap-2 font-medium text-xs sm:text-sm transition-colors ${
												!selectedSize 
													? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
													: 'bg-black text-white hover:bg-[#D2691E]'
											}`}
									>
										<svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 27 20" fill="none" xmlns="http://www.w3.org/2000/svg">
											<path d="M26.6647 0L26.0548 2.27873H23.6662L23.0589 4.55493L22.5176 6.58047L21.8417 9.11239L21.303 11.1379L20.2205 15.189H4.46064L3.60938 13.1635H18.2207L18.7619 11.1379L19.3006 9.11239L19.9765 6.58047L20.5178 4.55493L21.1251 2.27873L21.7324 0H26.6647Z" fill="currentColor"/>
											<path d="M0 4.55469H18.4534L17.9147 6.58023H0.851266L0 4.55469Z" fill="currentColor"/>
											<path d="M1.91406 8.85938H17.2394L16.6981 10.8849H2.76279L1.91406 8.85938Z" fill="currentColor"/>
											<path d="M9.56783 19.9978C10.5502 19.9978 11.3466 19.2043 11.3466 18.2255C11.3466 17.2466 10.5502 16.4531 9.56783 16.4531C8.58544 16.4531 7.78906 17.2466 7.78906 18.2255C7.78906 19.2043 8.58544 19.9978 9.56783 19.9978Z" fill="currentColor"/>
											<path d="M14.9047 19.9978C15.8871 19.9978 16.6835 19.2043 16.6835 18.2255C16.6835 17.2466 15.8871 16.4531 14.9047 16.4531C13.9224 16.4531 13.126 17.2466 13.126 18.2255C13.126 19.2043 13.9224 19.9978 14.9047 19.9978Z" fill="currentColor"/>
										</svg>
										<span className="hidden sm:inline">ADD TO CART</span>
										<span className="sm:hidden">CART</span>
									</button>
								</div>
								<ToastContainer position="top-right" autoClose={2000} hideProgressBar closeOnClick pauseOnHover theme="colored" />
							</div>

							{/* Tabs moved below to full width */}
						</div>
					</div>
				{/* Full-width Tabs Section */}
				<div className="mt-8 sm:mt-10 lg:mt-12">
					<div className="flex items-center gap-4 sm:gap-6 lg:gap-10 border-b border-gray-200 overflow-x-auto">
						<button onClick={()=>setActiveTab('desc')} className={`py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap ${activeTab==='desc' ? 'text-orange-600 border-b-2 border-orange-500 font-medium' : 'text-gray-700 hover:text-gray-900'}`}>Product Description</button>
						<button onClick={()=>setActiveTab('return')} className={`py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap ${activeTab==='return' ? 'text-orange-600 border-b-2 border-orange-500 font-medium' : 'text-gray-700 hover:text-gray-900'}`}>Return Policy</button>
						<button onClick={()=>setActiveTab('reviews')} className={`py-2 sm:py-3 text-xs sm:text-sm whitespace-nowrap ${activeTab==='reviews' ? 'text-orange-600 border-b-2 border-orange-500 font-medium' : 'text-gray-700 hover:text-gray-900'}`}>Rating & Reviews</button>
					</div>

					{activeTab==='desc' && (
						<div className="py-4 sm:py-6 text-xs sm:text-sm text-gray-800 leading-6 sm:leading-7">
							<div className="grid gap-2">
								<div><span className="font-semibold">Product ID:</span> {currentProduct._id || 'S2398637'}</div>
								<div><span className="font-semibold">Crew neck</span> with an attached hood, Adjustable hood with drawcord, A Oversized fit with long sleeves, A spacious kangaroo pocket on the front</div>
								<div><span className="font-semibold">Material:</span> 60% Cotton 40% Poly | 280 GSM Fleece</div>
								<div><span className="font-semibold">Care:</span> Machine wash according to instructions on the care label.</div>
								<div><span className="font-semibold">Style Note:</span> You can't go wrong with a classic hoodie! Dress it up with a pair of denims or dress it down with a pair of joggers.</div>
							</div>

							<div className="mt-4 sm:mt-6 grid gap-2">
								<div><span className="font-semibold">Product ID:</span> S2398637</div>
								<div><span className="font-semibold">Crew neck</span> with an attached hood, Adjustable hood with drawcord, A Oversized fit with long sleeves, A spacious kangaroo pocket on the front</div>
								<div><span className="font-semibold">Material:</span> 60% Cotton 40% Poly | 280 GSM Fleece</div>
								<div><span className="font-semibold">Care:</span> Machine wash according to instructions on the care label.</div>
								<div><span className="font-semibold">Style Note:</span> You can't go wrong with a classic hoodie! Dress it up with a pair of denims or dress it down with a pair of joggers.</div>
							</div>
						</div>
					)}

					{activeTab==='return' && (
						<div className="py-4 sm:py-6 text-xs sm:text-sm text-gray-800 leading-6 sm:leading-7">
							<p>{itemDetailsData?.returnPolicy || 'Easy 7-day return or exchange. Please ensure the product is unused, with the tags intact. For hygiene reasons, certain categories may be non-returnable.'}</p>
						</div>
					)}

					{activeTab==='reviews' && (
						<div className="py-4 sm:py-6 text-xs sm:text-sm text-gray-800 leading-6 sm:leading-7">
							<p>Ratings & reviews will appear here.</p>
						</div>
					)}
				</div>

				{/* Size Chart Modal */}
				<SizeChartModal 
					open={isSizeChartOpen} 
					onClose={() => setIsSizeChartOpen(false)}
					sizeChart={itemDetailsData?.sizeChart || []}
					howToMeasure={itemDetailsData?.howToMeasure || []}
				/>

				{/* You might also like */}
				<div className="mt-10 sm:mt-12 lg:mt-14">
					<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-semibold text-gray-900 px-4">You might also like</h2>
					<div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
						{mostlyBoughtData.slice(0,3).map((p) => (
							<ProductCard
								key={p.id}
								id={p.id}
								image={p.image}
								name={p.name}
								category={p.category}
								price={p.price}
								mrp={p.originalPrice}
								discount={p.discount}
								rating={p.rating}
								color={p.color || 'default'}
							/>
						))}
					</div>
					<div className="mt-6 sm:mt-8 flex items-center justify-center">
						<button onClick={() => navigate('/mostlybought')} className="px-5 sm:px-6 py-2.5 sm:py-3 border border-orange-300 rounded text-xs sm:text-sm font-medium text-gray-700 hover:bg-orange-50 transition-colors">VIEW MORE</button>
					</div>
				</div>

				{/* New Collection */}
				<div className="mt-10 sm:mt-12 lg:mt-16">
					<h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-black font-serif px-4">New Collection</h2>
					<div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
						{mostlyBoughtData.slice(0,6).map((p) => (
							<ProductCard
								key={`new-${p.id}`}
								id={p.id}
								image={p.image}
								name={p.name}
								category={p.category}
								price={p.price}
								mrp={p.originalPrice}
								discount={p.discount}
								rating={p.rating}
								color={p.color || 'default'}
							/>
						))}
					</div>
					<div className="mt-6 sm:mt-8 flex items-center justify-center">
						<button onClick={() => navigate('/mostlybought')} className="px-5 sm:px-6 py-2.5 sm:py-3 border border-orange-300 rounded text-xs sm:text-sm font-medium text-gray-700 hover:bg-orange-50 transition-colors">VIEW MORE</button>
					</div>
				</div>
				<div className="mt-10 sm:mt-12 lg:mt-16" />
			</div>
			</div>
		</Layout>
	);
};

export default ProductDetail;


