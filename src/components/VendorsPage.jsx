import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import VendorDetail from './VendorDetail';
import { useApp } from '../context/AppContext';

function VendorBlock({ vendor, onSelect }) {
  return (
    <div 
      onClick={() => onSelect(vendor._id)}
      className="bg-white rounded-[24px] p-4 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-pointer hover:border-orange-200 hover:shadow-[0_8px_30px_rgba(249,115,22,0.08)] transition-all active:scale-[0.98] flex gap-4 items-center group"
    >
      <div className="w-20 h-20 rounded-[18px] overflow-hidden bg-slate-100 flex-none relative">
        <img src={vendor.image} alt={vendor.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 border border-black/5 rounded-[18px]"></div>
      </div>
      
      <div className="flex flex-col flex-1 min-w-0 pr-2">
        <h3 className="font-black text-slate-900 text-[17px] leading-tight mb-1 truncate group-hover:text-orange-500 transition-colors">
          {vendor.name}
        </h3>
        <p className="text-[11px] font-bold text-slate-400 tracking-wide uppercase truncate mb-2">
          {vendor.area}, {vendor.city}
        </p>
        <div className="flex items-center gap-1 mt-auto">
          <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">Top Rated</span>
        </div>
      </div>

      <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center flex-none group-hover:bg-orange-50 transition-colors">
        <svg className="w-4 h-4 text-slate-400 group-hover:text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
}

function Section({ title, subtitle, data, tinted, onSelect }) {
  if (!data || data.length === 0) return null;
  return (
    <div className={`mt-2 ${tinted ? 'bg-orange-50/50 -mx-5 px-5 py-4 border-y border-orange-100 mb-4' : 'mb-6'}`}>
      <div className="mb-4">
        <h2 className="text-[19px] font-black text-slate-900 tracking-tight">{title}</h2>
        {subtitle && (
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
            {subtitle}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-4">
        {data.map(v => <VendorBlock key={v._id} vendor={v} onSelect={onSelect} />)}
      </div>
    </div>
  );
}

export default function VendorsPage() {
  const { location } = useApp();
  const [vendors, setVendors] = useState([]);
  const [selectedVendorId, setSelectedVendorId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchVendors() {
      setIsLoading(true);
      const data = await api.getVendors(location);
      setVendors(data);
      setIsLoading(false);
    }
    fetchVendors();
  }, [location]);

  if (selectedVendorId) {
    return <VendorDetail vendorId={selectedVendorId} onBack={() => setSelectedVendorId(null)} />;
  }

  const streetVendors = vendors.filter(v => v.score === 3);
  const areaVendors = vendors.filter(v => v.score === 2);
  const cityVendors = vendors.filter(v => v.score === 1);
  const otherVendors = vendors.filter(v => !v.score || v.score === 0);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA] pb-32 animate-in fade-in duration-300">
      {/* Premium Header */}
      <div className="pt-8 pb-6 px-6 bg-white border-b border-gray-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.02)] sticky top-0 z-10">
        <h1 className="text-[2.5rem] font-black text-slate-900 leading-[1.05] tracking-tighter mb-2">
          Explore <br />
          <span className="text-orange-500">Kitchens.</span>
        </h1>
        <p className="text-sm text-gray-500 font-medium max-w-[260px] leading-snug">
          Discover highly-rated restaurants and fast food vendors near your campus.
        </p>
      </div>

      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <div className="w-10 h-10 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Discovering...</p>
        </div>
      ) : (
        <div className="px-5 pt-4">
          {vendors.length > 0 ? (
            <>
              {streetVendors.length > 0 && (
                <Section title="Closest to you" subtitle={`On ${location?.street || 'your street'}`} data={streetVendors} tinted onSelect={setSelectedVendorId} />
              )}
              {areaVendors.length > 0 && (
                <Section title="Nearby" subtitle={`In ${location?.area || 'your area'}`} data={areaVendors} onSelect={setSelectedVendorId} />
              )}
              {cityVendors.length > 0 && (
                <Section title="Around your city" subtitle={`${location?.city || 'Your city'}`} data={cityVendors} onSelect={setSelectedVendorId} />
              )}
              {otherVendors.length > 0 && (
                <Section 
                  title={streetVendors.length || areaVendors.length || cityVendors.length ? "Other Kitchens" : "All Kitchens"} 
                  subtitle={streetVendors.length || areaVendors.length || cityVendors.length ? "More verified vendors" : "Verified restaurants and kitchens on Chop Naija"} 
                  data={otherVendors} 
                  onSelect={setSelectedVendorId}
                />
              )}
            </>
          ) : (
            <div className="py-20 text-center text-slate-400 font-medium">No vendors available yet.</div>
          )}
        </div>
      )}
    </div>
  );
}
