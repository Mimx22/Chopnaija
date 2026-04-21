import React, { useState, useEffect } from 'react';
import FoodCard from './FoodCard';
import { api } from '../services/api';

export default function VendorDetail({ vendorId, onBack }) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchVendor() {
      setIsLoading(true);
      const details = await api.getVendorDetails(vendorId);
      setData(details);
      setIsLoading(false);
    }
    fetchVendor();
  }, [vendorId]);

  if (isLoading) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center bg-white min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Loading vendor...</p>
      </div>
    );
  }

  if (!data || !data.vendor) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center bg-white min-h-[50vh]">
        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-4">Vendor not found.</p>
        <button onClick={onBack} className="mt-4 px-6 py-2 bg-slate-100 text-slate-900 rounded-xl font-bold">Go Back</button>
      </div>
    );
  }

  const { vendor, meals } = data;

  return (
    <div className="flex flex-col bg-white min-h-screen pb-20 animate-in fade-in duration-300">
      {/* Cover Image & Back Button Header */}
      <div className="relative w-full h-[250px] bg-slate-900 overflow-hidden">
        <img 
          src={vendor.image} 
          alt={vendor.name} 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900 to-transparent"></div>
        
        {/* Navigation Bar Header inside the cover */}
        <div className="absolute top-0 left-0 right-0 p-5 flex items-center justify-between z-10">
          <button 
            onClick={onBack} 
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white active:scale-95 transition-all"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        {/* Floating Vendor Info */}
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <h1 className="text-[28px] font-black tracking-tight leading-none mb-1">{vendor.name}</h1>
          <p className="text-[12px] font-bold text-slate-300 tracking-wide uppercase">
            {vendor.street ? `${vendor.street}, ` : ''}{vendor.area}, {vendor.city}
          </p>
        </div>
      </div>

      {/* Description Body */}
      <div className="px-5 pt-6 pb-2">
        <p className="text-[14px] text-slate-500 font-medium leading-relaxed">
          {vendor.description || 'Welcome to our kitchen! We prepare the finest meals daily.'}
        </p>
      </div>

      {/* Divider */}
      <div className="mx-5 my-6 h-[1px] bg-slate-100"></div>

      {/* Menu Grid */}
      <div className="px-5 flex-1">
        <h3 className="text-[20px] font-black text-slate-900 tracking-tight mb-5">Menu</h3>
        {meals && meals.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 pb-12">
            {meals.map(meal => (
              <FoodCard key={meal._id || meal.id} meal={meal} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p className="text-[13px] font-bold text-slate-400">No meals available right now.</p>
          </div>
        )}
      </div>
    </div>
  );
}
