import React from 'react';
import { useApp } from '../context/AppContext';

export default function RoleSelector() {
  const { setRole } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 px-5 pt-12 pb-10 justify-center animate-in fade-in zoom-in-95 duration-500">
      
      <div className="flex justify-center mb-10">
        <img src="/Naija.png" alt="Chop Naija" className="h-16 object-contain invert" />
      </div>

      <div className="text-center mb-12">
        <h1 className="text-3xl font-black text-white tracking-tighter mb-3">
          Welcome to <span className="text-orange-500">Chop Naija</span>.
        </h1>
        <p className="text-sm font-medium text-slate-400 max-w-xs mx-auto">
          Are you here to order delicious meals, or do you want to manage your restaurant?
        </p>
      </div>

      <div className="space-y-4">
        {/* User Option */}
        <button 
          onClick={() => setRole('user')}
          className="w-full relative overflow-hidden group bg-white rounded-3xl p-6 text-left active:scale-[0.98] transition-all shadow-xl"
        >
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight mb-1 group-hover:text-orange-500 transition-colors">I want to order food</h2>
              <p className="text-xs font-bold text-slate-500">Discover fast food & local meals.</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
              <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
        </button>

        {/* Vendor Option */}
        <button 
          onClick={() => setRole('vendor')}
          className="w-full relative overflow-hidden group bg-slate-800 border border-slate-700 rounded-3xl p-6 text-left hover:border-slate-600 active:scale-[0.98] transition-all"
        >
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-black text-white tracking-tight mb-1 group-hover:text-emerald-400 transition-colors">I want to sell food</h2>
              <p className="text-xs font-bold text-slate-400">Manage orders & menus.</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-slate-700/50 flex items-center justify-center">
              <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </button>
      </div>

    </div>
  );
}
