import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Layout from "../commonComponents/Layout";
import ProfileComponent from "./Profile/Profile";
import OrderHistory from "./Profile/OrderHistory";
import SavedAddress from "./Profile/SavedAddress";
import BecomePartner from "./Profile/BecomePartner";

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const tabs = [
    "Profile",
    "Order History",
    "Saved Address",
    "Saved Bank Details",
    "Try Before You Buy (TBYB)",
    "Become Partner",
    "Settings",
    "Help Center",
  ];
  const [activeTab, setActiveTab] = useState(tabs[0]);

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

  // Render the appropriate component based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case "Profile":
        return <ProfileComponent />;
      case "Order History":
        return <OrderHistory />;
      case "Saved Address":
        return <SavedAddress />;
      case "Become Partner":
        return <BecomePartner />;
      case "Try Before You Buy (TBYB)":
      return (
          <div className="mt-2">
            <h2 className="text-xl font-semibold mb-3">Try Before You Buy (TBYB)</h2>
            <div className="text-sm text-gray-600">
              TBYB feature coming soon...
        </div>
        </div>
      );
      case "Settings":
      return (
          <div className="mt-2">
            <h2 className="text-xl font-semibold mb-3">Settings</h2>
        <div className="text-sm text-gray-600">
              Settings feature coming soon...
              </div>
        </div>
      );
      case "Help Center":
    return (
          <div className="mt-2">
            <h2 className="text-xl font-semibold mb-3">Help Center</h2>
            <div className="text-sm text-gray-600">
              Help Center feature coming soon...
            </div>
          </div>
        );
      case "Saved Bank Details":
        return (
          <div className="mt-2">
            <h2 className="text-xl font-semibold mb-3">Saved Bank Details</h2>
            <div className="text-sm text-gray-600">
              Bank details feature coming soon...
        </div>
      </div>
    );
      default:
        return <ProfileComponent />;
    }
  };

  return (
    <Layout>
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6 flex">
          {/* Sidebar */}
          <aside className="w-56 border-r border-gray-200 pr-4">
            <nav className="space-y-1">
              {tabs.map((item, idx) => (
                <button
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={`block w-full text-left px-4 py-3 text-sm rounded ${activeTab === item ? 'text-white' : 'text-gray-700 hover:bg-gray-50'}`}
                  style={{
                    backgroundColor: activeTab === item ? '#D2691E' : 'transparent'
                  }}
                >
                  {item}
                </button>
              ))}
            </nav>
            <button
              className="mt-12 px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
              onClick={handleLogout}
            >
              Logout
            </button>
        </aside>

        {/* Main content */}
          <main className="flex-1 pl-8">
            {renderTabContent()}
        </main>
      </div>
      </div>
    </Layout>
  );
};

export default Profile;