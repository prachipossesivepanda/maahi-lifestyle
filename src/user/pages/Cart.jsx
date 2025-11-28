import React, { useMemo, useState, useEffect } from "react";
import { Minus, Plus, Trash2, CheckSquare, Square } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { addressApi } from "../services/addressApi";
import Layout from "../commonComponents/Layout";

const Cart = () => {
	const navigate = useNavigate();
	const { items, removeFromCart, updateQuantity, toggleSelect, subtotal, totalQty } = useCart();
	const { toggle } = useWishlist();
    const { isAuthenticated } = useAuth();

	const selectedItems = useMemo(() => items.filter((i) => i.selected), [items]);
	const selectedSubtotal = useMemo(() => selectedItems.reduce((sum, i) => {
		const price = typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0;
		return sum + price * i.qty;
	}, 0), [selectedItems]);

	const cartTotalMrp = useMemo(() => selectedItems.reduce((sum, i) => {
		const mrp = typeof i.mrp === 'number' ? i.mrp : parseFloat(String(i.mrp ?? i.price).replace(/[^0-9.]/g, '')) || 0;
		return sum + mrp * i.qty;
	}, 0), [selectedItems]);

	const discountedPrice = useMemo(() => selectedItems.reduce((sum, i) => {
		const price = typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0;
		return sum + price * i.qty;
	}, 0), [selectedItems]);

	const [coupon, setCoupon] = useState(0);
	const [couponCode, setCouponCode] = useState('');
	const [showCoupon, setShowCoupon] = useState(true);
	const [couponApplied, setCouponApplied] = useState(false);
	const [isEditingAddress, setIsEditingAddress] = useState(false);
	const [address, setAddress] = useState(null);
	
	// Load address from database when user is logged in
	useEffect(() => {
		const loadAddressFromDatabase = async () => {
			if (isAuthenticated) {
				try {
					console.log('🏠 Loading address from database...');
					const response = await addressApi.getAddresses();
					console.log('✅ Addresses fetched from database:', response);
					
					// Get the default address or first address
					if (response.addresses && response.addresses.addressDetail) {
						const addresses = response.addresses.addressDetail;
						const defaultAddress = addresses.find(addr => addr.isDefault) || addresses[0];
						
						if (defaultAddress) {
							// Transform database format to component format
							const addressData = {
								_id: defaultAddress._id,
								name: defaultAddress.name,
								phone: defaultAddress.phoneNumber,
								pincode: defaultAddress.pincode,
								address: defaultAddress.addressLine1,
								city: defaultAddress.cityTown,
								state: defaultAddress.state,
								// Add database fields for compatibility
								addressLine1: defaultAddress.addressLine1,
								cityTown: defaultAddress.cityTown,
								phoneNumber: defaultAddress.phoneNumber
							};
							setAddress(addressData);
							console.log('📍 Address loaded from database:', addressData);
						} else {
							setAddress(null);
							console.log('📍 No addresses found in database');
						}
					} else {
						setAddress(null);
						console.log('📍 No address data in response');
					}
				} catch (error) {
					console.error('❌ Error loading address from database:', error);
					setAddress(null);
				}
			} else {
				// User is not logged in, clear address
				setAddress(null);
				console.log('📍 User not authenticated - clearing address');
			}
		};

		loadAddressFromDatabase();
	}, [isAuthenticated]);
	
	const gst = useMemo(() => Math.round(selectedSubtotal * 0.18), [selectedSubtotal]);
	const shipping = useMemo(() => selectedSubtotal > 0 ? 0 : 0, [selectedSubtotal]);
	const finalTotal = useMemo(() => Math.max(0, selectedSubtotal + gst + shipping - coupon), [selectedSubtotal, gst, shipping, coupon]);
  const savings = useMemo(() => Math.max(0, cartTotalMrp - discountedPrice), [cartTotalMrp, discountedPrice]);

	const handleSaveAddress = async (e) => {
		e.preventDefault();
		const form = new FormData(e.currentTarget);
		const data = {
			name: form.get('name')?.toString().trim(),
			phone: form.get('phone')?.toString().trim(),
			pincode: form.get('pincode')?.toString().trim(),
			address: form.get('address')?.toString().trim(),
			city: form.get('city')?.toString().trim(),
			state: form.get('state')?.toString().trim(),
		};

		console.log('🏠 Saving address:', data);
		console.log('👤 User authenticated:', isAuthenticated);

		// Check if user is authenticated
		if (!isAuthenticated) {
			toast.error('Please login to save address');
			return;
		}

		try {
			console.log('🚀 User is authenticated - calling address API');
			
			// Validate required fields
			if (!data.name || !data.phone || !data.pincode || !data.address || !data.city || !data.state) {
				toast.error('Please fill all required fields');
				return;
			}

			// Validate phone number format (10 digits)
			if (!/^\d{10}$/.test(data.phone)) {
				toast.error('Phone number must be exactly 10 digits');
				return;
			}

			// Validate pincode format (6 digits)
			if (!/^\d{6}$/.test(data.pincode)) {
				toast.error('Pincode must be exactly 6 digits');
				return;
			}

			// Transform form data to API format
			const addressData = {
				name: data.name,
				phoneNumber: data.phone, // Already validated as 10 digits
				// email: undefined, // Don't send empty string, let it be undefined
				pincode: data.pincode, // Already validated as 6 digits
				addressLine1: data.address,
				// addressLine2: undefined, // Don't send empty string, let it be undefined
				cityTown: data.city,
				state: data.state,
				country: 'India',
				addressType: 'Home',
				isDefault: true
			};

			console.log('📋 Address data for API:', addressData);
			
			// Call API to create address in database
			const response = await addressApi.createAddress(addressData);
			console.log('✅ Address saved to database:', response);
			
			// Set address state with database response
			if (response.address && response.address.addressDetail) {
				const lastAddress = response.address.addressDetail[response.address.addressDetail.length - 1];
				const addressWithId = {
					_id: lastAddress._id,
					name: lastAddress.name,
					phone: lastAddress.phoneNumber,
					pincode: lastAddress.pincode,
					address: lastAddress.addressLine1,
					city: lastAddress.cityTown,
					state: lastAddress.state,
					// Add database fields for compatibility
					addressLine1: lastAddress.addressLine1,
					cityTown: lastAddress.cityTown,
					phoneNumber: lastAddress.phoneNumber
				};
				setAddress(addressWithId);
				console.log('🆔 Address set with database data:', addressWithId);
			}

			setIsEditingAddress(false);
			toast.success('Address saved successfully!');
			
		} catch (error) {
			console.error('❌ Error saving address:', error);
			
			// Show specific error message from backend
			let errorMessage = 'Failed to save address. Please try again.';
			
			if (error.response?.data?.message) {
				errorMessage = error.response.data.message;
			} else if (error.message) {
				errorMessage = error.message;
			}
			
			toast.error(errorMessage);
		}
	};

	const onToggle = (key) => toggleSelect(key);
	const onRemove = async (item) => {
		try {
			console.log('🗑️ Removing item from cart:', item);
			console.log('🗑️ Data being sent:', {
				itemId: item.id,
				size: item.size,
				color: item.color,
				skuId: item.skuId
			});
			
			await removeFromCart({
				itemId: item.id,
				size: item.size,
				color: item.color,
				skuId: item.skuId
			});
			
			console.log('✅ Item removed successfully');
			toast.success('Item removed from cart');
		} catch (error) {
			console.error('❌ Error removing item from cart:', error);
			toast.error('Failed to remove item. Please try again.');
		}
	};
	const onChangeQty = async (item, action) => {
		try {
			console.log('🔄 Updating quantity for item:', item);
			console.log('🔄 Action:', action);
			console.log('🔄 Data being sent:', {
				itemId: item.id,
				size: item.size,
				color: item.color,
				skuId: item.skuId,
				action: action
			});
			
			await updateQuantity({
				itemId: item.id,
				size: item.size,
				color: item.color,
				skuId: item.skuId,
				action: action
			});
			
			console.log('✅ Quantity updated successfully');
		} catch (error) {
			console.error('❌ Error updating cart quantity:', error);
			toast.error('Failed to update quantity. Please try again.');
		}
	};
	const onMoveToWishlist = async (item) => {
		try {
			console.log('❤️ Moving item to wishlist:', item);
			
			// Add to wishlist first
			await toggle({ 
				id: item.id, 
				color: item.color,
				name: item.name, 
				price: item.price, 
				image: item.image 
			});
			
			console.log('✅ Item added to wishlist');
			
			// Then remove from cart
			await onRemove(item);
			
			console.log('✅ Item moved to wishlist successfully');
			toast.success('Item moved to wishlist');
		} catch (error) {
			console.error('❌ Error moving to wishlist:', error);
			toast.error('Failed to move item to wishlist. Please try again.');
		}
	};

	const handleApplyCoupon = () => {
		// Simple coupon validation - you can enhance this with actual API calls
		const validCoupons = {
			'MAAHI2025': 200,
			'WELCOME10': 100,
			'SAVE50': 50
		};
		
		if (validCoupons[couponCode.toUpperCase()]) {
			setCoupon(validCoupons[couponCode.toUpperCase()]);
			setCouponApplied(true);
		} else {
			alert('Invalid coupon code');
		}
	};

	const handleRemoveCoupon = () => {
		setCoupon(0);
		setCouponCode('');
		setCouponApplied(false);
	};

	// Consider coupon applied if explicit flag is true or a discount value exists
	const isCouponApplied = useMemo(() => couponApplied || coupon > 0, [couponApplied, coupon]);

    const handleProceedToPayment = () => {
        if (!isAuthenticated) {
            navigate('/login', { state: { from: '/payment' } });
            return;
        }
        
        // Check if address is selected
        if (!address) {
            toast.error('Please add a delivery address before proceeding to payment');
            return;
        }
        
        // Debug: Log address structure
        console.log('🚚 Passing address to payment:', address);
        console.log('🚚 Address structure:', {
            hasId: !!address._id,
            name: address?.name,
            address: address?.address,
            city: address?.city,
            state: address?.state,
            pincode: address?.pincode
        });
        
        // Pass the selected address to payment page
        navigate('/payment', { 
            state: { 
                selectedAddress: address,
                couponCode: couponCode,
                couponDiscount: coupon
            } 
        });
    };

	return (
		<Layout>
			<div className="pt-20 sm:pt-24 bg-white min-h-screen flex flex-col">
			<div className="mx-auto px-4 sm:px-6 flex-1 max-w-[1360px] w-full">
				{/* Top progress header with dashed connector */}
				<div className="flex items-center text-[10px] sm:text-xs text-gray-800 mb-4 sm:mb-6">
					<div className="flex items-center gap-1 sm:gap-2">
						<span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500" />
						<span className="tracking-wide font-medium text-[9px] sm:text-xs">CART DETAILS & ADDRESS</span>
					</div>
					<div className="flex-1 border-t border-dashed border-gray-300 mx-2 sm:mx-4 h-0" />
					<div className="flex items-center gap-1 sm:gap-2 text-gray-500">
						<span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500" />
						<span className="tracking-wide font-medium text-[9px] sm:text-xs">PAYMENT</span>
					</div>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
					{/* Left: Cart details */}
					<div className="w-full lg:col-span-1">
						<div className="text-[10px] sm:text-[11px] uppercase tracking-wide text-gray-700 mb-2 sm:mb-3">Cart Details</div>
						<div className="space-y-3 sm:space-y-4">
							{items.length === 0 && (
								<div className="text-gray-600 text-sm sm:text-base">Your cart is empty.</div>
							)}
							{items.map((i) => (
								<div key={i.key} className="flex bg-[#D2691E1A] rounded-lg relative p-3 sm:p-4">
									{/* Product Image */}
									<div className="w-20 h-24 sm:w-28 sm:h-34 overflow-hidden bg-gray-50 flex-shrink-0 rounded">
										<img src={i.image} alt={i.name} className="w-full h-full object-cover" />
									</div>
									{/* Product Details */}
									<div className="flex-1 min-w-0 ml-3 sm:ml-4 pr-2 sm:pr-0">
										{/* Top Row: Name and Price on mobile */}
										<div className="flex items-start justify-between mb-1 sm:mb-0">
											<div className="flex-1 min-w-0">
												<div className="font-bold text-gray-900 text-sm sm:text-base md:text-lg mb-0.5 sm:mb-1">{i.name}</div>
												<div className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">Unisex Collections</div>
											</div>
											{/* Price - Mobile: Top Right, Desktop: Absolute */}
											<div className="text-right sm:hidden ml-2">
												<div className="text-sm font-bold text-gray-900">₹{(typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(2)}</div>
												<div className="text-xs text-gray-500 line-through">₹{(typeof i.mrp === 'number' ? i.mrp : parseFloat(String(i.mrp ?? i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(0)}</div>
											</div>
										</div>
										{/* Size and Quantity */}
										<div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-2 sm:mb-0">
											<div className="text-xs sm:text-sm text-gray-600">Size: <span className="font-bold text-gray-900">{i.size}</span></div>
											<div className="flex items-center gap-2">
												<div className="text-xs sm:text-sm text-gray-600">Qty:</div>
												<div className="inline-flex items-center bg-white border border-gray-300">
													<button onClick={() => onChangeQty(i, 'decrease')} className="w-5 h-5 sm:w-6 sm:h-6 grid place-items-center bg-[#D2691E] hover:bg-[#B85A1A] text-white">
														<svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
															<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
														</svg>
													</button>
													<div className="w-8 sm:w-10 text-center text-xs sm:text-sm font-medium bg-white">{i.qty}</div>
													<button onClick={() => onChangeQty(i, 'increase')} className="w-5 h-5 sm:w-6 sm:h-6 grid place-items-center bg-[#D2691E] hover:bg-[#B85A1A] text-white">
														<svg className="w-2.5 h-2.5 sm:w-3 sm:h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
															<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
														</svg>
													</button>
												</div>
											</div>
										</div>
										{/* Action Buttons - Mobile: Bottom, Desktop: Absolute */}
										<div className="flex items-center gap-2 mt-2 sm:hidden">
											<button onClick={() => onMoveToWishlist(i)} className="px-3 py-1.5 border border-black text-[10px] font-medium hover:bg-gray-50 bg-white whitespace-nowrap flex-1">MOVE TO WISHLIST</button>
											<button onClick={() => onRemove(i)} className="w-8 h-8 border border-black hover:bg-gray-50 flex items-center justify-center bg-white">
												<Minus className="w-3.5 h-3.5 text-gray-700" />
											</button>
										</div>
									</div>
									{/* Price Information - Desktop Only (Absolute) */}
									<div className="hidden sm:block absolute top-4 right-4 text-right">
										<div className="text-base md:text-lg font-bold text-gray-900">₹{(typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(2)}</div>
										<div className="text-xs sm:text-sm text-gray-500 line-through">₹{(typeof i.mrp === 'number' ? i.mrp : parseFloat(String(i.mrp ?? i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(0)}</div>
									</div>
									{/* Action Buttons - Desktop Only (Absolute) */}
									<div className="hidden sm:flex absolute bottom-4 right-4 items-center gap-2">
										<button onClick={() => onMoveToWishlist(i)} className="px-4 py-2 border border-black text-xs font-medium hover:bg-gray-50 bg-white whitespace-nowrap">MOVE TO WISHLIST</button>
										<button onClick={() => onRemove(i)} className="w-8 h-8 border border-black hover:bg-gray-50 flex items-center justify-center bg-white">
											<Minus className="w-4 h-4 text-gray-700" />
										</button>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right: Compact checkout summary (40% width on large screens) */}
					<div className="w-full lg:col-span-1 font-[Poppins]">
						{/* Combined container: Delivery Address + Checkout Items */}
						<div className="w-full mx-auto bg-[#FAFAFA] border border-[#E0E0E0] rounded-[6px] p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-5 md:space-y-6">
							{/* Delivery Address inside container */}
							<div>
								<div className="text-[10px] sm:text-[11px] uppercase tracking-wide text-gray-700 mb-2 sm:mb-3">Delivery Address</div>
								{address && !isEditingAddress && (
									<div className="bg-transparent">
										<div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0">
											<div className="text-xs sm:text-sm text-gray-900 space-y-0.5 sm:space-y-1">
												<div className="font-medium">{address.name}{address.phone ? `, ${address.phone}` : ''}</div>
												<div className="text-gray-700 break-words">{address.address}</div>
												<div className="text-gray-700">{address.city}, {address.state}, {address.pincode}</div>
											</div>
											<button onClick={() => setIsEditingAddress(true)} className="text-xs font-medium text-[#D2691E] sm:ml-4 self-start sm:self-auto mt-1 sm:mt-0">CHANGE</button>
										</div>
									</div>
								)}
								{(!address) && !isEditingAddress && (
									<button
										onClick={() => { setIsEditingAddress(true); }}
										className="w-full h-10 sm:h-12 border border-gray-400 rounded flex items-center gap-2 sm:gap-3 bg-transparent text-gray-800 pl-4 sm:pl-6"
									>
										<span className="text-lg sm:text-xl leading-none">+</span>
										<span className="text-xs sm:text-sm tracking-wide uppercase">Add New Address</span>
									</button>
								)}
								{isEditingAddress && (
									<form onSubmit={handleSaveAddress} className="rounded p-3 sm:p-4 space-y-3 bg-white">
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											<input name="name" required placeholder="Name" className="h-9 sm:h-10 border rounded px-3 text-xs sm:text-sm" />
											<input name="phone" required placeholder="Phone" className="h-9 sm:h-10 border rounded px-3 text-xs sm:text-sm" />
											<input name="pincode" required placeholder="Pincode" className="h-9 sm:h-10 border rounded px-3 text-xs sm:text-sm sm:col-span-2 md:col-span-1" />
										</div>
										<textarea name="address" required placeholder="Address" className="w-full h-18 sm:h-20 border rounded px-3 py-2 text-xs sm:text-sm" />
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											<input name="city" required placeholder="City" className="h-9 sm:h-10 border rounded px-3 text-xs sm:text-sm" />
											<input name="state" required placeholder="State" className="h-9 sm:h-10 border rounded px-3 text-xs sm:text-sm" />
										</div>
										<div className="flex items-center justify-end gap-2 sm:gap-3">
											<button type="button" onClick={() => setIsEditingAddress(false)} className="px-3 sm:px-4 h-9 sm:h-10 border rounded text-xs sm:text-sm">Cancel</button>
											<button type="submit" className="px-4 sm:px-5 h-9 sm:h-10 rounded bg-black text-white text-xs sm:text-sm">Save</button>
										</div>
									</form>
								)}
							</div>

							{/* Checkout Items heading */}
							<div className="text-[10px] sm:text-[11px] uppercase tracking-wide text-gray-700">Checkout Items</div>
						{/* Apply Coupon */}
							{selectedItems.length > 0 && (
								<div className="rounded-sm overflow-hidden">
                                    <button onClick={() => setShowCoupon((v) => !v)} className="w-full flex items-center justify-between bg-[#F5E9E1] px-3 py-2 sm:py-2.5">
										<div className="flex items-center gap-2 sm:gap-3">
											<svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
											</svg>
											<span className="text-xs sm:text-sm text-gray-800">Apply Coupon</span>
										</div>
                                        <svg className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-800 transition-transform ${showCoupon ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
										</svg>
									</button>
                                    {showCoupon && (
                                        <div className="p-2 sm:p-3 space-y-2">
                                            {isCouponApplied ? (
                                                <div className="space-y-2">
                                                    <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 sm:gap-3 items-start sm:items-center border-b border-gray-200 py-2">
                                                        <div className="text-xs sm:text-sm text-gray-900 truncate w-full">{couponCode.toUpperCase()}</div>
                                                        <div className="flex justify-start sm:justify-end w-full sm:w-auto">
                                                            <button onClick={handleRemoveCoupon} className="w-full sm:w-auto px-4 sm:px-5 h-8 sm:h-9 bg-orange-500 text-white rounded text-[10px] sm:text-xs font-medium hover:bg-orange-600 transition-colors">REMOVE</button>
                                                        </div>
                                                    </div>
                                                    <div className="text-[10px] sm:text-xs text-green-600">Hooray! Coupon applied successfully.</div>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col sm:grid sm:grid-cols-2 gap-2 sm:gap-3 items-start sm:items-center border-b border-gray-200 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={couponCode} 
                                                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())} 
                                                        placeholder="Enter coupon code"
                                                        className="h-8 sm:h-10 bg-transparent px-0 text-xs sm:text-sm focus:outline-none w-full" 
                                                    />
                                                    <div className="flex justify-start sm:justify-end w-full sm:w-auto">
                                                        <button onClick={handleApplyCoupon} className="w-full sm:w-auto px-4 sm:px-5 h-8 sm:h-9 bg-orange-500 text-white rounded text-[10px] sm:text-xs font-medium hover:bg-orange-600 transition-colors">APPLY</button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
								</div>
							)}

						{/* Price Details */}
							{selectedItems.length > 0 && (
								<div className="p-3 sm:p-4 space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-[14px] text-black" style={{fontFamily:'Poppins, system-ui, -apple-system, Segoe UI, Roboto'}}>
									<div className="text-xs sm:text-sm md:text-[14px] font-semibold mb-1 sm:mb-2">Price Details ({selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'})</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black text-xs sm:text-sm">Cart Total</span>
									<span className="line-through text-gray-500 text-xs sm:text-sm">₹{cartTotalMrp.toFixed(0)}</span>
								</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black text-xs sm:text-sm">Discounted Price</span>
									<span className="text-gray-900 text-xs sm:text-sm">₹{discountedPrice.toFixed(0)}</span>
								</div>
								{coupon > 0 && (
									<div className="flex items-center justify-between py-0.5 text-[#ff5733]">
										<span className="text-xs sm:text-sm">Coupon Discount</span>
										<span className="text-xs sm:text-sm">- ₹{coupon.toFixed(0)}</span>
									</div>
								)}
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black text-xs sm:text-sm">GST</span>
									<span className="text-gray-900 text-xs sm:text-sm">₹{gst.toFixed(1)}</span>
								</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black text-xs sm:text-sm">Shipping Charges</span>
									<span className="text-[#ff7f00] font-medium text-xs sm:text-sm">{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(0)}`}</span>
								</div>
									<div className="pt-2 sm:pt-3 mt-1 sm:mt-2 border-t border-gray-200 flex items-center justify-between">
										<span className="font-semibold text-xs sm:text-sm md:text-[14px] text-black">Total Amount</span>
										<span className="font-semibold text-xs sm:text-sm md:text-[14px] text-black">₹{finalTotal.toFixed(1)}</span>
								</div>
							</div>
						)}

						<button 
							onClick={handleProceedToPayment} 
							disabled={selectedItems.length === 0}
							className={`mt-3 sm:mt-4 w-full h-12 sm:h-14 rounded-none text-white uppercase text-sm sm:text-base md:text-[16px] font-medium ${
								selectedItems.length > 0 
									? 'bg-[#1A1A1A] hover:bg-black cursor-pointer transition-colors shadow-md' 
									: 'bg-gray-400 cursor-not-allowed'
							}`}
						>
							PROCEED TO PAYMENT
						</button>

							{selectedItems.length > 0 && (
								<div className="mt-4 sm:mt-6 p-3 sm:p-4 md:p-5 bg-[#f8f8f8] text-center">
								<div className="text-xs sm:text-sm text-gray-700">
									Hooray! You are saving <span className="text-[#ff5733] font-bold">₹{savings.toFixed(0)}/-</span> with this order!
								</div>
							</div>
						)}
						</div>

							{/* Summary removed per design */}
					</div>
				</div>
			</div>

			{/* Footer */}
			<div className="mt-8 sm:mt-12 md:mt-16" />
		</div>
		</Layout>
	);
};

export default Cart;