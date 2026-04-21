import React, { useEffect, useState } from 'react';
import FoodCard from './FoodCard';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';

const LocationIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const GlobeIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default function TrendingFeed() {
  const { location, searchQuery, setSearchQuery, selectedCategory } = useApp();
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await api.getMeals(location); // Fetch proximity-sorted meals directly from backend
      setMeals(data);
      setIsLoading(false);
    }
    load();
  }, [location]);

  const filteredMeals = meals.filter(m => {
    const s = searchQuery.toLowerCase();
    const matchesSearch = (
      (m.name?.toLowerCase() || '').includes(s) ||
      (m.vendor?.toLowerCase() || '').includes(s) ||
      (m.category?.toLowerCase() || '').includes(s) ||
      (m.tags?.some(t => t.toLowerCase().includes(s)) || false)
    );

    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const streetMeals = [];
  const areaMeals = [];
  const cityMeals = [];
  const otherMeals = [];

  // Categorize strictly by backend score metric
  filteredMeals.forEach((m) => {
    if (m.score === 3) {
      streetMeals.push(m);
    } else if (m.score === 2) {
      areaMeals.push(m);
    } else if (m.score === 1) {
      cityMeals.push(m);
    } else {
      otherMeals.push(m);
    }
  });

  const Section = ({ title, subtitle, icon, data, tinted }) => {
    if (data.length === 0) return null;
    return (
      <div className={`mt-8 ${tinted ? 'bg-orange-50/50 border-y border-orange-100 py-3' : ''}`}>
        <div className="px-5 mb-4">
          <div className="flex items-center gap-2.5">
            <span className={tinted ? 'text-orange-500' : 'text-slate-400'}>{icon}</span>
            <h2 className="text-[19px] font-black text-slate-900 tracking-tight">{title}</h2>
          </div>
          {subtitle && (
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 ml-[26px]">
              {subtitle}
            </p>
          )}
        </div>
        <div className="flex overflow-x-auto gap-4 px-5 pb-4 snap-x snap-mandatory scrollbar-hide">
          {data.map(meal => (
            <FoodCard key={meal._id || meal.id} meal={meal} />
          ))}
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Loading fresh meals...</p>
      </div>
    );
  }

  return (
    <div className="pb-6 bg-white min-h-[40vh]">
      {filteredMeals.length > 0 ? (
        <>
          <Section title="Close to you" subtitle={`On ${location?.street || 'your street'}`} icon={<LocationIcon />} data={streetMeals} tinted />
          <Section title="Nearby" subtitle={`In ${location?.area || 'your area'}`} icon={<LocationIcon />} data={areaMeals} />
          <Section title="In your city" subtitle={`${location?.city}`} icon={<LocationIcon />} data={cityMeals} />
          <Section title="More options" icon={<GlobeIcon />} data={otherMeals} />
        </>
      ) : (
        <div className="py-20 px-10 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
            <svg className="w-8 h-8 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-black text-slate-900 mb-2 tracking-tight">No meals found</h3>
          <p className="text-sm text-slate-400 font-medium leading-relaxed">
            We couldn't find anything matching "{searchQuery}". Try searching for something else!
          </p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-8 text-orange-500 font-black text-xs uppercase tracking-widest"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}
