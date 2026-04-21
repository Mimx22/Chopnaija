import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { location_data } from '../data/locations';

export default function LocationGate() {
  const { isLocationGateOpen, setIsLocationGateOpen, updateUserLocation, location } = useApp();

  const [formData, setFormData] = useState({
    city: location?.city || '',
    area: location?.area || '',
    street: location?.street || ''
  });

  if (!isLocationGateOpen) return null;

  // City → Area → Streets (flat hierarchy — no state step)
  const cityOptions = Object.keys(location_data).sort();
  const areaOptions = formData.city ? Object.keys(location_data[formData.city] || {}).sort() : [];
  const streetOptions = (formData.city && formData.area) ? (location_data[formData.city][formData.area] || []).sort() : [];

  const handleCityChange = (e) => {
    setFormData({ city: e.target.value, area: '', street: '' });
  };

  const handleAreaChange = (e) => {
    setFormData({ ...formData, area: e.target.value, street: '' });
  };

  const handleStreetChange = (e) => {
    setFormData({ ...formData, street: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.city && formData.area && formData.street) {
      updateUserLocation({
        city: formData.city,
        area: formData.area,
        street: formData.street
      });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-white flex flex-col animate-in fade-in duration-500">
      {/* Close button — only shown if location already set */}
      {location && (
        <button
          onClick={() => setIsLocationGateOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors z-10"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      <div className="flex-1 overflow-y-auto px-8 pt-14 pb-32">
        <div className="max-w-sm mx-auto w-full">

          {/* Logo + Heading */}
          <div className="mb-10">
            <img src="/Naija.png" alt="Logo" className="h-14 w-auto mb-6" />
            <h1 className="text-[30px] font-black text-slate-900 leading-tight tracking-tighter">
              Where to?
            </h1>
            <p className="text-slate-500 font-medium mt-2 text-sm">
              Select your exact location so we can find the closest meals to you.
            </p>
          </div>

          <form id="location-form" onSubmit={handleSubmit} className="space-y-6">

            {/* City Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                City (Required)
              </label>
              <div className="relative">
                <select
                  required
                  value={formData.city}
                  onChange={handleCityChange}
                  className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 appearance-none"
                >
                  <option value="" disabled>Select your city...</option>
                  {cityOptions.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Area Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Area / Neighborhood (Required)
              </label>
              <div className="relative">
                <select
                  required
                  disabled={!formData.city}
                  value={formData.area}
                  onChange={handleAreaChange}
                  className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="" disabled>Select your area...</option>
                  {areaOptions.map(area => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              {formData.city && (
                <p className="text-[11px] text-slate-400 font-medium mt-2">
                  {areaOptions.length} areas available in {formData.city}
                </p>
              )}
            </div>

            {/* Street / Precise Location Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Landmark / Street (Required)
              </label>
              <div className="relative">
                <select
                  required
                  disabled={!formData.area}
                  value={formData.street}
                  onChange={handleStreetChange}
                  className="w-full pl-4 pr-10 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl font-bold text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 appearance-none disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="" disabled>Select nearest place...</option>
                  {streetOptions.map(street => (
                    <option key={street} value={street}>{street}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 font-medium mt-2">
                {streetOptions.length > 0 
                  ? `Pick the closest place to you in ${formData.area}.`
                  : 'Select an area first to see landmarks.'}
              </p>
            </div>

          </form>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 bg-white/90 backdrop-blur-xl border-t border-slate-100 px-8 py-6">
        <div className="max-w-sm mx-auto">
          <button
            type="submit"
            form="location-form"
            disabled={!formData.city || !formData.area || !formData.street}
            className={`w-full h-14 rounded-2xl font-black text-sm tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
              (!formData.city || !formData.area || !formData.street)
                ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                : 'bg-orange-500 text-white shadow-[0_10px_30px_-10px_rgba(249,115,22,0.5)] active:scale-95'
            }`}
          >
            Find Nearby Meals
          </button>
        </div>
      </div>
    </div>
  );
}
