import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function ActiveOrderCard({ order, onUpdate }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [showSmsNotif, setShowSmsNotif] = useState(false);

  // Status mapping to steps
  const steps = [
    { key: 'pending', label: 'Ordered', icon: '📝' },
    { key: 'accepted', label: 'Preparing', icon: '🍳' },
    { key: 'delivering', label: 'On Route', icon: '🚴' },
    { key: 'delivered', label: 'Arrived', icon: '✅' },
  ];

  const currentStepIndex = steps.findIndex(s => s.key === order.status);

  useEffect(() => {
    // Simulate SMS notification when code first appears
    if (order.deliveryCode && !localStorage.getItem(`sms_sent_${order._id}`)) {
      setShowSmsNotif(true);
      localStorage.setItem(`sms_sent_${order._id}`, 'true');
      setTimeout(() => setShowSmsNotif(false), 8000);
    }
  }, [order.deliveryCode, order._id]);

  const handleVerify = async (e) => {
    e.preventDefault();
    if (!code) return;
    
    setIsVerifying(true);
    setError('');
    try {
      await api.verifyDelivery(order._id, code);
      if (onUpdate) onUpdate();
    } catch (err) {
      setError(err.message || 'Invalid code. Try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="relative overflow-hidden group">
      {/* Simulated SMS Notification */}
      {showSmsNotif && (
        <div className="fixed top-20 left-5 right-5 z-[100] animate-in slide-in-from-top-10 duration-500">
          <div className="bg-[#1c1c1e] text-white p-4 rounded-2xl shadow-2xl border border-white/10 flex gap-4 backdrop-blur-xl">
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
              </svg>
            </div>
            <div>
              <div className="flex justify-between items-center mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">Messages</span>
                <span className="text-[10px] text-gray-500 font-bold">Now</span>
              </div>
              <p className="text-[13px] font-medium leading-normal">
                <span className="font-black">Chop Naija:</span> Your Delivery Code for order #{order._id.slice(-4)} is <span className="text-blue-400 font-black tracking-tight">{order.deliveryCode}</span>. Give this to the rider upon arrival.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[40px] border border-slate-100 p-6 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)]">
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Live Tracking</h4>
            <div className="flex items-center gap-2">
              <span className="font-black text-slate-900 tracking-tight">Order #{order._id.slice(-6).toUpperCase()}</span>
              {order.status === 'delivering' && (
                <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-ping"></span>
              )}
            </div>
          </div>
          <div className="bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">
              ₦{order.totalPrice.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Tracker Stepper */}
        <div className="flex justify-between relative mb-12 px-2">
          {/* Progress Bar Background */}
          <div className="absolute top-5 left-8 right-8 h-0.5 bg-slate-100 z-0"></div>
          {/* Active Progress */}
          <div 
            className="absolute top-5 left-8 h-0.5 bg-orange-500 transition-all duration-1000 ease-out z-1" 
            style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((step, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isActive = idx === currentStepIndex;

            return (
              <div key={step.key} className="relative z-10 flex flex-col items-center gap-2 w-16">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all duration-500 ${
                  isCompleted ? 'bg-orange-500 text-white scale-90' : 
                  isActive ? 'bg-white border-4 border-orange-500 text-slate-900 scale-110 shadow-xl' : 
                  'bg-white border-2 border-slate-50 text-slate-300'
                }`}>
                  {isCompleted ? '✓' : step.icon}
                </div>
                <span className={`text-[9px] font-black uppercase tracking-widest text-center ${
                  isActive ? 'text-orange-500' : 
                  isCompleted ? 'text-slate-900' : 
                  'text-slate-300'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Verification Code Badge (Always visible once generated) */}
        {(order.status === 'accepted' || order.status === 'delivering') && (
          <div className="flex justify-center mb-8">
            <div className="bg-white px-8 py-3 rounded-3xl border-2 border-orange-500 shadow-xl shadow-orange-500/10 flex flex-col items-center animate-in zoom-in duration-500">
              <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] mb-1">Verification Code</span>
              <span className="text-3xl font-black text-slate-900 tracking-[0.3em]">{order.deliveryCode}</span>
            </div>
          </div>
        )}

        {/* Action / Warning Area */}
        {order.status === 'delivering' && (
          <div className="bg-orange-50/50 rounded-[30px] p-6 border border-orange-100/50 animate-in fade-in slide-in-from-bottom-2 duration-700">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-sm">
                📦
              </div>
              <div className="flex-1">
                <h5 className="font-black text-slate-900 text-sm tracking-tight">Rider is Nearby!</h5>
                <p className="text-[11px] text-slate-500 font-bold">Provide your code below once you receive your food</p>
              </div>
            </div>
            
            <form onSubmit={handleVerify} className="flex gap-2">
              <div className="flex-1 relative">
                <input 
                  type="text" 
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="0 0 0 0" 
                  className="w-full bg-white border-2 border-orange-100 rounded-2xl px-5 py-3.5 text-center text-xl font-black tracking-[0.5em] text-slate-900 placeholder:text-slate-200 focus:outline-none focus:border-orange-500 transition-all"
                />
                {error && (
                  <p className="absolute -bottom-5 left-2 text-[9px] font-black text-red-500 uppercase tracking-widest">{error}</p>
                )}
              </div>
              <button 
                type="submit"
                disabled={code.length < 4 || isVerifying}
                className="bg-slate-900 text-white px-6 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 active:scale-95 transition-all disabled:opacity-50"
              >
                {isVerifying ? '...' : 'Verify'}
              </button>
            </form>
          </div>
        )}

        {/* Preparing Status Info */}
        {order.status === 'accepted' && (
          <div className="bg-blue-50/50 rounded-[30px] p-6 border border-blue-100/50 flex items-center gap-4">
             <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-2xl shadow-sm animate-pulse">
                🥘
              </div>
              <div className="flex-1">
                <h5 className="font-black text-slate-900 text-sm tracking-tight">Food is being prepared</h5>
                <p className="text-[11px] text-blue-500 font-bold">We will notify you via SMS once it's on the way</p>
              </div>
          </div>
        )}
      </div>
    </div>
  );
}
