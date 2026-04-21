import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

import VendorOrders from './VendorOrders';

const CATEGORIES = ['Rice Meals', 'Swallow', 'Snacks', 'Drinks', 'Protein', 'Healthy', 'Fast Food', 'Other'];

const defaultForm = {
  name: '',
  price: '',
  image: '',
  category: 'Rice Meals',
  tags: '',
};

export default function VendorDashboard({ vendor, onLogout, onSwitchSide }) {
  const [activeTab, setActiveTab] = useState('menu'); // 'menu' | 'orders'
  const [meals, setMeals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(defaultForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const vendorId = vendor._id;

  // Fetch this vendor's meals
  useEffect(() => {
    async function load() {
      setIsLoading(true);
      const data = await api.getVendorDetails(vendorId);
      if (data?.meals) setMeals(data.meals);
      setIsLoading(false);
    }
    load();
  }, [vendorId]);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.image) {
      setFormError('Name, price, and image are required.');
      return;
    }
    setFormError('');
    setIsSubmitting(true);

    const mealPayload = {
      name: form.name.trim(),
      price: parseFloat(form.price),
      image: form.image.trim(),
      category: form.category,
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      vendor: vendor.name,
      vendorId,
      city: vendor.city,
      area: vendor.area,
      street: vendor.street,
      isBudget: parseFloat(form.price) < 1500,
      isTrending: false,
    };

    const created = await api.createMeal(mealPayload);
    setIsSubmitting(false);

    if (created) {
      setMeals(prev => [created, ...prev]);
      setForm(defaultForm);
      setShowForm(false);
      setFormSuccess('Meal added successfully!');
      setTimeout(() => setFormSuccess(''), 3000);
    } else {
      setFormError('Failed to create meal. Please try again.');
    }
  };

  const handleDelete = async (mealId) => {
    if (!window.confirm('Delete this meal?')) return;
    setDeletingId(mealId);
    const result = await api.deleteMeal(mealId);
    setDeletingId(null);
    if (result?.deleted) {
      setMeals(prev => prev.filter(m => (m._id || m.id) !== mealId));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans pb-24 animate-in fade-in duration-300">

      <div className="bg-slate-900 text-white pt-10 pb-0 px-0 sticky top-0 z-20 shadow-xl overflow-hidden">
        <div className="flex justify-between items-start px-6 mb-4">
          <div>
            <img
              src="/Naija.png"
              alt="Chop Naija"
              className="h-7 w-auto mb-2 brightness-0 invert"
            />
            <p className="text-[10px] font-extrabold text-orange-400 uppercase tracking-widest mb-1">Vendor Dashboard</p>
            <h1 className="text-2xl font-black tracking-tight leading-none">{vendor.name}</h1>
          </div>
          <div className="flex gap-2 mt-1">
            <button
              onClick={onSwitchSide}
              className="text-[10px] font-extrabold text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded-xl active:scale-95 transition-all border border-white/5 uppercase tracking-widest"
            >
              Buyer Mode
            </button>
            <button
              onClick={onLogout}
              className="text-[10px] font-extrabold text-slate-400 bg-slate-800 hover:bg-slate-700 px-3 py-2 rounded-xl active:scale-95 transition-all border border-slate-700 uppercase tracking-widest"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex px-2 pb-0 gap-1 border-t border-white/5 bg-white/5">
          <button 
            onClick={() => setActiveTab('menu')}
            className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all relative ${activeTab === 'menu' ? 'text-white' : 'text-slate-500'}`}
          >
            Menu Management
            {activeTab === 'menu' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500 rounded-t-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-4 text-[11px] font-black uppercase tracking-widest transition-all relative ${activeTab === 'orders' ? 'text-white' : 'text-slate-500'}`}
          >
            Live Orders
            {activeTab === 'orders' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-orange-500 rounded-t-full" />}
          </button>
        </div>
      </div>

      <div className="px-5 pt-6 flex flex-col gap-6">
        {activeTab === 'orders' ? (
          <VendorOrders vendorId={vendorId} />
        ) : (
          <>

        {/* ── Success Toast ─────────────────────────────── */}
        {formSuccess && (
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl px-4 py-3 flex items-center gap-2 animate-in fade-in">
            <svg className="w-4 h-4 text-emerald-500 flex-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-emerald-600 text-sm font-bold">{formSuccess}</p>
          </div>
        )}

        {/* ── Add Meal Button / Collapse Toggle ─────────── */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Your Menu
            <span className="ml-2 text-sm font-bold text-slate-400">({meals.length})</span>
          </h2>
          <button
            onClick={() => { setShowForm(f => !f); setFormError(''); }}
            className={`flex items-center gap-1.5 font-black text-sm px-4 py-2 rounded-xl transition-all active:scale-95 ${
              showForm ? 'bg-slate-100 text-slate-500' : 'bg-orange-500 text-white shadow-[0_6px_20px_-4px_rgba(249,115,22,0.5)]'
            }`}
          >
            {showForm ? (
              <>Cancel</>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
                </svg>
                Add Meal
              </>
            )}
          </button>
        </div>

        {/* ── Add Meal Form ─────────────────────────────── */}
        {showForm && (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 animate-in slide-in-from-top-3 duration-300">
            <h3 className="text-[17px] font-black text-slate-900 mb-5">New Meal Details</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Name */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Meal Name *</label>
                <input
                  name="name" value={form.name} onChange={handleChange}
                  placeholder="e.g. Jollof Rice with Chicken"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Price (₦) *</label>
                <input
                  name="price" value={form.price} onChange={handleChange}
                  type="number" min="0" placeholder="e.g. 2500"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Image URL *</label>
                <input
                  name="image" value={form.image} onChange={handleChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                />
                {form.image && (
                  <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-slate-200">
                    <img src={form.image} onError={e => e.target.style.display='none'} alt="preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Category */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5">Category</label>
                <select
                  name="category" value={form.category} onChange={handleChange}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                >
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Nutrition Section */}
              <div className="bg-slate-50 border border-slate-200 rounded-[24px] p-5">
                <h4 className="text-[11px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-lg bg-orange-500 text-white flex items-center justify-center text-[10px]">🔥</span>
                  Nutrition Facts (Optional)
                </h4>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1 pl-1">Calories (kcal)</label>
                    <input
                      name="calories" value={form.calories} onChange={handleChange}
                      type="number" placeholder="500"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1 pl-1">Protein (g)</label>
                    <input
                      name="protein" value={form.protein} onChange={handleChange}
                      type="number" placeholder="30"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1 pl-1">Carbs (g)</label>
                    <input
                      name="carbs" value={form.carbs} onChange={handleChange}
                      type="number" placeholder="50"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1 pl-1">Fat (g)</label>
                    <input
                      name="fat" value={form.fat} onChange={handleChange}
                      type="number" placeholder="15"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">Tags (comma separated)</label>
                <input
                  name="tags" value={form.tags} onChange={handleChange}
                  placeholder="e.g. spicy, popular, high-protein"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>

              {/* Auto-filled location read-only */}
              <div className="bg-slate-50 border border-dashed border-slate-200 rounded-2xl px-4 py-3">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Location (auto-filled)</p>
                <p className="text-sm font-bold text-slate-600">{vendor.street}, {vendor.area}, {vendor.city}</p>
              </div>

              {formError && (
                <p className="text-red-500 text-xs font-bold px-1">{formError}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-black text-sm tracking-wider uppercase rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Saving...</>
                ) : 'Save Meal'}
              </button>
            </form>
          </div>
        )}

        {/* ── Meals List ────────────────────────────────── */}
        {isLoading ? (
          <div className="flex justify-center py-10">
            <div className="w-8 h-8 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
          </div>
        ) : meals.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4 border-2 border-dashed border-slate-200">
              <svg className="w-7 h-7 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p className="font-bold text-slate-400 text-sm">No meals yet</p>
            <p className="text-xs text-slate-300 mt-1">Tap "Add Meal" to get started</p>
          </div>
        ) : (
          <div className="space-y-3">
            {meals.map(meal => {
              const mealId = meal._id || meal.id;
              return (
                <div key={mealId} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-none">
                    <img src={meal.image} alt={meal.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-black text-slate-900 text-[15px] leading-tight truncate">{meal.name}</h4>
                    <p className="text-xs font-bold text-slate-400 mt-0.5">{meal.category}</p>
                    <p className="text-[15px] font-black text-orange-500 mt-1">₦{Number(meal.price).toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(mealId)}
                    disabled={deletingId === mealId}
                    className="w-8 h-8 rounded-full bg-red-50 border border-red-100 flex items-center justify-center flex-none hover:bg-red-100 active:scale-90 transition-all disabled:opacity-40"
                  >
                    {deletingId === mealId ? (
                      <div className="w-3.5 h-3.5 border-2 border-red-300 border-t-red-500 rounded-full animate-spin"></div>
                    ) : (
                      <svg className="w-3.5 h-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
          </>
        )}
      </div>
    </div>
  );
}
