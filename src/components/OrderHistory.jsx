import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useApp } from '../context/AppContext';

export default function OrderHistory() {
  const { user } = useApp();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!user?.identifier) return;
      setLoading(true);
      const data = await api.getOrderHistory(user.identifier);
      // Only show completed or cancelled orders in history
      const history = data.filter(o => ['delivered', 'cancelled'].includes(o.status));
      setOrders(history);
      setLoading(false);
    }
    load();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center py-10">
        <div className="w-8 h-8 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 border-2 border-dashed border-slate-100">
          <svg className="w-7 h-7 text-slate-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="font-bold text-slate-300 text-sm">No orders yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order._id || order.id} className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
                Order #{ (order._id || order.id).slice(-6).toUpperCase() }
              </p>
              <p className="text-[11px] font-bold text-slate-500">
                { new Date(order.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) }
              </p>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
              order.status === 'delivered' ? 'bg-emerald-100 text-emerald-600' :
              order.status === 'pending' ? 'bg-orange-100 text-orange-600' :
              order.status === 'preparing' ? 'bg-blue-100 text-blue-600' :
              order.status === 'dispatched' ? 'bg-indigo-100 text-indigo-600' :
              'bg-slate-100 text-slate-500'
            }`}>
              {order.status}
            </div>
          </div>

          <div className="space-y-3 mb-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-900">{item.quantity}x</span>
                  <span className="font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="font-bold text-slate-400">₦{(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Paid</span>
            <span className="text-lg font-black text-slate-900 tracking-tight">₦{order.totalPrice.toLocaleString()}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
