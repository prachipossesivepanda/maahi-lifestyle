import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../commonComponents/Layout';
import { useAuth } from '../../context/AuthContext';
import { orderApi } from '../../services/orderApi';

const SidebarLink = ({ label, active = false }) => {
  return (
    <button
      className={`block w-full text-left px-5 py-3 text-[14px]  ${
        active
          ? 'bg-[#D2691E] text-white font-medium border-t border-b border-gray-200'
          : 'text-[#4B5563] hover:bg-gray-100'
      }`}
    >
      {label}
    </button>
  );
};

const OrderHistory = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderError, setOrderError] = useState(null);

  // Fetch orders on component mount
  useEffect(() => {
    const fetchOrders = async () => {
      if (user && user.phoneNumber) {
        try {
          setOrderLoading(true);
          setOrderError(null);
          console.log('📦 Fetching order history from API...');
          
          const response = await orderApi.getOrderHistory();
          console.log('✅ Orders fetched from API:', response);
          
          // Handle API response structure
          const orderData = response.data || response;
          setOrders(Array.isArray(orderData) ? orderData : []);
        } catch (error) {
          console.error('❌ Error fetching orders from API:', error);
          setOrderError('Failed to fetch order history');
          
          // Fallback to localStorage
          try {
            const raw = localStorage.getItem('maahi_orders_v1');
            setOrders(raw ? JSON.parse(raw) : []);
          } catch { 
            setOrders([]); 
          }
        } finally {
          setOrderLoading(false);
        }
      } else {
        // For non-authenticated users, use localStorage
        try {
          const raw = localStorage.getItem('maahi_orders_v1');
          setOrders(raw ? JSON.parse(raw) : []);
        } catch { 
          setOrders([]); 
        }
      }
    };

    fetchOrders();
  }, [user]);

  const handleLogout = async () => {
    try {
      // Only call logout API if user is authenticated
      if (user && logout) {
        await logout();
      }
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  return (
    <Layout>
      <section className="px-0 pt-24 bg-white">
        <div className="w-full flex">
          {/* Left Sidebar */}
          <aside className="bg-gray-50 border border-gray-200 flex flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <Link to="/profile"><SidebarLink label="Profile" /></Link>
            <SidebarLink label="Order History" active />
            <Link to="/savedaddress"><SidebarLink label="Saved Address" /></Link>
            <Link to="/tbyb"><SidebarLink label="TBYB Gallery" /></Link>
            <Link to="/partner"><SidebarLink label="Become Partner" /></Link>
            <Link to="/settings"><SidebarLink label="Settings" /></Link>
            <Link to="/helpcenter"><SidebarLink label="Help Center" /></Link>
            <div className="mt-auto pt-2">
              <button 
                className="w-full text-left px-5 py-3 text-[14px] rounded text-[#B91C1C] hover:bg-red-50"
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          </aside>

          {/* Right Content */}
          <div className="relative min-w-0 flex-1 mx-10 pt-8">
            <h1 className="text-2xl font-semibold text-gray-800">Order History</h1>
            <hr className="mt-4 mb-6 border-gray-200" />

            {/* Loading State */}
            {orderLoading && (
              <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-md">
                📦 Loading order history...
              </div>
            )}

            {/* Error State */}
            {orderError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                ❌ {orderError}
              </div>
            )}

            {/* Orders Display */}
            {(!orders || orders.length === 0) ? (
              <div className="text-sm text-gray-600">
                {orderLoading ? 'Loading...' : 'You have not placed any orders yet.'}
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order, index) => {
                  const orderId = order.orderId || order._id || order.id;
                  console.log('🔍 Order data for navigation:', { order, orderId, index });
                  return (
                    <div key={orderId || `order-${index}`} className="rounded-md bg-[#f8eee8] cursor-pointer" onClick={() => {
                      console.log('🖱️ Clicking on order:', orderId);
                      if (orderId) {
                        const cleanOrderId = String(orderId).replace('#','');
                        const targetUrl = `/orders/${cleanOrderId}`;
                        console.log('🌐 Navigating to URL:', targetUrl);
                        navigate(targetUrl);
                      } else {
                        console.error('❌ No order ID found for order:', order);
                        alert('Order ID not found');
                      }
                    }}>
                      <div className="p-4 flex items-start gap-4">
                        <div className="w-16 h-16 rounded-md overflow-hidden bg-gray-100 shrink-0">
                          <img 
                            src={order.orderDetails?.[0]?.itemId?.image || order.items?.[0]?.image} 
                            alt={order.orderDetails?.[0]?.itemId?.name || order.items?.[0]?.name || 'Product'} 
                            className="w-full h-full object-cover" 
                          />
                        </div>
                        <div className="flex-1">
                          <div className="text-[11px] text-gray-600">ID: {order.orderId || order.id || '#—'}</div>
                          <div className="text-sm font-medium text-gray-900">
                            {order.orderDetails?.[0]?.itemId?.name || order.items?.[0]?.name || 'Product'}
                          </div>
                          <div className="text-xs text-gray-600">
                            Size: {order.orderDetails?.[0]?.size || order.items?.[0]?.size || '-'} , 
                            Qty: {order.orderDetails?.[0]?.quantity || order.items?.[0]?.qty || 1}
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            Total: ₹{order.totalAmount || order.total || '—'}
                          </div>
                        </div>
                        <div className="text-right text-[12px] text-gray-700 leading-5">
                          <div className="font-medium">{order.orderStatus || order.status || 'Order Confirmed'}</div>
                          <div className="text-[10px] text-gray-500">
                            {new Date(order.createdAt || order.orderDate).toLocaleDateString(undefined, { day: '2-digit', month: 'long', year: 'numeric' })}
                          </div>
                          <div className="text-[10px] text-gray-500 mt-1">
                            Payment: {order.paymentStatus || order.payment || 'Pending'}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OrderHistory;
