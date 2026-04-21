import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import OrderHistory from './OrderHistory';
import ActiveOrderCard from './ActiveOrderCard';

export default function UserProfile() {
  const { user, resetSession, setIsLocationGateOpen, setRole, setIsLoginModalOpen, logout } = useApp();
  const [activeOrders, setActiveOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchActiveOrders = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const orders = await api.getOrderHistory(user.identifier);
      const active = orders.filter(o => 
        ['pending', 'accepted', 'delivering'].includes(o.status)
      );
      setActiveOrders(active);
    } catch (err) {
      console.error('Error fetching active orders:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchActiveOrders();
    // Refresh every 5 seconds to simulate real-time tracking
    const interval = setInterval(fetchActiveOrders, 5000);
    return () => clearInterval(interval);
  }, [user]);

  const handleReset = () => {
    if (window.confirm("This will clear your session and return to role selection. Proceed?")) {
      resetSession();
    }
  };

  const handleSwitchMode = () => {
    if (window.confirm("Switching to role selection. Continue?")) {
      setRole(null);
      localStorage.removeItem('chop_role');
    }
  };

  const getInitials = (id) => {
    if (!id) return 'GU';
    return id.substring(0, 2).toUpperCase();
  };

  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* Premium Profile Header */}
      <div className="bg-white border-b border-slate-100 px-8 pt-8 pb-10 rounded-b-[40px] shadow-[0_10px_40px_-20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-slate-900 flex items-center justify-center text-white text-3xl font-black shadow-2xl shadow-slate-900/40 transform transition-transform hover:scale-105">
              {getInitials(user?.identifier)}
            </div>
            {user && (
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-orange-500 border-4 border-white flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
              </div>
            )}
          </div>
          <div className="flex-1">
            <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mb-1 block">
              {user ? 'Active Member' : 'Guest Mode'}
            </span>
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter leading-none mb-2">
              {user ? (user.identifier.includes('@') ? user.identifier.split('@')[0] : user.identifier) : 'Join the Fam'}
            </h2>
            
            {user ? (
              <button 
                onClick={() => { if(window.confirm('Logout?')) logout() }}
                className="text-slate-400 font-bold text-sm tracking-tight flex items-center gap-1.5 hover:text-red-500 transition-colors"
              >
                <span>{user.identifier}</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-orange-500 text-white px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest shadow-lg shadow-orange-500/30 active:scale-95 transition-all"
              >
                Sign In Now
              </button>
            )}
          </div>
        </div>

        {/* Mature Stats Dashboard */}
        <div className="grid grid-cols-3 gap-3 mt-10">
          <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100/50 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-slate-900">12</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Orders</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100/50 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-slate-900">4.8</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Rating</span>
          </div>
          <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100/50 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-orange-500">2.4k</span>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Chops</span>
          </div>
        </div>
      </div>

      <div className="px-5 py-10 space-y-10 pb-32">
        {/* Active Orders Tracker */}
        {activeOrders.length > 0 && (
          <section className="space-y-6">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 flex items-center justify-between">
              Ongoing Orders
              <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
            </h3>
            <div className="space-y-4">
              {activeOrders.map(order => (
                <ActiveOrderCard 
                  key={order._id} 
                  order={order} 
                  onUpdate={fetchActiveOrders} 
                />
              ))}
            </div>
          </section>
        )}

        {/* Account Shortcuts */}
        <section>
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 px-2">Account Management</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setIsLocationGateOpen(true)}
              className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex flex-col gap-3 active:scale-95 transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
              </div>
              <div className="text-left">
                <span className="font-black text-slate-900 text-[13px] block">Change Location</span>
                <span className="text-[10px] text-slate-400 font-bold">Update area</span>
              </div>
            </button>

            <button 
              onClick={handleSwitchMode}
              className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex flex-col gap-3 active:scale-95 transition-all"
            >
              <div className="w-10 h-10 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <div className="text-left">
                <span className="font-black text-slate-900 text-[13px] block">Switch Side</span>
                <span className="text-[10px] text-slate-400 font-bold">Seller/Buyer</span>
              </div>
            </button>
          </div>
        </section>

        {/* Order History Section */}
        <section>
          <div className="flex items-center justify-between mb-6 px-2">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Recent Activity</h3>
            <button className="text-[10px] font-black text-orange-500 uppercase tracking-widest bg-orange-50 px-3 py-1.5 rounded-full">Explore</button>
          </div>
          <div className="bg-white rounded-[40px] p-6 shadow-sm border border-slate-100">
            <OrderHistory />
          </div>
        </section>

        {/* Danger Zone / Advanced Section */}
        <section className="pt-4">
          <div className="p-2 rounded-[32px] bg-red-50/30 border border-red-100/50">
            <button 
              onClick={handleReset}
              className="w-full flex items-center justify-between p-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center group-hover:bg-red-500 group-hover:text-white transition-all">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </div>
                <div className="text-left">
                  <span className="font-black text-slate-900 text-xs block tracking-tight">Full Application Reset</span>
                  <span className="text-[10px] text-slate-400 font-bold">Wipe all data and start from fresh</span>
                </div>
              </div>
            </button>
          </div>
        </section>

        {/* Brand Footer */}
        <div className="flex flex-col items-center justify-center pt-4 opacity-20">
          <img src="/Naija.png" alt="Logo" className="h-8 grayscale mb-4" />
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900">Chop Naija v2.0</p>
        </div>
      </div>
    </div>
  );
}
