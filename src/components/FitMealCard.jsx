import React from 'react';
import { useCart } from '../context/CartContext';

export default function FitMealCard({ meal }) {
  const { addToCart } = useCart();
  const { image, name, price, tags = [] } = meal;

  return (
    <div className="group flex bg-white rounded-[28px] p-3 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] border border-slate-100/60 transition-all duration-300 transform active:scale-[0.98] cursor-pointer">
      {/* Image Box */}
      <div className="w-[110px] h-[110px] shrink-0 rounded-[20px] relative overflow-hidden shadow-inner bg-slate-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 border border-white/30 rounded-[20px] z-10 pointer-events-none mix-blend-overlay"></div>
      </div>

      {/* Content Area */}
      <div className="flex flex-col justify-between ml-4 py-1.5 flex-1 min-w-0 pr-1">
        <div className="flex flex-col gap-1.5 min-h-[50px]">
          <div className="flex flex-wrap gap-1.5">
            {tags.slice(0, 2).map((tag, idx) => (
              <span
                key={idx}
                className="text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-slate-50 text-slate-500 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300"
              >
                {tag.replace('-', ' ')}
              </span>
            ))}
            {meal.calories && (
              <span className="text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-orange-50 text-orange-500 border border-orange-100">
                🔥 {meal.calories} kcal
              </span>
            )}
          </div>
          <h3 className="font-black text-slate-900 text-[15px] leading-[1.15] line-clamp-2">{name}</h3>
          {meal.protein && (
            <p className="text-[10px] font-bold text-slate-400">
              <span className="text-blue-500">{meal.protein}g</span> protein
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-3">
          <span className="text-[17px] font-black tracking-tighter text-slate-900">
            ₦{price.toLocaleString()}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); addToCart(meal); }}
            className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-active:scale-90 transition-all duration-300"
          >
            <svg className="w-4 h-4 text-slate-900 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
