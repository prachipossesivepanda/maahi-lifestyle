import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Square } from 'lucide-react';
import { IoMdCheckboxOutline } from "react-icons/io";
import Layout from '../../commonComponents/Layout';
import { useAuth } from '../../context/AuthContext';
import { addressApi } from '../../services/addressApi';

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

const AddressCard = ({ name, address, isDefault, onEdit, onDelete, onSetDefault }) => (
  <div className={`w-full border border-gray-200 bg-white shadow-sm ${isDefault ? '' : ''}`}>
    <div className="flex items-start justify-between p-5 bg-gray-200">
      <div>
        <div className="font-semibold text-gray-800">{name}</div>
        <div className="text-sm text-gray-600 mt-1 leading-relaxed">{address}</div>
      </div>
      <div className="flex items-center space-x-4 text-gray-500">
        <button 
          aria-label="edit" 
          className="hover:text-gray-700"
          onClick={onEdit}
        >
          <Pencil size={18} />
        </button>
        <button 
          aria-label="delete" 
          className="hover:text-gray-700"
          onClick={onDelete}
        >
          <Trash2 size={18} />
        </button>
        <button 
          aria-label="select" 
          className="hover:text-gray-700"
          onClick={onSetDefault}
        >
          {isDefault ? <IoMdCheckboxOutline className="text-orange-500" /> : <Square size={18} />}
        </button>
      </div>
    </div>
  </div>
);

