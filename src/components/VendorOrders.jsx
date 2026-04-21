import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

export default function VendorOrders({ vendorId }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  async function load() {
    const data = await api.getVendorOrders(vendorId);
    setOrders(data);
  }

  useEffect(() => {
    async function initialLoad() {
      setLoading(true);
      await load();
      setLoading(false);
    }
    initialLoad();
    const interval = setInterval(load, 30000); // Poll every 30s
    return () => clearInterval(interval);
  }, [vendorId]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    const result = await api.updateOrderStatus(orderId, newStatus);
    if (result) {
      // Optimistic update
      setOrders(prev => prev.map(o => (o._id || o.id) === orderId ? { ...o, status: newStatus } : o));
    }
    setUpdatingId(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-8 h-8 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-500">
        <div className="w-20 h-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
          <svg className="w-10 h-10 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h3 className="text-lg font-black text-slate-900 tracking-tight">No live orders</h3>
        <p className="text-slate-400 text-sm mt-1">When customers order your meals, they'll appear here!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => {
        const orderId = order._id || order.id;
        const myItems = order.items.filter(item => item.vendorId === vendorId);
        const myTotal = myItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const status = order.status || 'pending';
        
        return (
          <div key={orderId} className="bg-white rounded-[32px] border border-slate-100 p-6 shadow-sm animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-start mb-6">
              <div>
                <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-1">
                  {status === 'pending' ? 'New Order' : 'Order Status'}
                </p>
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  {order.user.includes('@') ? order.user.split('@')[0] : order.user}
                </h3>
                <p className="text-xs font-bold text-slate-400">
                  ID: #{orderId.slice(-6).toUpperCase()} • {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              
              <div className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                status === 'delivered' ? 'bg-emerald-100 text-emerald-600' :
                status === 'pending' ? 'bg-orange-100 text-orange-600' :
                status === 'accepted' ? 'bg-blue-100 text-blue-600' :
                status === 'delivering' ? 'bg-sky-100 text-sky-600' :
                'bg-slate-100 text-slate-500'
              }`}>
                {status}
              </div>
            </div>

            <div className="space-y-3 mb-6 bg-slate-50/50 rounded-2xl p-4 border border-slate-100/50">
              {myItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-white flex items-center justify-center font-black text-slate-900 shadow-sm border border-slate-100">
                      {item.quantity}x
                    </span>
                    <span className="font-bold text-slate-700">{item.name}</span>
                  </div>
                  <span className="font-black text-slate-900">₦{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center flex-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.828a2 2 0 01-2.828 0L6.711 15.343a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-0.5">Delivery Address</p>
                  <p className="text-sm font-bold text-slate-900 leading-tight">
                    {order.location.street}<br/>
                    <span className="text-slate-500 font-medium">{order.location.area}, {order.location.city}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Earnings</span>
                <span className="text-xl font-black text-slate-900 tracking-tighter">₦{myTotal.toLocaleString()}</span>
              </div>

              {/* Status Action Buttons */}
              <div className="flex gap-2">
                {status === 'pending' && (
                  <button
                    onClick={() => handleStatusUpdate(orderId, 'accepted')}
                    disabled={updatingId === orderId}
                    className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all disabled:opacity-50"
                  >
                    Accept Order
                  </button>
                )}
                {status === 'accepted' && (
                  <button
                    onClick={() => handleStatusUpdate(orderId, 'delivering')}
                    disabled={updatingId === orderId}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg active:scale-95 transition-all disabled:opacity-50"
                  >
                    Dispatch Now
                  </button>
                )}
                {status === 'delivering' && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-orange-50 rounded-2xl border border-orange-100 italic">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                    <span className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Awaiting Customer Code</span>
                  </div>
                )}
                {status === 'delivered' && (
                  <div className="flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-100">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[10px] font-black uppercase tracking-widest">Payment Cleared</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
