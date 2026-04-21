import React from 'react';
import { useCart } from '../context/CartContext';
import { useApp } from '../context/AppContext';

export default function GlobalHeader({ title }) {
  const { totalItems, setCartOpen } = useCart();
  const { location } = useApp();

  return (
    <div className="sticky top-0 z-[40] bg-white/80 backdrop-blur-3xl border-b border-slate-100 px-5 pt-3 pb-3">
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        {/* Brand / Context */}
        <div className="flex flex-col">
          <img src="/Naija.png" alt="Logo" className="h-8 w-auto object-contain -ml-1" />
          {title && (
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1 ml-0.5">
              {title}
            </span>
          )}
        </div>

        {/* Unified Location Chip - Centre */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-slate-50 border border-slate-100 rounded-2xl shadow-sm">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
          <span className="text-[12px] font-black text-slate-800 max-w-[140px] truncate tracking-tight">
            {location?.area || 'Lagos'}
          </span>
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {/* Compact Global Cart */}
        <button 
          onClick={() => setCartOpen(true)}
          className="relative w-12 h-12 flex items-center justify-center bg-white rounded-2xl border border-slate-100 shadow-sm active:scale-90 transition-all group"
        >
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white border-2 border-white group-hover:bg-orange-500 transition-colors">
              {totalItems}
            </span>
          )}
          <svg className="w-5 h-5 text-slate-900 group-hover:text-orange-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