const SavedAddress = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [addressLoading, setAddressLoading] = useState(false);
  const [addressError, setAddressError] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [addressForm, setAddressForm] = useState({
    name: '',
    phoneNumber: '',
    addressLine1: '',
    cityTown: '',
    state: '',
    pincode: '',
    isDefault: false
  });
  const [addressFormLoading, setAddressFormLoading] = useState(false);

  // Fetch addresses on component mount
  useEffect(() => {
    const fetchAddresses = async () => {
      if (user && user.phoneNumber) {
        try {
          setAddressLoading(true);
          setAddressError(null);
          console.log('🏠 Fetching addresses from API...');
          
          const response = await addressApi.getAddresses();
          console.log('✅ Addresses fetched from API:', response);
          
          // Handle API response structure
          const addressData = response.addresses || response;
          if (addressData && addressData.addressDetail) {
            setSavedAddresses(addressData.addressDetail);
          } else {
            setSavedAddresses([]);
          }
        } catch (error) {
          console.error('❌ Error fetching addresses from API:', error);
          
          // Check if it's a "no addresses found" error (404)
          if (error.status === 404 || error.message?.includes('No addresses found')) {
            // This is normal for new users - no need to show error
            setAddressError(null);
            setSavedAddresses([]);
          } else {
            // Only show error for actual failures
            setAddressError('Failed to fetch addresses');
          }
          
          // Fallback to localStorage
          try {
            const bookRaw = localStorage.getItem('maahi_addr_book_v1');
            const book = bookRaw ? JSON.parse(bookRaw) : [];
            setSavedAddresses(book);
          } catch { 
            setSavedAddresses([]); 
          }
        } finally {
          setAddressLoading(false);
        }
      } else {
        // For non-authenticated users, use localStorage
        try {
          const bookRaw = localStorage.getItem('maahi_addr_book_v1');
          const book = bookRaw ? JSON.parse(bookRaw) : [];
          setSavedAddresses(book);
        } catch { 
          setSavedAddresses([]); 
        }
      }
    };

    fetchAddresses();
  }, [user]);

  // Address management functions
  const handleEditAddress = async (addressId) => {
    try {
      console.log('✏️ Editing address:', addressId);
      // Navigate to edit address page or open modal
      navigate(`/edit-address/${addressId}`);
    } catch (error) {
      console.error('❌ Error editing address:', error);
    }
  };

  const handleDeleteAddress = async (addressId) => {
    try {
      if (window.confirm('Are you sure you want to delete this address?')) {
        console.log('🗑️ Deleting address:', addressId);
        await addressApi.deleteAddress(addressId);
        
        // Refresh addresses
        const response = await addressApi.getAddresses();
        const addressData = response.addresses || response;
        if (addressData && addressData.addressDetail) {
          setSavedAddresses(addressData.addressDetail);
        }
        
        console.log('✅ Address deleted successfully');
      }
    } catch (error) {
      console.error('❌ Error deleting address:', error);
      alert('Failed to delete address. Please try again.');
    }
  };

  const handleSetDefaultAddress = async (addressId) => {
    try {
      console.log('⭐ Setting default address:', addressId);
      // Find the address to update
      const address = savedAddresses.find(addr => addr._id === addressId);
      if (address) {
        await addressApi.updateAddress(addressId, { isDefault: true });
        
        // Refresh addresses
        const response = await addressApi.getAddresses();
        const addressData = response.addresses || response;
        if (addressData && addressData.addressDetail) {
          setSavedAddresses(addressData.addressDetail);
        }
        
        console.log('✅ Default address updated successfully');
      }
    } catch (error) {
      console.error('❌ Error setting default address:', error);
      alert('Failed to set default address. Please try again.');
    }
  };

  // Address form handling functions
  const handleAddressInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddressForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      setAddressFormLoading(true);
      console.log('📍 Adding new address:', addressForm);
      
      if (user && user.phoneNumber) {
        // Call API to add address
        await addressApi.createAddress(addressForm);
        
        // Refresh addresses
        const response = await addressApi.getAddresses();
        const addressData = response.addresses || response;
        if (addressData && addressData.addressDetail) {
          setSavedAddresses(addressData.addressDetail);
        }
      } else {
        // For non-authenticated users, save to localStorage
        const newAddress = {
          ...addressForm,
          _id: `addr_${Date.now()}`,
          createdAt: new Date().toISOString()
        };
        const updatedAddresses = [...savedAddresses, newAddress];
        setSavedAddresses(updatedAddresses);
        localStorage.setItem('maahi_addr_book_v1', JSON.stringify(updatedAddresses));
      }
      
      // Reset form and hide it
      setAddressForm({
        name: '',
        phoneNumber: '',
        addressLine1: '',
        cityTown: '',
        state: '',
        pincode: '',
        isDefault: false
      });
      setShowAddressForm(false);
      
      console.log('✅ Address added successfully');
    } catch (error) {
      console.error('❌ Error adding address:', error);
      alert('Failed to add address. Please try again.');
    } finally {
      setAddressFormLoading(false);
    }
  };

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
      <section className="px-0 pt-24 bg-white min-h-screen">
        <div className="w-full flex flex-col lg:flex-row">
          {/* Left Sidebar */}
          <aside className="hidden lg:flex bg-gray-50 border border-gray-200 flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <Link to="/profile"><SidebarLink label="Profile" /></Link>
            <Link to="/orderhistory"><SidebarLink label="Order History" /></Link>
            <SidebarLink label="Saved Address" active />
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
          <div className="relative min-w-0 flex-1 px-5 lg:mx-10 lg:px-0 pt-6 lg:pt-8 pb-16">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate('/profile')}
                  className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50"
                  aria-label="Back to profile"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <p className="text-xs uppercase tracking-[0.24em] text-gray-400">Address Book</p>
                <h1 className="mt-1 text-2xl font-semibold text-gray-800">Saved Addresses</h1>
              </div>
              <button 
                onClick={() => setShowAddressForm(true)}
                className="inline-flex items-center justify-center gap-2 rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors lg:hidden"
              >
                <span className="text-lg leading-none">＋</span>
                Add Address
              </button>
            </div>

            <hr className="mt-4 mb-6 border-gray-200" />

            {/* Loading State */}
            {addressLoading && (
              <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-md">
                🏠 Loading addresses...
              </div>
            )}

            {/* Error State */}
            {addressError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                ❌ {addressError}
              </div>
            )}

            {/* Address List */}
            {(!savedAddresses || savedAddresses.length === 0) ? (
              <div className="text-gray-600 bg-gray-50 border border-dashed border-gray-200 rounded-lg p-6 text-center">
                No addresses saved yet. Add your first address below.
              </div>
            ) : (
              <>
                {/* Find default address */}
                {(() => {
                  const defaultAddress = savedAddresses.find(addr => addr.isDefault);
                  const otherAddresses = savedAddresses.filter(addr => !addr.isDefault);

                  return (
                    <>
                      {/* Default Address Section */}
                      {defaultAddress && (
                        <>
            <div className="text-xs uppercase tracking-wide text-gray-400 mb-3">Default Address</div>
            <AddressCard
                            name={defaultAddress.name || '—'}
                            address={`${defaultAddress.addressLine1}, ${defaultAddress.cityTown}, ${defaultAddress.state} - ${defaultAddress.pincode}${defaultAddress.phoneNumber ? `, ${defaultAddress.phoneNumber}` : ''}`}
                            isDefault={true}
                            onEdit={() => handleEditAddress(defaultAddress._id)}
                            onDelete={() => handleDeleteAddress(defaultAddress._id)}
                            onSetDefault={() => handleSetDefaultAddress(defaultAddress._id)}
                          />
                        </>
                      )}

                      {/* More Addresses Section */}
                      {otherAddresses.length > 0 && (
                        <>
            <div className="text-xs uppercase tracking-wide text-gray-400 mt-8 mb-3">More Addresses</div>
            <div className="space-y-3">
                            {otherAddresses.map((addr, idx) => (
                              <AddressCard
                                key={addr._id || `addr-${idx}`}
                                name={addr.name}
                                address={`${addr.addressLine1}, ${addr.cityTown}, ${addr.state} - ${addr.pincode}${addr.phoneNumber ? `, ${addr.phoneNumber}` : ''}`}
                                isDefault={false}
                                onEdit={() => handleEditAddress(addr._id)}
                                onDelete={() => handleDeleteAddress(addr._id)}
                                onSetDefault={() => handleSetDefaultAddress(addr._id)}
                              />
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  );
                })()}
              </>
            )}

            {/* Add New Address Section */}
            <div className="pt-8">
              {showAddressForm ? (
                <form onSubmit={handleAddAddress} className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="text-lg font-medium text-gray-900">Add New Address</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 font-medium mb-1">NAME *</label>
                      <input
                        type="text"
                        name="name"
                        value={addressForm.name}
                        onChange={handleAddressInputChange}
                        required
                        className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 font-medium mb-1">PHONE NUMBER *</label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        value={addressForm.phoneNumber}
                        onChange={handleAddressInputChange}
                        required
                        className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Enter phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-500 font-medium mb-1">ADDRESS LINE 1 *</label>
                    <input
                      type="text"
                      name="addressLine1"
                      value={addressForm.addressLine1}
                      onChange={handleAddressInputChange}
                      required
                      className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                      placeholder="Enter street address"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs text-gray-500 font-medium mb-1">CITY/TOWN *</label>
                      <input
                        type="text"
                        name="cityTown"
                        value={addressForm.cityTown}
                        onChange={handleAddressInputChange}
                        required
                        className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Enter city"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 font-medium mb-1">STATE *</label>
                      <input
                        type="text"
                        name="state"
                        value={addressForm.state}
                        onChange={handleAddressInputChange}
                        required
                        className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Enter state"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-500 font-medium mb-1">PINCODE *</label>
                      <input
                        type="text"
                        name="pincode"
                        value={addressForm.pincode}
                        onChange={handleAddressInputChange}
                        required
                        className="w-full h-10 border border-gray-300 rounded-lg px-3 text-sm focus:outline-none focus:border-gray-400"
                        placeholder="Enter pincode"
                      />
                    </div>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="isDefault"
                      checked={addressForm.isDefault}
                      onChange={handleAddressInputChange}
                      className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <label className="ml-2 text-sm text-gray-700">Set as default address</label>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddressForm(false);
                        setAddressForm({
                          name: '',
                          phoneNumber: '',
                          addressLine1: '',
                          cityTown: '',
                          state: '',
                          pincode: '',
                          isDefault: false
                        });
                      }}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={addressFormLoading}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors disabled:opacity-50"
                    >
                      {addressFormLoading ? 'Adding...' : 'Add Address'}
                    </button>
                  </div>
                </form>
              ) : (
              <div className="pt-2 flex justify-center">
                  <button 
                    onClick={() => setShowAddressForm(true)}
                    className="hidden lg:inline-flex items-center gap-3 border border-gray-300 rounded px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
                  >
                  <span className="text-xl leading-none">＋</span>
                  ADD NEW ADDRESS
                  </button>
              </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SavedAddress;