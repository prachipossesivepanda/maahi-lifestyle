import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Upload } from 'lucide-react';
import Layout from '../../commonComponents/Layout';
import { useAuth } from '../../context/AuthContext';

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

const BecomePartner = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [partnerForm, setPartnerForm] = useState(() => {
    try {
      const raw = localStorage.getItem('maahi_partner_form_v1');
      return raw ? JSON.parse(raw) : {};
    } catch { return {}; }
  });
  const [partnerStep, setPartnerStep] = useState(() => {
    try { return localStorage.getItem('maahi_partner_step_v1') || 'form'; } catch { return 'form'; }
  });
  const [partnerOtp, setPartnerOtp] = useState(['','','','','','']);

  const handleBackToProfile = () => navigate('/profile');

  const updatePartnerField = (key, value) => {
    setPartnerForm((prev) => {
      const next = { ...prev, [key]: value };
      try { localStorage.setItem('maahi_partner_form_v1', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const goToPartnerVerify = () => {
    setPartnerStep('verify');
    try { localStorage.setItem('maahi_partner_step_v1', 'verify'); } catch {}
  };

  const handlePartnerOtpChange = (idx, val, event) => {
    const digit = val.replace(/[^0-9]/g, '').slice(0,1);
    const next = [...partnerOtp];
    next[idx] = digit;
    setPartnerOtp(next);

    if (digit && event?.target) {
      const scope = event.target.closest('[data-otp-scope="partner-otp"]');
      const nextInput = scope?.querySelector(`input[data-otp-index="${idx + 1}"]`);
      if (nextInput instanceof HTMLInputElement) {
        nextInput.focus();
      }
    }
  };

  const handleSubmitPartnerOtp = (e) => {
    e.preventDefault();
    const code = partnerOtp.join('');
    if (code.length === 6) {
      try { localStorage.setItem('maahi_partner_verified_v1', JSON.stringify({ verified: true, code, at: Date.now() })); } catch {}
      // keep on verify screen; could show message or move back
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

  // Always start Become Partner on the form step when user opens that tab
  useEffect(() => {
    setPartnerStep('form');
    try { localStorage.setItem('maahi_partner_step_v1', 'form'); } catch {}
  }, []);

  return (
    <Layout>
      <section className="px-0 pt-24 bg-white">
        {/* Mobile Layout */}
        <div className="block lg:hidden">
          <div className="min-h-screen bg-white pb-20">
            <div className="px-5 pb-5 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleBackToProfile}
                  aria-label="Back to Profile"
                  className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <svg
                    className="h-5 w-5 text-gray-700"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div>
                  <p className="text-sm text-gray-500">Become Partner</p>
                  <h1 className="text-2xl font-semibold text-gray-900 mt-1">
                    Join Maahi Lifestyle
                  </h1>
                </div>
              </div>
              <p className="text-xs text-orange-500 mt-2">* All marked fields are required</p>
            </div>

            <div className="px-5 pt-6 space-y-8">
              {partnerStep === 'form' && (
                <>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left Column */}
                      <div className="space-y-6">
                        {/* Name */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            NAME <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="text"
                            name="name"
                            value={partnerForm.name ?? (user?.name || '')}
                            onChange={(e) => updatePartnerField('name', e.target.value)}
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* Email */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            EMAIL <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="email"
                            name="email"
                            value={partnerForm.email ?? (user?.email || '')}
                            onChange={(e) => updatePartnerField('email', e.target.value)}
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* GST No */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            GST NO
                          </span>
                          <input
                            type="text"
                            name="gst"
                            value={partnerForm.gst ?? ''}
                            onChange={(e) => updatePartnerField('gst', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                          />
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-6">
                        {/* Mobile No */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            MOBILE NO <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="tel"
                            name="mobile"
                            value={partnerForm.mobile ?? (user?.mobile ? `+91 - ${user.mobile}` : '')}
                            onChange={(e) => updatePartnerField('mobile', e.target.value)}
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* Shop Name */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            SHOP NAME <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="text"
                            name="shopName"
                            value={partnerForm.shopName ?? ''}
                            onChange={(e) => updatePartnerField('shopName', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* PAN No */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            PAN NO
                          </span>
                          <input
                            type="text"
                            name="pan"
                            value={partnerForm.pan ?? ''}
                            onChange={(e) => updatePartnerField('pan', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Shop Address - Full Width */}
                    <div className="relative border border-gray-200 ">
                      <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                        SHOP ADDRESS <span className="text-orange-500">*</span>
                      </span>
                      <input
                        type="text"
                        name="shopAddress"
                        value={partnerForm.shopAddress ?? ''}
                        onChange={(e) => updatePartnerField('shopAddress', e.target.value)}
                        placeholder="Enter here"
                        className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                        required
                      />
                    </div>

                    {/* Two Column Layout for remaining fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Left Column */}
                      <div className="space-y-6">
                        {/* Pincode */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            PINCODE <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="text"
                            name="pincode"
                            value={partnerForm.pincode ?? ''}
                            onChange={(e) => updatePartnerField('pincode', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* State */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            STATE <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="text"
                            name="state"
                            value={partnerForm.state ?? ''}
                            onChange={(e) => updatePartnerField('state', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>
                      </div>

                      {/* Right Column */}
                      <div className="space-y-6">
                        {/* City/Town */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            CITY / TOWN <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="text"
                            name="city"
                            value={partnerForm.city ?? ''}
                            onChange={(e) => updatePartnerField('city', e.target.value)}
                            placeholder="Enter here"
                            className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                            required
                          />
                        </div>

                        {/* Shop Image Upload */}
                        <div className="relative border border-gray-200 ">
                          <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                            SHOP IMAGE <span className="text-orange-500">*</span>
                          </span>
                          <input
                            type="file"
                            name="shopImage"
                            onChange={(e) => updatePartnerField('shopImage', e.target.files?.[0]?.name || '')}
                            accept="image/*"
                            className="hidden"
                            id="shopImageMobile"
                          />
                          <input
                            type="text"
                            readOnly
                            value={partnerForm.shopImage || 'Tap to upload your shop image'}
                            onClick={() => document.getElementById('shopImageMobile')?.click()}
                            className="w-full h-12 px-4 pr-28 text-sm bg-transparent outline-none cursor-pointer text-gray-700"
                          />
                          <button
                            type="button"
                            onClick={() => document.getElementById('shopImageMobile')?.click()}
                            className="absolute top-1/2 right-3 -translate-y-1/2 bg-[#D2691E] text-white px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.16em] hover:bg-orange-600"
                          >
                            Upload
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Shop Location Link - Full Width */}
                    <div className="relative border border-gray-200 ">
                      <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase tracking-[0.24em] text-gray-400">
                        SHOP LOCATION LINK
                      </span>
                      <input
                        type="url"
                        name="mapUrl"
                        value={partnerForm.mapUrl ?? ''}
                        onChange={(e) => updatePartnerField('mapUrl', e.target.value)}
                        placeholder="Enter here"
                        className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      />
                    </div>

                    {/* Help Link */}
                    <div className="text-sm text-gray-600">
                      <p>
                        Need help?{' '}
                        <a
                          href="https://wa.me/919876543210"
                          className="text-orange-500 hover:text-orange-600 underline"
                        >
                          Whatsapp Us
                        </a>
                      </p>
                    </div>

                    {/* Continue Button */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={goToPartnerVerify}
                        className="w-full sm:w-auto bg-gray-900 text-white px-6 py-3 text-sm font-medium tracking-[0.2em] uppercase hover:bg-black transition-colors"
                      >
                        Continue
                      </button>
                    </div>
                  </form>
                </>
              )}

              {partnerStep === 'verify' && (
                <div className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-semibold text-gray-900">Verify Your Details</h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Enter the partner verification code sent to your phone.
                    </p>
                  </div>

                  <div className="rounded border bg-orange-50/50 p-4 text-xs text-gray-700">
                    Partner Registration is incomplete without the code. If you're unable to reach us, don't worry! Our team will contact you shortly.
                  </div>

                  <form onSubmit={handleSubmitPartnerOtp} className="space-y-5">
                    <div className="flex items-center justify-between gap-2" data-otp-scope="partner-otp">
                      {partnerOtp.map((v, i) => (
                        <input
                          key={i}
                          inputMode="numeric"
                          className="w-12 h-12 sm:w-14 sm:h-14 border rounded-lg text-center text-lg font-medium"
                          data-otp-index={i}
                          value={v}
                          onChange={(e) => handlePartnerOtpChange(i, e.target.value, e)}
                        />
                      ))}
                    </div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-gray-700">
                      <span>
                        Having trouble logging in?{' '}
                        <a className="text-orange-600 underline" href="https://wa.me/919876543210">
                          Whatsapp now
                        </a>
                      </span>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-6 py-3 rounded-md bg-black text-white text-sm font-semibold uppercase tracking-[0.2em]"
                      >
                        Submit
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex w-full">
          {/* Left Sidebar */}
          <aside className="bg-gray-50 border border-gray-200 flex flex-col h-[780px] w-[256px] flex-shrink-0 overflow-auto hide-scrollbar mr-0 pt-4">
            <SidebarLink label="Profile" />
            <Link to="/orderhistory"><SidebarLink label="Order History" /></Link>
            <Link to="/savedaddress"><SidebarLink label="Saved Address" /></Link>
            <Link to="/tbyb"><SidebarLink label="TBYB Gallery" /></Link>
            <SidebarLink label="Become Partner" active />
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
            {partnerStep === 'form' && (
              <>
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleBackToProfile}
                        aria-label="Back to Profile"
                        className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
                      >
                        <svg
                          className="h-5 w-5 text-gray-700"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <h1 className="text-3xl font-semibold text-gray-800 mb-2">Become Partner</h1>
                    </div>
                    <p className="text-gray-600">Enter required details to become our partner.</p>
                  </div>
                  <span className="text-orange-500 text-sm mt-2">* Required</span>
                </div>

                {/* Form */}
                <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                   {/* Name */}
                   <div className="relative border border-gray-200">
                     <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">NAME <span className="text-orange-500">*</span></span>
                     <input
                       type="text"
                       name="name"
                       value={partnerForm.name ?? (user?.name || '')}
                       onChange={(e) => updatePartnerField('name', e.target.value)}
                       className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                       required
                     />
                   </div>

                  {/* Email */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">EMAIL <span className="text-orange-500">*</span></span>
                    <input
                      type="email"
                      name="email"
                      value={partnerForm.email ?? (user?.email || '')}
                      onChange={(e) => updatePartnerField('email', e.target.value)}
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                  {/* GST No */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">GST NO</span>
                    <input
                      type="text"
                      name="gst"
                      value={partnerForm.gst ?? ''}
                      onChange={(e) => updatePartnerField('gst', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    />
                  </div>

                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Mobile No */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">MOBILE NO <span className="text-orange-500">*</span></span>
                    <input
                      type="tel"
                      name="mobile"
                      value={partnerForm.mobile ?? (user?.mobile ? `+91 - ${user.mobile}` : '')}
                      onChange={(e) => updatePartnerField('mobile', e.target.value)}
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                  {/* Shop Name */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">SHOP NAME <span className="text-orange-500">*</span></span>
                    <input
                      type="text"
                      name="shopName"
                      value={partnerForm.shopName ?? ''}
                      onChange={(e) => updatePartnerField('shopName', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                  {/* PAN No */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">PAN NO</span>
                    <input
                      type="text"
                      name="pan"
                      value={partnerForm.pan ?? ''}
                      onChange={(e) => updatePartnerField('pan', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                    />
                  </div>

                </div>
              </div>

              {/* Shop Address - Full Width */}
              <div className="relative border border-gray-200">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">SHOP ADDRESS <span className="text-orange-500">*</span></span>
                <input
                  type="text"
                  name="shopAddress"
                  value={partnerForm.shopAddress ?? ''}
                  onChange={(e) => updatePartnerField('shopAddress', e.target.value)}
                  placeholder="Enter here"
                  className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                  required
                />
              </div>

              {/* Two Column Layout for remaining fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Pincode */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">PINCODE <span className="text-orange-500">*</span></span>
                    <input
                      type="text"
                      name="pincode"
                      value={partnerForm.pincode ?? ''}
                      onChange={(e) => updatePartnerField('pincode', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                  {/* State */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">STATE <span className="text-orange-500">*</span></span>
                    <input
                      type="text"
                      name="state"
                      value={partnerForm.state ?? ''}
                      onChange={(e) => updatePartnerField('state', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* City/Town */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">CITY / TOWN <span className="text-orange-500">*</span></span>
                    <input
                      type="text"
                      name="city"
                      value={partnerForm.city ?? ''}
                      onChange={(e) => updatePartnerField('city', e.target.value)}
                      placeholder="Enter here"
                      className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                      required
                    />
                  </div>

                  {/* Shop Image Upload */}
                  <div className="relative border border-gray-200">
                    <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">SHOP IMAGE <span className="text-orange-500">*</span></span>
                    <input
                      type="file"
                      name="shopImage"
                      onChange={(e) => updatePartnerField('shopImage', e.target.files?.[0]?.name || '')}
                      accept="image/*"
                      className="hidden"
                      id="shopImageDesktop"
                    />
                    <input
                      type="text"
                      readOnly
                      value={partnerForm.shopImage || 'Click to upload your shop image'}
                      onClick={() => document.getElementById('shopImageDesktop')?.click()}
                      className="w-full h-12 px-4 pr-32 text-sm bg-transparent outline-none cursor-pointer text-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => document.getElementById('shopImageDesktop')?.click()}
                      className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-2 bg-[#D2691E] text-white px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.16em] hover:bg-orange-600"
                    >
                      <Upload size={14} />
                      <span>Upload</span>
                    </button>
                  </div>

                </div>
              </div>

              {/* Shop Location Link - Full Width */}
              <div className="relative border border-gray-200">
                <span className="absolute -top-2 left-3 bg-white px-1 text-[11px] uppercase text-gray-400">SHOP LOCATION LINK</span>
                <input
                  type="url"
                  name="mapUrl"
                  value={partnerForm.mapUrl ?? ''}
                  onChange={(e) => updatePartnerField('mapUrl', e.target.value)}
                  placeholder="Enter here"
                  className="w-full h-12 px-4 text-sm bg-transparent outline-none"
                />
              </div>

              {/* Help Link */}
              <div className="text-sm text-gray-600">
                <p>
                  Need help?{' '}
                  <a href="https://wa.me/919876543210" className="text-orange-500 hover:text-orange-600 underline">
                    Whatsapp Us
                  </a>
                </p>
              </div>

              {/* Continue Button */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={goToPartnerVerify}
                  className="bg-gray-700 text-white px-8 py-3  hover:bg-gray-800 transition-colors duration-300 font-medium"
                >
                  CONTINUE
                </button>
              </div>
            </form>
              </>
            )}

            {partnerStep === 'verify' && (
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <button
                    type="button"
                    onClick={handleBackToProfile}
                    aria-label="Back to Profile"
                    className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <svg
                      className="h-5 w-5 text-gray-700"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <h2 className="text-2xl font-semibold mb-0">Become Partner</h2>
                </div>
                <p className="text-sm text-gray-600 mb-4">Enter the partner verification code.</p>

                <div className="rounded border bg-orange-50/50 p-3 text-xs text-gray-700 w-full">Partner Registration is incomplete without the code. If you're unable to reach us, don't worry! Our team will contact you shortly.</div>

                <form onSubmit={handleSubmitPartnerOtp} className="mt-4 space-y-4 w-full">
                  <div className="flex items-center justify-center gap-4" data-otp-scope="partner-otp">
                    {partnerOtp.map((v, i) => (
                      <input
                        key={i}
                        inputMode="numeric"
                        className="w-16 h-16 border rounded text-center text-xl"
                        data-otp-index={i}
                        value={v}
                        onChange={(e) => handlePartnerOtpChange(i, e.target.value, e)}
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-700">Having trouble logging in? <a className="text-orange-600 underline" href="#">WHATSAPP NOW</a></span>
                    <button type="submit" className="px-5 h-10 rounded bg-black text-white text-sm">SUBMIT</button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BecomePartner;
