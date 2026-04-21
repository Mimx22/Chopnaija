import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

// Standard categories for the app
const CATEGORIES = ['All', 'Rice Meals', 'Swallow', 'Snacks', 'Drinks', 'Healthy', 'Seafood'];

const PROMOS = [
  {
    id: 1,
    title: "50% Off First Order",
    subtitle: "Use code: FIRSTCHOP",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    color: "from-orange-600 to-orange-400"
  },
  {
    id: 2,
    title: "Free Delivery Friday",
    subtitle: "On all orders above ₦2,000",
    image: "https://images.unsplash.com/photo-1547523190-23467664639e?w=800&q=80",
    color: "from-blue-600 to-blue-400"
  },
  {
    id: 3,
    title: "Eco-Friendly Choice",
    subtitle: "Try our new Salad Platters",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    color: "from-emerald-600 to-emerald-400"
  }
];

export default function Discovery() {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useApp();
  const [activePromo, setActivePromo] = useState(0);

  // Auto-rotate promos
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePromo((prev) => (prev + 1) % PROMOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-6 pb-2 bg-white">
      {/* SECTION 1: Hero Promo Carousel */}
      <div className="px-5 mb-8">
        <div className="relative h-44 w-full rounded-[32px] overflow-hidden shadow-2xl shadow-orange-500/10 isolate">
          {PROMOS.map((promo, idx) => (
            <div
              key={promo.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                idx === activePromo ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              {/* Background Image with Gradient Overlay */}
              <img src={promo.image} alt={promo.title} className="w-full h-full object-cover" />
              <div className={`absolute inset-0 bg-gradient-to-r ${promo.color} mix-blend-multiply opacity-60`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              
              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80 mb-1">{promo.subtitle}</p>
                <h2 className="text-2xl font-black text-white leading-none tracking-tight">{promo.title}</h2>
              </div>
            </div>
          ))}

          {/* Dots Indicator */}
          <div className="absolute bottom-4 right-6 flex gap-1.5">
            {PROMOS.map((_, idx) => (
              <div 
                key={idx}
                className={`h-1 rounded-full transition-all duration-500 ${
                  idx === activePromo ? 'w-4 bg-white' : 'w-1 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: Search Area */}
      <div className="px-5 mb-6">
        <h1 className="text-[2.2rem] font-black text-slate-900 mb-4 tracking-tighter leading-none">
          <span className="text-gray-400 font-medium text-xl tracking-normal block mb-1">Hungry?</span>
          Find your fix.
        </h1>
        
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Dishes, restaurants, or cuisines..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 text-slate-900 pl-12 pr-4 py-3.5 rounded-2xl focus:bg-white focus:border-orange-500/30 focus:ring-4 focus:ring-orange-500/5 outline-none transition-all font-bold text-sm placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* SECTION 3: Filter Pills */}
      <div className="px-5 overflow-x-auto scrollbar-hide pb-2">
        <div className="flex items-center gap-2 pb-2">
          {CATEGORIES.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`flex-none px-6 py-2.5 rounded-full font-bold text-[13px] tracking-wide transition-all active:scale-95 ${
                selectedCategory === cat 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'bg-white border-2 border-slate-100 text-slate-600 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="h-px bg-gray-100 w-full mt-2"></div>
    </div>
  );
}
