import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import VendorLogin from './VendorLogin';
import VendorDashboard from './VendorDashboard';

export default function VendorApp() {
  const { setRole } = useApp();

  // Restore vendor session from localStorage on mount
  const [vendorSession, setVendorSession] = useState(() => {
    try {
      const saved = localStorage.getItem('chop_vendor_session');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const handleLoginSuccess = (vendor) => {
    setVendorSession(vendor);
  };

  const handleLogout = () => {
    localStorage.removeItem('chop_vendor_session');
    setVendorSession(null);
  };

  const handleResetRole = () => {
    localStorage.removeItem('chop_role');
    localStorage.removeItem('chop_vendor_session');
    setRole(null);
  };

  // Show login screen if no active session
  if (!vendorSession) {
    return <VendorLogin onLoginSuccess={handleLoginSuccess} onBack={handleResetRole} />;
  }

  return (
    <VendorDashboard 
      vendor={vendorSession} 
      onLogout={handleLogout} 
      onSwitchSide={handleResetRole} 
    />
  );
}
