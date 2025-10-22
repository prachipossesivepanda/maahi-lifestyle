import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../commonComponents/Layout';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/authApi';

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

const Profile = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: '',
    email: ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState(null);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [fetchedProfileData, setFetchedProfileData] = useState(null);

  // Fetch profile data on component mount
  useEffect(() => {
    const fetchProfile = async () => {
      if (user && user.phoneNumber) {
        try {
          setProfileLoading(true);
          setProfileError(null);
          console.log('📱 Fetching fresh profile data...');
          
          const response = await authApi.getProfile();
          console.log('✅ Profile data fetched:', response);
          
          // Extract data from response (API returns { data: { name, email, phoneNumber } })
          const profileData = response.data || response;
          console.log('📋 Extracted profile data:', profileData);
          
          // Store fetched profile data
          setFetchedProfileData(profileData);
          
          // Update profile form with fresh data
          setProfileForm({
            name: profileData.name || '',
            email: profileData.email || ''
          });
        } catch (error) {
          console.error('❌ Error fetching profile:', error);
          setProfileError('Failed to fetch profile data');
          // Fallback to existing user data
          setProfileForm({
            name: user.name || '',
            email: user.email || ''
          });
        } finally {
          setProfileLoading(false);
        }
      } else {
        // Use static fallback data
        setProfileForm({
          name: "John Doe",
          email: "john.doe@example.com"
        });
      }
    };

    fetchProfile();
  }, [user]);

  // Update profile form when user data changes
  useEffect(() => {
    const currentUser = user || {
      name: "John Doe",
      email: "john.doe@example.com"
    };
    setProfileForm({
      name: currentUser.name || '',
      email: currentUser.email || ''
    });
  }, [user]);

  // Profile update functions
  const handleProfileInputChange = (e) => {
    const { name, value } = e.target;
    setProfileForm(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error messages when user starts typing
    if (profileError) {
      setProfileError(null);
    }
  };

  const handleEditProfile = () => {
    setIsEditing(true);
    // Clear any existing error messages
    setProfileError(null);
    setUpdateSuccess(false);
  };

  const handleProfileSave = async () => {
    try {
      setUpdateLoading(true);
      setProfileError(null);
      setUpdateSuccess(false);
      
      // Only call API if user is authenticated, otherwise just update local state
      if (user && updateProfile) {
        console.log('💾 Saving profile data:', profileForm);
        const response = await updateProfile(profileForm);
        console.log('✅ Profile updated successfully:', response);
        
        // Update fetched profile data with the new data
        setFetchedProfileData(prev => ({
          ...prev,
          ...profileForm
        }));
        
        setUpdateSuccess(true);
        
        // Auto-hide success message after 3 seconds
        setTimeout(() => setUpdateSuccess(false), 3000);
      } else {
        // For non-authenticated users, just update local state
        console.log('📝 Updating local profile data (no API call)');
        setUpdateSuccess(true);
        setTimeout(() => setUpdateSuccess(false), 3000);
      }
      
      setIsEditing(false);
    } catch (error) {
      console.error('❌ Error updating profile:', error);
      setProfileError(error.response?.data?.message || error.message || 'Failed to update profile');
    } finally {
      setUpdateLoading(false);
    }
  };

  // Use fetched profile data or fallback to user data or static data
  const displayUser = fetchedProfileData || user || {
    name: "John Doe",
    email: "john.doe@example.com", 
    phoneNumber: "9876543210",
    mobile: "9876543210"
  };

  // Logout handler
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
            <SidebarLink label="Profile" active />
            <Link to="/orderhistory"><SidebarLink label="Order History" /></Link>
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
            <img
              src="../../../public/assets/user/Nano.svg"
              alt="Profile mark"
              className="absolute right-0 top-6 w-28 h-28 object-contain"
            />

            <div className="pr-36">
              <h1 className="text-2xl font-semibold text-gray-800">Hi, {displayUser.name || "User"}</h1>
              <p className="text-sm text-gray-500 mt-1">Welcome to your profile!</p>
            </div>

            {/* Success Message */}
            {updateSuccess && (
              <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-md">
                ✅ Profile updated successfully!
              </div>
            )}

            {/* Error Message */}
            {profileError && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">
                ❌ {profileError}
              </div>
            )}

            {/* Loading Message */}
            {profileLoading && (
              <div className="mb-4 p-3 bg-blue-100 border border-blue-400 text-blue-700 rounded-md">
                📱 Loading profile data...
              </div>
            )}

            <div className="mt-16 space-y-8">
              {/* Name */}
              <div className="relative border border-gray-200 ">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">Name</span>
                <input
                  type="text"
                  name="name"
                  value={isEditing ? profileForm.name : (displayUser?.name || "")} 
                  onChange={isEditing ? handleProfileInputChange : undefined}
                  disabled={!isEditing}
                  className="w-full h-12 px-4 text-sm bg-transparent outline-none disabled:bg-transparent"
                />
              </div>

              {/* Mobile */}
              <div className="relative border border-gray-200 ">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">Mobile</span>
                <input
                  type="text"
                  value={`+91 - ${displayUser?.phoneNumber || displayUser?.mobile || ""}`}
                  disabled
                  className="w-full h-12 px-4 text-sm bg-transparent outline-none disabled:bg-transparent"
                />
              </div>

              {/* Email */}
              <div className="relative border border-gray-200 ">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">Email</span>
                <input
                  type="email"
                  name="email"
                  value={isEditing ? profileForm.email : (displayUser?.email || "")} 
                  onChange={isEditing ? handleProfileInputChange : undefined}
                  disabled={!isEditing}
                  className="w-full h-12 px-4 text-sm bg-transparent outline-none disabled:bg-transparent"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-3">
              {!isEditing ? (
                <button
                  onClick={handleEditProfile}
                  className="px-4 h-9 border border-gray-300 text-[12px] text-black font-medium"
                >
                  EDIT DETAILS
                </button>
              ) : (
                <>
              <button
                    onClick={() => {
                      setIsEditing(false);
                      setProfileError(null);
                      setUpdateSuccess(false);
                    }}
                className="px-4 h-9 border border-gray-300 text-[12px] text-black font-medium"
              >
                    CANCEL
                  </button>
                  <button
                    onClick={handleProfileSave}
                    disabled={updateLoading}
                    className="px-4 h-9 border border-gray-300 bg-black text-white text-[12px] font-medium disabled:opacity-50"
                  >
                    {updateLoading ? 'SAVING...' : 'SAVE CHANGES'}
              </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Profile;


