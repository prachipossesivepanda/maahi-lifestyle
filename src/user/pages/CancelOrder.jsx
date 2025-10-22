
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card, { CardContent, CardHeader, CardTitle } from "../commonComponents/Card.jsx";
import { orderApi } from "../services/orderApi";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import Layout from "../commonComponents/Layout";

// Transform API order response to match the expected display format
const transformApiOrderToDisplayFormat = (apiOrder) => {
  console.log('🔄 Transforming API order to display format:', apiOrder);
  
  const orderDetails = apiOrder.orderDetails || [];
  
  const items = orderDetails.map(detail => ({
    id: detail.skuId || detail._id,
    name: detail.itemId?.name || 'Product',
    size: detail.size || '-',
    qty: detail.quantity || 1,
    image: detail.itemId?.image || '/placeholder-image.jpg',
    price: detail.itemId?.discountedPrice || detail.itemId?.MRP || 0,
  }));

  let subtotal = 0;
  let tax = 0;
  let shipping = 0;
  
  if (apiOrder.invoice && Array.isArray(apiOrder.invoice)) {
    apiOrder.invoice.forEach(item => {
      switch (item.key) {
        case 'subtotal':
          subtotal = item.value || 0;
          break;
        case 'tax':
          tax = item.value || 0;
          break;
        case 'shipping':
          shipping = item.value || 0;
          break;
      }
    });
  }

  const totals = {
    mrp: subtotal || apiOrder.totalAmount || 0,
    discounted: subtotal || apiOrder.totalAmount || 0,
    gst: tax,
    shipping: shipping,
    coupon: 0,
    final: apiOrder.totalAmount || 0,
  };

  const address = apiOrder.shippingAddressId ? {
    name: apiOrder.shippingAddressId.name || '',
    address: apiOrder.shippingAddressId.addressLine1 || '',
    city: apiOrder.shippingAddressId.cityTown || '',
    state: apiOrder.shippingAddressId.state || '',
    pincode: apiOrder.shippingAddressId.pincode || '',
  } : null;

  const transformedOrder = {
    id: apiOrder.orderId || apiOrder._id,
    createdAt: apiOrder.createdAt,
    status: apiOrder.orderStatus || 'Order Placed',
    paymentMethod: apiOrder.paymentMethod || 'upi',
    items: items,
    address: address,
    totals: totals,
    orderStatus: apiOrder.orderStatus,
    paymentStatus: apiOrder.paymentStatus,
    isOrderPlaced: apiOrder.isOrderPlaced,
    isOrderCancelled: apiOrder.isOrderCancelled,
    deliveryDate: apiOrder.deliveryDate,
  };

  console.log('✅ Transformed order:', transformedOrder);
  return transformedOrder;
};

