import React from 'react';
import { useCart } from '../context/CartContext';

export default function FoodCard({ meal }) {
  const { addToCart } = useCart();
  const { image, name, price, rating, vendor, time, deliveryFee } = meal;
  const ratingValue = rating || 4.5;
  const timeValue = time || '25-35 min';

  const handleOrder = (e) => {
    e.stopPropagation();
    addToCart(meal);
  };

  return (
    <div className="flex flex-col group cursor-pointer transition-transform active:scale-95 w-[160px] flex-none snap-start">
      {/* Image Box */}
      <div className="w-full aspect-square rounded-2xl relative overflow-hidden mb-3 shadow-[0_4px_20px_rgba(0,0,0,0.06)] group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-shadow bg-slate-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Rating pip */}
        <div className="absolute top-2 right-2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-xl flex items-center gap-1 shadow-sm">
          <svg className="w-3 h-3 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-[11px] font-black text-slate-800 pt-[1px]">{ratingValue}</span>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 px-1">
        <h3 className="font-bold text-slate-800 text-[14px] leading-snug line-clamp-2 mb-0.5">{name}</h3>
        <span className="text-[11px] text-slate-400 font-medium mb-1.5 truncate">
          {vendor} {timeValue && `· ${timeValue}`}
        </span>

        <div className="flex justify-between items-center mt-3">
          <span className="text-[17px] font-black tracking-tighter text-slate-900 leading-none">
            ₦{price.toLocaleString()}
          </span>
          {meal.calories && (
            <span className="text-[10px] font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100/50 flex items-center gap-1">
              <span>🔥</span> {meal.calories}
            </span>
          )}
        </div>

        <div className="flex items-center justify-end mt-2">
          <button
            onClick={handleOrder}
            className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center hover:bg-orange-500 transition-colors active:scale-90 shadow-sm"
          >
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>

        {deliveryFee === 0 && (
          <span className="text-[9px] font-bold text-emerald-600 uppercase tracking-wider mt-1">Free Delivery</span>
        )}
      </div>
    </div>
  );
}
