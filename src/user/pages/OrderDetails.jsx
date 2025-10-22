import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Card, { CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "../commonComponents/Card.jsx";
import Button from "../commonComponents/Button.jsx";
import Progress from "../commonComponents/Progress.jsx";
import { orderApi } from "../services/orderApi";
import { useAuth } from "../context/AuthContext";
import Layout from "../commonComponents/Layout";

const statusSteps = [
  { key: 'Order Placed', label: 'Order Placed' },
  { key: 'Ready to Dispatch', label: 'Ready to Dispatch' },
  { key: 'Dispatched', label: 'Dispatched' },
  { key: 'Delivered', label: 'Delivered' },
];

const cancelledStatusSteps = [
  { key: 'Order Placed', label: 'Order Placed' },
  { key: 'Order Cancelled', label: 'Order Cancelled' },
  { key: 'Refund Processed', label: 'Refund Processed' },
];

const getMockOrderById = (id) => {
  try {
    const raw = localStorage.getItem('maahi_orders_v1');
    const list = raw ? JSON.parse(raw) : [];
    const found = list.find((o) => String(o.id).replace('#','') === String(id).replace('#',''));
    if (found) return found;
  } catch {}
  // fallback mock
  return {
    id: `#${id}`,
    createdAt: new Date('2025-06-22').toISOString(),
    status: 'Order Placed',
    paymentMethod: 'upi',
    items: [
      {
        id: 'sku-1',
        name: 'Olive Unisex Oversized Hoodie',
        size: 'M',
        qty: 1,
        image: '/placeholder-image.jpg',
        price: 1100,
      }
    ],
    address: (() => {
      try { return JSON.parse(localStorage.getItem('maahi_addr_v1')) || null; } catch { return null; }
    })(),
    totals: {
      mrp: 1840,
      discounted: 1200,
      gst: 90,
      shipping: 0,
      coupon: 50,
      final: 1240,
    }
  };
};

const computeProgress = (order) => {
  // Handle cancelled orders
  if (order?.isOrderCancelled || order?.orderStatus === 'Cancelled') {
    const cancelledStatusMap = {
      'Order Placed': 0,
      'Order Cancelled': 50,
      'Refund Processed': 100,
    };
    return cancelledStatusMap[order?.orderStatus] ?? 0;
  }
  
  // Handle normal orders
  const statusMap = {
    'Order Placed': 0,
    'Ready to Dispatch': 33,
    'Dispatched': 66,
    'Delivered': 100,
  };
  return statusMap[order?.status] ?? 0;
};

// Get the current step index based on order status
const getCurrentStepIndex = (order) => {
  const statusIndex = statusSteps.findIndex(step => step.key === order?.status);
  return statusIndex >= 0 ? statusIndex : 0;
};

// Get the current step index for progress bar (0-based)
const getProgressStepIndex = (order) => {
  // Handle cancelled orders
  if (order?.isOrderCancelled || order?.orderStatus === 'Cancelled') {
    // Map backend status to frontend step key
    let stepKey = order?.orderStatus;
    if (stepKey === 'Cancelled') {
      stepKey = 'Order Cancelled';
    }
    const statusIndex = cancelledStatusSteps.findIndex(step => step.key === stepKey);
    return statusIndex >= 0 ? statusIndex : 1; // Default to "Order Cancelled" step (index 1)
  }
  
  // Handle normal orders
  const statusIndex = statusSteps.findIndex(step => step.key === order?.status);
  return statusIndex >= 0 ? statusIndex : 0;
};

// Get status date based on order status
const getStatusDate = (order, status) => {
  if (status === 'Order Placed') {
    return order?.createdAt ? new Date(order.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  }
  
  // Handle cancelled order dates
  if (order?.isOrderCancelled || order?.orderStatus === 'Cancelled') {
    if (status === 'Order Cancelled') {
      // Use orderStatusDate or createdAt + 3 days as fallback
      if (order?.orderStatusDate) {
        return new Date(order.orderStatusDate).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
      }
      // Fallback: 3 days after order placed
      const orderDate = new Date(order?.createdAt);
      orderDate.setDate(orderDate.getDate() + 3);
      return orderDate.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
    }
    if (status === 'Refund Processed') {
      // Use refund date or 3 days after cancellation
      if (order?.refund?.requestDate) {
        const refundDate = new Date(order.refund.requestDate);
        refundDate.setDate(refundDate.getDate() + 3);
        return refundDate.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
      }
      // Fallback: 6 days after order placed
      const orderDate = new Date(order?.createdAt);
      orderDate.setDate(orderDate.getDate() + 6);
      return orderDate.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
    }
  }
  
  // For other statuses, you can add logic to get dates from orderStatusDate or other fields
  return '';
};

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

const OrderDetails = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  console.log('🔍 OrderDetails - useParams():', useParams());
  console.log('🔍 OrderDetails - orderId from params:', orderId);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('🔍 OrderDetails useEffect - orderId:', orderId, 'user:', user);
        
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
          console.log('📦 Using mock data for non-authenticated user');
          const data = getMockOrderById(orderId);
          setOrder(data);
        }
      } catch (error) {
        console.error('❌ Error fetching order details:', error);
        setError('Failed to fetch order details');
        
        console.log('📦 Falling back to mock data due to error');
        const data = getMockOrderById(orderId);
        setOrder(data);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, user]);

  const progress = useMemo(() => computeProgress(order), [order]);
  const cancelled = order?.status === 'Order Cancelled';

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

  const first = order.items?.[0];

  return (
    <Layout>
      <div className="pt-24 pb-16 bg-white min-h-screen">
        <div className="w-full px-0 md:px-6">
          {error && (
            <div className="mb-4 p-3 bg-yellow-100 border border-yellow-400 text-yellow-700 rounded-md">
              ⚠️ Unable to fetch latest order details. Showing cached information.
            </div>
          )}
          
          <div className="text-xs text-gray-700 mb-3">ORDER ID : <span className="font-medium">{order.id}</span></div>

          <div className="grid grid-cols-12 gap-6">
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
                  onClick={() => { logout(); navigate('/login'); }}
                >
                  Logout
                </button>
              </div>
            </aside>

            <div className="col-span-12 md:col-span-9 flex flex-col gap-6">
              <div className="space-y-6">
                <Card className="shadow-none">
                  <CardHeader className="flex items-center justify-between">
                    <div>
                      <CardTitle>{cancelled ? 'Order Cancelled' : 'Order Confirmed'}</CardTitle>
                      <CardDescription>{cancelled ? 'Your order is cancelled & the transaction is closed from our end.' : 'Under Processing. Your order is confirmed & being processed by our internal team.'}</CardDescription>
                    </div>
                    <Button variant="outline" onClick={() => window.print()} className="h-9">DOWNLOAD INVOICE</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="p-4 bg-orange-50/60">
                      <div className="flex items-start gap-4">
                        <div className="w-28 h-28 rounded overflow-hidden bg-gray-100">
                          <img src={first?.image} alt={first?.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">{first?.name}</div>
                          <div className="text-xs text-gray-600">Size : {first?.size} , Qty : {first?.qty}</div>
                          <div className="text-sm font-semibold mt-1">₹{(first?.price || 0).toFixed(2)}</div>
                        </div>
                      </div>
                    </div>

                    {order.items && order.items.length > 1 && (
                      <div className="p-4">
                        <div className="text-xs text-gray-700 mb-2">Other items in this order</div>
                        <div className="flex gap-3 overflow-auto">
                          {order.items.slice(1).map((it, idx) => (
                            <div key={`oth-${idx}`} className="flex items-center gap-3 rounded border p-2 min-w-[260px] bg-white">
                              <div className="w-12 h-12 rounded overflow-hidden bg-gray-100">
                                <img src={it.image} alt={it.name} className="w-full h-full object-cover" />
                              </div>
                              <div className="text-xs">
                                <div className="font-medium text-gray-900 line-clamp-1">{it.name}</div>
                                <div className="text-gray-600">Size : {it.size} , Qty : {it.qty}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-none">
                  <CardHeader className="py-2 bg-gray-50">
                    <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Order Status</div>
                  </CardHeader>
                  <CardContent>
                    {(() => {
                      const currentStepIndex = getProgressStepIndex(order);
                      const isCancelled = order?.isOrderCancelled || order?.orderStatus === 'Cancelled';
                      const currentStatusSteps = isCancelled ? cancelledStatusSteps : statusSteps;
                      const colsClass = isCancelled ? 'grid-cols-3' : 'grid-cols-4';
                      console.log('🔍 Progress bar - Order status:', order?.status, 'Order status:', order?.orderStatus, 'Current step index:', currentStepIndex, 'Is cancelled:', isCancelled);
                      console.log('🔍 Progress bar - Using status steps:', currentStatusSteps.map(s => s.key));
                      return (
                        <div className="space-y-4">
                          <div className="relative h-9">
                            {/* Base gray dashed line */}
                            <div className="absolute left-0 right-0 top-5 border-t-2 border-dashed border-gray-400" style={{ width: '100%' }} />
                            
                            {/* Progress line - fills as order progresses */}
                            <div 
                              className="absolute top-5 border-t-2 border-orange-500 transition-all duration-500 ease-in-out"
                              style={{ 
                                width: currentStepIndex > 0 ? `${(currentStepIndex / (currentStatusSteps.length - 1)) * 100}%` : '0%',
                                left: '0%'
                              }}
                            />
                            
                            <div className="relative flex justify-between items-center h-9">
                              {currentStatusSteps.map((s, idx) => {
                                const stepsCount = currentStatusSteps.length;
                                const isActive = idx <= currentStepIndex; // All steps up to current status are active
                                const position = (idx / (stepsCount - 1)) * 100;
                                console.log(`🔍 Step ${idx} (${s.key}): isActive=${isActive}, position=${position}%`);
                                return (
                                  <div
                                    key={s.key}
                                    className="absolute"
                                    style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
                                  >
                                    <span className={`inline-grid place-items-center w-5 h-5 border-2 bg-white ${isActive ? 'border-orange-500' : 'border-gray-400'}`}>
                                      <span className={`inline-block w-2.5 h-2.5 ${isActive ? 'bg-orange-500' : 'bg-gray-300'}`} />
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                          <div className={`grid ${colsClass} gap-2`}>
                            {currentStatusSteps.map((s, idx) => {
                              const statusDate = getStatusDate(order, s.key);
                              const isCurrentStep = idx === currentStepIndex;
                              const position = (idx / (currentStatusSteps.length - 1)) * 100;
                              return (
                                <div 
                                  key={s.key} 
                                  className="flex flex-col items-center justify-center"
                                  style={{ 
                                    position: 'relative',
                                    left: `${position}%`,
                                    transform: 'translateX(-50%)',
                                    width: '0px' // This ensures the div doesn't take up space
                                  }}
                                >
                                  <div className={`text-sm text-center whitespace-nowrap ${isCurrentStep ? 'text-orange-600 font-semibold' : 'text-gray-900'}`}>
                                    {s.label}
                                  </div>
                                  {statusDate && (
                                    <div className="text-[11px] text-gray-500 text-center whitespace-nowrap">
                                      {statusDate}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

                <div className="text-xs text-gray-700 mt-2">Need help with this order? <a href="#" className="text-orange-600">WhatsApp Us</a></div>

                <Card className="shadow-none">
                  <CardHeader className="py-2 bg-gray-50">
                    <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Delivery Address</div>
                  </CardHeader>
                  <CardContent>
                    {order.address ? (
                      <div className="text-sm text-gray-800">
                        <div className="font-medium">{order.address.name}, {order.address.pincode}</div>
                        <div>{order.address.address}</div>
                        <div>{order.address.city}, {order.address.state}</div>
                      </div>
                    ) : (
                      <div className="text-sm text-gray-600">No address found.</div>
                    )}
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="shadow-none">
                  <CardHeader className="py-2 bg-gray-50">
                    <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Total Bill Summary ({order.items?.length || 0} {order.items?.length === 1 ? 'item' : 'items'})</div>
                    <div className="text-xs text-gray-600 mt-1">{new Date(order.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'long', year: 'numeric' })}</div>
                  </CardHeader>
                  <CardContent className="text-sm space-y-2">
                    <div className="flex items-center justify-between"><span>Cart Total (MRP)</span><span className="line-through text-gray-500">₹{(order.totals?.mrp || 0).toFixed(0)}</span></div>
                    <div className="flex items-center justify-between"><span>Discounted Price</span><span>₹{(order.totals?.discounted || 0).toFixed(0)}</span></div>
                    <div className="flex items-center justify-between text-orange-600"><span>Coupon Discount</span><span className={`${(order.totals?.coupon||0) > 0 ? '' : 'text-gray-500'}`}>- ₹{(order.totals?.coupon || 0).toFixed(0)}</span></div>
                    <div className="flex items-center justify-between"><span>GST</span><span>₹{(order.totals?.gst || 0).toFixed(1)}</span></div>
                    <div className="flex items-center justify-between"><span>Shipping Charges</span><span className="uppercase">{(order.totals?.shipping || 0) === 0 ? 'FREE' : `₹${(order.totals?.shipping || 0).toFixed(0)}`}</span></div>
                  </CardContent>
                  <CardFooter className="flex items-center justify-between font-medium">
                    <span>Total Amount</span>
                    <span>₹{(order.totals?.final || 0).toFixed(1)}</span>
                  </CardFooter>
                  <div className="px-4 pb-4">
                    <div className="text-center text-xs text-gray-700 rounded bg-orange-50 py-2">
                      Hooray! You saved <span className="text-orange-600 font-semibold">₹{Math.max(0, (order.totals?.mrp||0)-(order.totals?.discounted||0)).toFixed(0)}/-</span> in this order!
                    </div>
                  </div>
                </Card>

                <Card className="shadow-none">
                  <CardHeader className="py-2 bg-gray-50">
                    <div className="text-[11px] font-medium tracking-wide text-gray-700 uppercase">Payment Method</div>
                  </CardHeader>
                  <CardContent className="text-sm text-gray-800 capitalize flex items-center gap-3">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/2560px-UPI-Logo-vector.svg.png" alt="upi" className="w-6 h-6 object-contain" />
                    <span>{order.paymentMethod || 'UPI (PhonePe)'}</span>
                  </CardContent>
                </Card>

                {/* Show cancel button only if order can be cancelled */}
                {!order.isOrderCancelled && !["Dispatched", "Delivered", "Cancelled"].includes(order.orderStatus) && (
                  <div className="flex items-center justify-center mt-6">
                    <Button variant="outline" className="px-6" onClick={() => navigate(`/orders/${String(order.id).replace('#','')}/cancel`)}>CANCEL ORDER</Button>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-12" />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetails;