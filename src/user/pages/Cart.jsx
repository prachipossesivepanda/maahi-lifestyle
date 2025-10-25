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
			<div className="pt-24 bg-white min-h-screen flex flex-col">
			<div className="mx-auto px-6 flex-1 max-w-[1360px] w-full">
				{/* Top progress header with dashed connector */}
				<div className="flex items-center text-xs text-gray-800 mb-6">
					<div className="flex items-center gap-2">
						<span className="w-2 h-2 bg-orange-500" />
						<span className="tracking-wide font-medium">CART DETAILS & ADDRESS</span>
					</div>
					<div className="flex-1 border-t border-dashed border-gray-300 mx-4 h-0" />
					<div className="flex items-center gap-2 text-gray-500">
						<span className="w-2 h-2 bg-gray-500" />
						<span className="tracking-wide font-medium">PAYMENT</span>
					</div>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{/* Left: Cart details */}
					<div className="w-full lg:col-span-1">
						<div className="text-[11px] uppercase tracking-wide text-gray-700 mb-2">Cart Details</div>
						<div className="space-y-4">
							{items.length === 0 && (
								<div className="text-gray-600">Your cart is empty.</div>
							)}
							{items.map((i) => (
								<div key={i.key} className="flex bg-[#D2691E1A] rounded-lg relative">
									<div className="w-28 h-34 overflow-hidden bg-gray-50 flex-shrink-0">
										<img src={i.image} alt={i.name} className="w-full h-full object-cover" />
									</div>
									<div className="flex-1 min-w-0 p-4">
										<div className="font-bold text-gray-900 text-lg">{i.name}</div>
										<div className="text-sm text-gray-600 mb-3">Unisex Collections</div>
										<div className="flex flex-col gap-2">
											<div className="text-sm text-gray-600">Size: <span className="font-bold text-gray-900">{i.size}</span></div>
											<div className="flex items-center gap-2">
												<div className="text-sm text-gray-600">Qty:</div>
												<div className="inline-flex items-center bg-white border border-gray-300">
													<button onClick={() => onChangeQty(i, 'decrease')} className="w-6 h-6 grid place-items-center bg-[#D2691E] hover:bg-[#B85A1A] text-white">
														<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
															<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
														</svg>
													</button>
													<div className="w-10 text-center text-sm font-medium bg-white">{i.qty}</div>
													<button onClick={() => onChangeQty(i, 'increase')} className="w-6 h-6 grid place-items-center bg-[#D2691E] hover:bg-[#B85A1A] text-white">
														<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
															<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
														</svg>
													</button>
												</div>
											</div>
										</div>
									</div>
									{/* Price Information - Top Right */}
									<div className="absolute top-4 right-4 text-right">
										<div className="text-lg font-bold text-gray-900">₹{(typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(2)}</div>
										<div className="text-sm text-gray-500 line-through">₹{(typeof i.mrp === 'number' ? i.mrp : parseFloat(String(i.mrp ?? i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(0)}</div>
									</div>
									{/* Action Buttons - Bottom Right */}
									<div className="absolute bottom-4 right-4">
										<div className="flex items-center gap-2">
											<button onClick={() => onMoveToWishlist(i)} className="px-4 py-2 border border-black text-xs font-medium hover:bg-gray-50 bg-white">MOVE TO WISHLIST</button>
											<button onClick={() => onRemove(i)} className="w-8 h-8 border border-black hover:bg-gray-50 flex items-center justify-center bg-white">
												<Minus className="w-4 h-4 text-gray-700" />
											</button>
										</div>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Right: Compact checkout summary (40% width on large screens) */}
					<div className="w-full lg:col-span-1 font-[Poppins]">
						{/* Combined container: Delivery Address + Checkout Items */}
						<div className="w-full mx-auto bg-[#FAFAFA] border border-[#E0E0E0] rounded-[6px] p-8 space-y-6">
							{/* Delivery Address inside container */}
							<div>
								<div className="text-[11px] uppercase tracking-wide text-gray-700 mb-3">Delivery Address</div>
								{address && !isEditingAddress && (
									<div className="bg-transparent">
										<div className="flex items-start justify-between">
											<div className="text-sm text-gray-900 space-y-1">
												<div className="font-medium">{address.name}{address.phone ? `, ${address.phone}` : ''}</div>
												<div className="text-gray-700">{address.address}</div>
												<div className="text-gray-700">{address.city}, {address.state}, {address.pincode}</div>
											</div>
											<button onClick={() => setIsEditingAddress(true)} className="text-xs font-medium text-[#D2691E] ml-4">CHANGE</button>
										</div>
									</div>
								)}
								{(!address) && !isEditingAddress && (
									<button
										onClick={() => { setIsEditingAddress(true); }}
										className="w-full h-12 border border-gray-400 rounded flex items-center gap-3 bg-transparent text-gray-800 pl-6"
									>
										<span className="text-xl leading-none">+</span>
										<span className="text-sm tracking-wide uppercase">Add New Address</span>
									</button>
								)}
								{isEditingAddress && (
									<form onSubmit={handleSaveAddress} className="rounded p-4 space-y-3 bg-white">
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											<input name="name" required placeholder="Name" className="h-10 border rounded px-3 text-sm" />
											<input name="phone" required placeholder="Phone" className="h-10 border rounded px-3 text-sm" />
											<input name="pincode" required placeholder="Pincode" className="h-10 border rounded px-3 text-sm" />
										</div>
										<textarea name="address" required placeholder="Address" className="w-full h-20 border rounded px-3 py-2 text-sm" />
										<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
											<input name="city" required placeholder="City" className="h-10 border rounded px-3 text-sm" />
											<input name="state" required placeholder="State" className="h-10 border rounded px-3 text-sm" />
										</div>
										<div className="flex items-center justify-end gap-3">
											<button type="button" onClick={() => setIsEditingAddress(false)} className="px-4 h-10 border rounded text-sm">Cancel</button>
											<button type="submit" className="px-5 h-10 rounded bg-black text-white text-sm">Save</button>
										</div>
									</form>
								)}
							</div>

							{/* Checkout Items heading */}
							<div className="text-[11px] uppercase tracking-wide text-gray-700">Checkout Items</div>
						{/* Apply Coupon */}
							{selectedItems.length > 0 && (
								<div className="rounded-sm overflow-hidden">
                                    <button onClick={() => setShowCoupon((v) => !v)} className="w-full flex items-center justify-between bg-[#F5E9E1] px-3 py-2">
										<div className="flex items-center gap-3">
											<svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
											</svg>
											<span className="text-sm text-gray-800">Apply Coupon</span>
										</div>
                                        <svg className={`w-4 h-4 text-gray-800 transition-transform ${showCoupon ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
										</svg>
									</button>
                                    {showCoupon && (
                                        <div className="p-3 space-y-2">
                                            {isCouponApplied ? (
                                                <div className="space-y-2">
                                                    <div className="grid grid-cols-2 gap-3 items-center border-b border-gray-200 py-2">
                                                        <div className="text-sm text-gray-900 truncate">{couponCode.toUpperCase()}</div>
                                                        <div className="flex justify-end">
                                                            <button onClick={handleRemoveCoupon} className="w-full sm:w-auto px-5 h-9 bg-orange-500 text-white rounded text-xs font-medium hover:bg-orange-600 transition-colors">REMOVE</button>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs text-green-600">Hooray! Coupon applied successfully.</div>
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-2 gap-3 items-center border-b border-gray-200 py-2">
                                                    <input 
                                                        type="text" 
                                                        value={couponCode} 
                                                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())} 
                                                        placeholder="Enter coupon code"
                                                        className="h-10 bg-transparent px-0 text-sm focus:outline-none" 
                                                    />
                                                    <div className="flex justify-end">
                                                        <button onClick={handleApplyCoupon} className="w-full sm:w-auto px-5 h-9 bg-orange-500 text-white rounded text-xs font-medium hover:bg-orange-600 transition-colors">APPLY</button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}
								</div>
							)}

						{/* Price Details */}
							{selectedItems.length > 0 && (
								<div className="p-4 space-y-3 text-[14px] text-black" style={{fontFamily:'Poppins, system-ui, -apple-system, Segoe UI, Roboto'}}>
									<div className="text-[14px] font-semibold mb-2">Price Details ({selectedItems.length} {selectedItems.length === 1 ? 'item' : 'items'})</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black">Cart Total</span>
									<span className="line-through text-gray-500">₹{cartTotalMrp.toFixed(0)}</span>
								</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black">Discounted Price</span>
									<span className="text-gray-900">₹{discountedPrice.toFixed(0)}</span>
								</div>
								{coupon > 0 && (
									<div className="flex items-center justify-between py-0.5 text-[#ff5733]">
										<span>Coupon Discount</span>
										<span>- ₹{coupon.toFixed(0)}</span>
									</div>
								)}
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black">GST</span>
									<span className="text-gray-900">₹{gst.toFixed(1)}</span>
								</div>
								<div className="flex items-center justify-between py-0.5">
										<span className="text-black">Shipping Charges</span>
									<span className="text-[#ff7f00] font-medium">{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(0)}`}</span>
								</div>
									<div className="pt-3 mt-2 border-t border-gray-200 flex items-center justify-between">
										<span className="font-semibold text-[14px] text-black">Total Amount</span>
										<span className="font-semibold text-[14px] text-black">₹{finalTotal.toFixed(1)}</span>
								</div>
							</div>
						)}

						<button 
							onClick={handleProceedToPayment} 
							disabled={selectedItems.length === 0}
							className={`mt-4 w-full h-14 rounded-none text-white uppercase text-[16px] font-medium ${
								selectedItems.length > 0 
									? 'bg-[#1A1A1A] hover:bg-black cursor-pointer transition-colors shadow-md' 
									: 'bg-gray-400 cursor-not-allowed'
							}`}
						>
							PROCEED TO PAYMENT
						</button>

							{selectedItems.length > 0 && (
								<div className="mt-6 p-5 bg-[#f8f8f8] text-center">
								<div className="text-sm text-gray-700">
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
			<div className="mt-16" />
		</div>
		</Layout>
	);
};

export default Cart;