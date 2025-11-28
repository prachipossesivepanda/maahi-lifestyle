import React, { useMemo, useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { orderApi } from "../services/orderApi";
import Layout from "../commonComponents/Layout";

const Payment = () => {
	const navigate = useNavigate();
	const location = useLocation();
    const { items, removeFromCart } = useCart();
	const { isAuthenticated } = useAuth();
	const [selectedAddress, setSelectedAddress] = useState(null);
	const [orderLoading, setOrderLoading] = useState(false);
	const [orderError, setOrderError] = useState(null);
	const [coupon, setCoupon] = useState(0);
	const [showCoupon, setShowCoupon] = useState(false);
	const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

	// Get selected address and coupon data from navigation state
	useEffect(() => {
		console.log('🚀 Payment page initialized');
		console.log('📍 Payment page - location.state:', location.state);
		console.log('👤 User authentication status:', isAuthenticated);
		console.log('🛒 Cart items count:', items.length);
		
		if (location.state?.selectedAddress) {
			console.log('📍 Setting selected address from navigation state:', location.state.selectedAddress);
			setSelectedAddress(location.state.selectedAddress);
		} else {
			console.log('⚠️ No selected address found in navigation state');
			setSelectedAddress(null);
		}
		
		// Set coupon data if passed from cart
		if (location.state?.couponDiscount) {
			console.log('🎫 Setting coupon discount:', location.state.couponDiscount);
			setCoupon(location.state.couponDiscount);
		}
	}, [location.state, isAuthenticated, items.length]);

	// Redirect if no address selected (with delay to prevent immediate redirect)
	useEffect(() => {
		const timer = setTimeout(() => {
			if (!selectedAddress && !orderLoading) {
				console.log('🔄 No address selected, redirecting to cart');
				navigate('/cart');
			}
		}, 1000); // 1 second delay

		return () => clearTimeout(timer);
	}, [selectedAddress, orderLoading, navigate]);

	// Log payment method selection
	useEffect(() => {
		if (selectedPaymentMethod) {
			console.log('💳 Payment method selected:', selectedPaymentMethod);
		}
	}, [selectedPaymentMethod]);

	const selectedItems = useMemo(() => {
		const filtered = items.filter((i) => i.selected);
		console.log('🛒 Payment page - All items:', items.length);
		console.log('🛒 Payment page - Selected items:', filtered.length);
		console.log('🛒 Payment page - Selected items details:', filtered);
		return filtered;
	}, [items]);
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

	const gst = useMemo(() => Math.round(selectedSubtotal * 0.18), [selectedSubtotal]);
	const shipping = useMemo(() => selectedSubtotal > 0 ? 0 : 0, [selectedSubtotal]);
	const finalTotal = useMemo(() => Math.max(0, selectedSubtotal + gst + shipping - coupon), [selectedSubtotal, gst, shipping, coupon]);
	const savings = useMemo(() => Math.max(0, cartTotalMrp - discountedPrice), [cartTotalMrp, discountedPrice]);

	const handleConfirmOrder = async () => {
        console.log('🚀 PAY NOW clicked - Starting payment process');
        console.log('📊 Payment State:', {
            isAuthenticated,
            selectedPaymentMethod,
            hasSelectedAddress: !!selectedAddress,
            selectedItemsCount: selectedItems.length,
            finalTotal
        });
        
        // Check if user is logged in
        if (!isAuthenticated) {
            console.log('❌ User not logged in - redirecting to login');
            navigate('/login');
            return;
        }
        
        // User is logged in - proceed with order confirmation
        console.log('✅ User is logged in - proceeding with order');
        
        if (!selectedPaymentMethod) {
            console.log('❌ No payment method selected');
            alert('Please select a payment method');
            return;
        }

        if (!selectedAddress) {
            console.log('❌ No delivery address selected');
            alert('Please select a delivery address');
            return;
        }
        
        console.log('✅ All validations passed - proceeding with order creation');
        
        try {
            console.log('🔄 Setting order loading state to true');
            setOrderLoading(true);
            setOrderError(null);

            // Prepare order details for backend
            console.log('📦 Preparing order details for', selectedItems.length, 'items');
            const orderDetails = selectedItems.map(item => ({
                itemId: item.id,
                quantity: item.qty,
                size: item.size,
                color: item.color,
                skuId: item.skuId
            }));
            console.log('📦 Order details prepared:', orderDetails);

            // Prepare invoice breakdown
            console.log('💰 Preparing invoice breakdown');
            const invoice = [
                { key: 'Cart Total', value: cartTotalMrp },
                { key: 'Discounted Price', value: discountedPrice },
                { key: 'Coupon Discount', value: coupon },
                { key: 'GST', value: gst },
                { key: 'Shipping Charges', value: shipping },
                { key: 'Total Amount', value: finalTotal }
            ];
            console.log('💰 Invoice breakdown:', invoice);

            // Handle address ID - all addresses should be from database now
            console.log('🏠 Processing address:', selectedAddress);
            let shippingAddressId = selectedAddress._id;
            
            // Check if this is a valid database address
            const isDatabaseAddress = selectedAddress._id && (selectedAddress.addressLine1 || selectedAddress.address);
            
            console.log('🏠 Address type detection:', {
                hasId: !!selectedAddress._id,
                hasAddress: !!selectedAddress.address,
                hasAddressLine1: !!selectedAddress.addressLine1,
                isDatabaseAddress
            });
            
            if (!isDatabaseAddress) {
                console.log('⚠️ Invalid address format - missing _id:', selectedAddress);
                throw new Error('Invalid address format. Please select address again.');
            } else {
                console.log('📍 Using database address ID:', shippingAddressId);
            }

            // Prepare order data for backend API
            console.log('📋 Preparing order data for backend API');
            const orderData = {
                orderDetails,
                invoice,
                shippingAddressId: shippingAddressId,
                paymentMethod: selectedPaymentMethod === 'prepaid' ? 'Online' : 'COD',
                totalAmount: finalTotal
            };

            console.log('📋 Final order data being sent to backend:', orderData);
            console.log('💳 Payment method:', selectedPaymentMethod === 'prepaid' ? 'Online' : 'COD');
            console.log('🏠 Address handling: database address with ID:', shippingAddressId);

            // Create order via API
            console.log('🚀 Calling orderApi.createOrder...');
            const response = await orderApi.createOrder(orderData);
            const createdOrder = response.data || response;

            console.log('✅ Order created successfully!');
            console.log('📦 Order response:', response);
            console.log('📦 Created order:', createdOrder);

            // Remove ordered items from cart
            console.log('🛒 Removing ordered items from cart...');
            for (const item of selectedItems) {
                try {
                    console.log('🗑️ Removing item from cart:', {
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
                    console.log('✅ Item removed from cart successfully');
                } catch (error) {
                    console.error('❌ Error removing item from cart:', error);
                }
            }
            console.log('✅ All items removed from cart');

            // Handle payment flow
            console.log('💳 Handling payment flow...');
            console.log('💳 Payment method:', selectedPaymentMethod);
            console.log('💳 Has checkout URL:', !!createdOrder.checkoutPageUrl);
            console.log('💳 Nanokart Transaction ID:', createdOrder.nanokartMerchantTransactionId);
            
            if (selectedPaymentMethod === 'prepaid' && createdOrder.checkoutPageUrl) {
                // Store transaction ID for payment status verification
                if (createdOrder.nanokartMerchantTransactionId) {
                    console.log('💾 Storing merchantTransactionId in localStorage:', createdOrder.nanokartMerchantTransactionId);
                    localStorage.setItem('merchantTransactionId', createdOrder.nanokartMerchantTransactionId);
                }
                
                // Redirect to PhonePe payment page via Nanokart
                console.log('🌐 Redirecting to PhonePe payment page:', createdOrder.checkoutPageUrl);
                console.log('💳 Transaction will be verified on return via: /payment-status');
                window.location.href = createdOrder.checkoutPageUrl;
            } else {
                // COD or payment completed - navigate to confirmation
                console.log('✅ COD order placed - navigating to order confirmation');
                console.log('📋 Navigation state:', { 
                    order: createdOrder,
                    paymentMethod: selectedPaymentMethod 
                });
                navigate('/order-confirmation', { 
                    state: { 
                        order: createdOrder,
                        paymentMethod: selectedPaymentMethod 
                    } 
                });
            }

        } catch (error) {
            console.error('❌ Error creating order:', error);
            console.error('❌ Error details:', {
                message: error.message,
                response: error.response,
                status: error.status,
                stack: error.stack
            });
            setOrderError(error.message || 'Failed to create order. Please try again.');
        } finally {
            console.log('🔄 Setting order loading state to false');
            setOrderLoading(false);
        }
    };

	return (
		<Layout>
			<div className="pt-24 bg-white min-h-screen flex flex-col">
			<div className="container mx-auto px-6 flex-1">
				{/* Steps header */}
				<div className="flex items-center justify-between text-xs text-gray-800 mb-6">
					<div className="flex items-center gap-2 opacity-80">
						<span className="inline-block w-2 h-2 bg-gray-500" />
						<span className="tracking-wide">CART DETAILS & ADDRESS</span>
					</div>
					<div className="flex items-center gap-2">
						<span className="inline-block w-2 h-2 bg-orange-500" />
						<span className="tracking-wide">PAYMENT</span>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* Left: Cart Details & Address */}
					<div className="lg:col-span-2">
						<div className="text-[11px] uppercase tracking-wide text-gray-700 mb-2">Cart Details</div>
						<div className="space-y-4">
							{selectedItems.length > 0 ? (
								selectedItems.map((i) => (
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
														<div className="w-6 h-6 grid place-items-center bg-[#D2691E] text-white">
															<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
															</svg>
														</div>
														<div className="w-10 text-center text-sm font-medium bg-white">{i.qty}</div>
														<div className="w-6 h-6 grid place-items-center bg-[#D2691E] text-white">
															<svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
																<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
															</svg>
														</div>
													</div>
												</div>
											</div>
										</div>
										{/* Price Information - Top Right */}
										<div className="absolute top-4 right-4 text-right">
											<div className="text-lg font-bold text-gray-900">₹{(typeof i.price === 'number' ? i.price : parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(2)}</div>
											<div className="text-sm text-gray-500 line-through">₹{(typeof i.mrp === 'number' ? i.mrp : parseFloat(String(i.mrp ?? i.price).replace(/[^0-9.]/g, '')) || 0).toFixed(0)}</div>
										</div>
									</div>
								))
							) : (
								<div className="text-center py-4">
									<div className="text-gray-500 text-sm">No items selected for checkout</div>
									<button 
										onClick={() => navigate('/cart')}
										className="mt-2 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 text-sm"
									>
										Back to Cart
									</button>
								</div>
							)}
						</div>

                               {/* Payment Options */}
                               <div className="bg-white rounded-lg p-4">
                                   <div className="text-[11px] uppercase tracking-wide text-gray-500 mb-6 text-center">Payment Options</div>
                                   <div className="space-y-6">
                                       {/* Prepaid Option */}
                                       <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                                           <div className="flex items-start gap-4">
                                               <div className="relative">
                                                   <input
                                                       type="radio"
                                                       id="prepaid"
                                                       name="paymentMethod"
                                                       value="prepaid"
                                                       checked={selectedPaymentMethod === 'prepaid'}
                                                       onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                                       className="sr-only"
                                                   />
                                                   <label htmlFor="prepaid" className="cursor-pointer">
                                                       <div className={`w-5 h-5 border-2 rounded border-gray-300 flex items-center justify-center transition-colors ${
                                                           selectedPaymentMethod === 'prepaid' ? 'bg-gray-800 border-gray-800' : 'bg-white'
                                                       }`}>
                                                           {selectedPaymentMethod === 'prepaid' && (
                                                               <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                               </svg>
								)}
							</div>
                                                   </label>
                                               </div>
                                               <div className="flex-1">
                                                   <label htmlFor="prepaid" className="text-sm font-semibold text-gray-800 cursor-pointer block">Prepaid</label>
                                                   <p className="text-xs text-gray-500 mt-1">Pay now & save additional charges of ₹50/-</p>
											</div>
										</div>
									</div>

                                       {/* Cash On Delivery Option */}
                                       <div className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                                           <div className="flex items-start gap-4">
                                               <div className="relative">
                                                   <input
                                                       type="radio"
                                                       id="cod"
                                                       name="paymentMethod"
                                                       value="cod"
                                                       checked={selectedPaymentMethod === 'cod'}
                                                       onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                                                       className="sr-only"
                                                   />
                                                   <label htmlFor="cod" className="cursor-pointer">
                                                       <div className={`w-5 h-5 border-2 rounded border-gray-300 flex items-center justify-center transition-colors ${
                                                           selectedPaymentMethod === 'cod' ? 'bg-gray-800 border-gray-800' : 'bg-white'
                                                       }`}>
                                                           {selectedPaymentMethod === 'cod' && (
                                                               <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                                   <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                               </svg>
                                                           )}
                                                       </div>
                                                   </label>
                                               </div>
                                               <div className="flex-1">
                                                   <label htmlFor="cod" className="text-sm font-semibold text-gray-800 cursor-pointer block">Cash On Delivery</label>
                                                   <p className="text-xs text-gray-500 mt-1">Cash On Delivery (COD) available at a min. charges of ₹50/-</p>
                                               </div>
                                           </div>
                                       </div>
							</div>
						</div>
					</div>

					{/* Right: Payment Summary */}
					<div>
						{/* Delivery Address */}
						{selectedAddress && (
							<div className="bg-white rounded-lg p-4 mb-4">
								<div className="flex items-center justify-between mb-2">
									<div className="text-[11px] uppercase tracking-wide text-gray-700">Delivery Address</div>
									<button 
										onClick={() => navigate('/cart')}
										className="text-xs text-gray-600 hover:text-gray-800"
									>
										CHANGE
									</button>
								</div>
								<div className="text-sm text-gray-800">
									{selectedAddress.name}, {selectedAddress.pincode}<br/>
									{selectedAddress.addressLine1}<br/>
									{selectedAddress.addressLine2 && `${selectedAddress.addressLine2}, `}
									{selectedAddress.cityTown}, {selectedAddress.state}
								</div>
							</div>
						)}

						{/* Apply Coupon */}
                               <div className="bg-[#fdf4f0] rounded-lg p-4 mb-4">
                                   <div className="flex items-center justify-between">
                                       <div className="flex items-center gap-3">
                                           <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                           </svg>
                                           <span className="text-sm text-gray-800">Apply Coupon</span>
									</div>
                                       <svg className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                       </svg>
									</div>
							</div>

						{/* Price Details */}
						{selectedItems.length > 0 && (
							<div className="bg-white rounded-lg p-4 mb-4">
								<div className="text-[11px] uppercase tracking-wide text-gray-700 mb-4">Price Details ({selectedItems.length} items)</div>
								<div className="space-y-2 text-sm">
									<div className="flex justify-between">
										<span>Cart Total (Excl. of all taxes)</span>
										<span>₹{cartTotalMrp.toFixed(0)}</span>
									</div>
									<div className="flex justify-between">
										<span>Discounted Price</span>
										<span>₹{discountedPrice.toFixed(0)}</span>
									</div>
									<div className="flex justify-between text-orange-500">
										<span>Coupon Discount</span>
										<span>-₹{coupon.toFixed(0)}</span>
									</div>
									<div className="flex justify-between">
										<span>GST</span>
										<span>₹{gst.toFixed(1)}</span>
									</div>
									<div className="flex justify-between text-orange-500">
										<span>Shipping Charges</span>
										<span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(0)}`}</span>
									</div>
									<div className="border-t pt-2 mt-2">
										<div className="flex justify-between font-semibold text-base">
											<span>Total Amount</span>
											<span>₹{finalTotal.toFixed(1)}</span>
										</div>
									</div>
								</div>
							</div>
						)}

						{/* Order Error */}
						{orderError && (
							<div className="mb-4 p-3 bg-red-100 border border-red-300 rounded text-red-700 text-sm">
								{orderError}
							</div>
						)}

						{/* Pay Now Button */}
						{selectedItems.length > 0 && (
							<button 
								onClick={handleConfirmOrder} 
								disabled={!selectedPaymentMethod || orderLoading || !selectedAddress}
								className={`w-full h-12 rounded text-white font-medium ${
									selectedPaymentMethod && !orderLoading && selectedAddress 
										? 'bg-gray-800 hover:bg-gray-900' 
										: 'bg-gray-400 cursor-not-allowed'
								}`}
							>
								{orderLoading ? 'PROCESSING...' : 'PAY NOW'}
							</button>
						)}

						{/* Savings Message */}
						{selectedItems.length > 0 && (
							<div className="mt-3 p-3 bg-orange-100 rounded text-center">
								<span className="text-sm text-gray-700">Hooray! You are saving </span>
								<span className="text-sm font-semibold text-orange-600">₹{savings.toFixed(0)}/-</span>
								<span className="text-sm text-gray-700"> with this order!</span>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Footer */}
			<div className="mt-16" />
			</div>
		</Layout>
	);
};

export default Payment;