const CancelOrder = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user, logout: authLogout } = useAuth();
  const [order, setOrder] = useState(null);
  const [reason, setReason] = useState("");
  const [desc, setDesc] = useState("");
  const [agree, setAgree] = useState(false);
  const [refundMode, setRefundMode] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('🔍 CancelOrder useEffect - orderId:', orderId, 'user:', user);
        
        if (!orderId || orderId === 'undefined') {
          console.error('❌ Invalid order ID:', orderId);
          setError('Invalid order ID');
          setLoading(false);
          return;
        }
        
        if (user && user.phoneNumber) {
          console.log('📦 Fetching order details from API for orderId:', orderId);
          const response = await orderApi.getOrderById(orderId);
          console.log('✅ Order details fetched from API:', response);
          
          const transformedOrder = transformApiOrderToDisplayFormat(response);
          setOrder(transformedOrder);
        } else {
          console.log('📦 User not authenticated, redirecting to login');
          toast.error('Please login to cancel order');
          navigate('/login');
        }
      } catch (error) {
        console.error('❌ Error fetching order details:', error);
        setError('Failed to fetch order details');
        toast.error('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, user, navigate]);

  const first = order?.items?.[0];

  const submitCancel = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!agree) {
      toast.error('Please agree to the terms and conditions');
      return;
    }
    if (!reason) {
      toast.error('Please select a reason for cancellation');
      return;
    }
    if (!desc.trim()) {
      toast.error('Please provide a description for cancellation');
      return;
    }
    if (!refundMode) {
      toast.error('Please select a refund mode');
      return;
    }

    // Check if order can be cancelled
    if (order?.isOrderCancelled) {
      toast.error('Order is already cancelled');
      return;
    }

    const nonCancellableStatuses = ["Dispatched", "Delivered", "Cancelled"];
    if (nonCancellableStatuses.includes(order?.orderStatus)) {
      toast.error(`Order cannot be cancelled in ${order.orderStatus} status`);
      return;
    }

    try {
      setSubmitting(true);
      console.log('🚀 Submitting order cancellation:', { orderId: orderId, reason, desc, refundMode });

      // Prepare cancellation data
      const cancelData = {
        orderId: orderId,
        refundReason: `${reason}: ${desc}`,
      };

      // Call API to cancel order
      const response = await orderApi.cancelOrder(cancelData);
      console.log('✅ Order cancelled successfully:', response);

      toast.success('Order cancelled successfully!');
      
      // Navigate back to order details
      navigate(`/orders/${orderId}`);
    } catch (error) {
      console.error('❌ Error cancelling order:', error);
      
      // Show specific error message
      let errorMessage = 'Failed to cancel order. Please try again.';
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <Layout>
        <div className="pt-24 container mx-auto px-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-lg font-medium text-gray-900 mb-2">Loading Order Details...</div>
              <div className="text-sm text-gray-600">Please wait while we fetch your order information</div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Error state
  if (error && !order) {
    return (
      <Layout>
        <div className="pt-24 container mx-auto px-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-lg font-medium text-red-600 mb-2">Error Loading Order</div>
              <div className="text-sm text-gray-600 mb-4">{error}</div>
              <button 
                onClick={() => window.location.reload()} 
                className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // Order not found
  if (!order) {
    return (
      <Layout>
        <div className="pt-24 container mx-auto px-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-lg font-medium text-gray-900 mb-2">Order Not Found</div>
              <div className="text-sm text-gray-600 mb-4">The order you're looking for doesn't exist or you don't have permission to view it.</div>
              <button 
                onClick={() => navigate('/profile')} 
                className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
              >
                Back to Profile
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="pt-24 pb-16 min-h-screen bg-white">
        <div className="w-full px-6">
          {error && (
            <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-md">
              ⚠️ Unable to fetch latest order details. Showing cached information.
            </div>
          )}
          
          {/* Breadcrumb-like text */}
          <div className="text-[11px] text-gray-600 mb-3">Order History / Order Details / <span className="text-orange-600">Cancel Order</span></div>

          <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="col-span-12 md:col-span-3 border-r border-gray-200 bg-transparent sticky top-[88px] self-start h-[calc(100vh-120px)] overflow-auto">
            <div className="flex flex-col h-full w-full">
              <nav className="py-2">
                {[
                  { label: 'Profile', to: '/profile' },
                  { label: 'Order History', to: '/profile' },
                  { label: 'Saved Address', to: '/profile' },
                  { label: 'Saved Bank Details', to: '/profile' },
                  { label: 'Try Before You Buy (TBYB)', to: '/try-before' },
                  { label: 'Become Partner', to: '/profile' },
                  { label: 'Settings', to: '/profile' },
                  { label: 'Help Center', to: '/profile' },
                ].map((item) => (
                  <button
                    key={item.label}
                    className={`w-full text-left px-4 py-3 text-sm border-l-4 ${item.label === 'Order History' ? 'bg-orange-600 text-white border-orange-600' : 'text-gray-700 hover:bg-gray-50 border-transparent'}`}
                    onClick={() => navigate(item.to)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="mt-auto border-t" />
              <button
                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-gray-50"
                onClick={() => { authLogout(); navigate('/login'); }}
              >
                Logout
              </button>
            </div>
          </aside>

          {/* Main content */}
          <div className="col-span-12 md:col-span-9 flex flex-col gap-4">
            {/* Product summary */}
            <div className="rounded bg-orange-50/60 p-4 flex items-start gap-4">
              <div className="w-28 h-28 rounded overflow-hidden bg-gray-100">
                {first && <img src={first.image} alt={first.name} className="w-full h-full object-cover" />}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{first?.name || 'Product'}</div>
                <div className="text-xs text-gray-600">Winter collections</div>
                <div className="text-xs text-gray-600">Size : {first?.size || '-'} , Qty : {first?.qty || 1}</div>
                <div className="text-sm font-semibold mt-1">₹{(first?.price || 0).toFixed(2)}</div>
              </div>
            </div>

            {/* Cancel form */}
            <Card className="mt-2 shadow-none border border-gray-200">
              <CardHeader className="py-2 bg-gray-50">
                <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Cancel Order</div>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitCancel} className="space-y-5">
                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1 uppercase">Reason for cancellation</label>
                    <div className="relative">
                      <select value={reason} onChange={(e) => setReason(e.target.value)} className="w-full h-11 border border-gray-300 rounded px-3 text-sm appearance-none focus:outline-none focus:ring-0 focus:border-gray-400">
                        <option value="">Select option</option>
                        <option value="changed_mind">I changed my mind</option>
                        <option value="found_cheaper">Found a better price elsewhere</option>
                        <option value="delay">Delivery taking too long</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] text-gray-500 mb-1 uppercase">Tell us more about the issue</label>
                    <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="w-full min-h-[120px] border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-0 focus:border-gray-400" placeholder="Write here..." />
                    <div className="text-[10px] text-gray-500 text-right">(max. 500 words)</div>
                  </div>

                  <label className="flex items-start gap-2 text-xs text-gray-700">
                    <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-[3px]" />
                    <span>I confirm that I agree to the terms & conditions and wish to proceed with the cancel request. For more details, check <a href="#" className="text-orange-600">Terms & Conditions</a>.</span>
                  </label>

                  <div className="border-t pt-4">
                    <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Choose refund mode</div>
                    <div className="mt-3 space-y-3">
                      <label className="flex items-start gap-3 text-sm text-gray-800">
                        <input
                          type="checkbox"
                          value="source"
                          checked={refundMode==='source'}
                          onChange={(e)=> setRefundMode(e.target.checked ? 'source' : (refundMode==='source' ? '' : refundMode))}
                          className="mt-[2px] w-4 h-4 border-gray-300 rounded-sm accent-black"
                        />
                        <span>
                          <div className="font-medium">Back to source</div>
                          <div className="text-xs text-gray-600">Your refund will be automatically credited to the same account or payment method you used during purchase.</div>
                        </span>
                      </label>

                      <label className="flex items-start gap-3 text-sm text-gray-800">
                        <input
                          type="checkbox"
                          value="other"
                          checked={refundMode==='other'}
                          onChange={(e)=> setRefundMode(e.target.checked ? 'other' : (refundMode==='other' ? '' : refundMode))}
                          className="mt-[2px] w-4 h-4 border-gray-300 rounded-sm accent-black"
                        />
                        <span>
                          <div className="font-medium">Other Bank Account</div>
                          <div className="text-xs text-gray-600">Choose this if you’d prefer the refund to be transferred to a different bank account of your choice.</div>
                        </span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-center">
                    <button 
                      type="submit" 
                      disabled={submitting}
                      className={`px-6 py-2 text-white text-sm font-medium rounded transition-colors ${
                        submitting 
                          ? 'bg-gray-400 cursor-not-allowed' 
                          : 'bg-black hover:bg-gray-800'
                      }`}
                    >
                      {submitting ? 'CANCELLING...' : 'CANCEL ORDER'}
                    </button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
          </div>
          <div className="mt-12" />
        </div>
      </div>
    </Layout>
  );
};

export default CancelOrder;


