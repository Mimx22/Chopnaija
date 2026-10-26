import React, { useState, useEffect } from 'react';
import FitMealCard from './FitMealCard';
import FitProfileSummary from './FitProfileSummary';
import { useApp } from '../context/AppContext';
import { api } from '../services/api';
import oatmealBreakfast from '../assets/food/oatmeal_eggs_breakfast.png';
import boiledYamImage from '../assets/food/boiled_yam_egg_sauce.png'; // Using this as another high-quality breakfast fallback

const GEN_STEPS = [
  'Analyzing your biometrics...',
  'Calculating Mifflin-St Jeor targets...',
  'Balancing macronutrient ratios...',
  'Curating personalized Nigerian meals...'
];

export default function ChopFit() {
  const { location } = useApp();
  const [meals, setMeals] = useState([]);
  const [isLoadingMeals, setIsLoadingMeals] = useState(true);
  
  const [goal, setGoal] = useState('');
  const [weight, setWeight] = useState('70');
  const [height, setHeight] = useState('175');
  const [activity, setActivity] = useState('moderate');
  
  const [calculatedTargets, setCalculatedTargets] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [genStep, setGenStep] = useState(0);

  const calculateTDEE = () => {
    // Basic Mifflin-St Jeor (assuming average age 25 for simplicity)
    const w = parseFloat(weight) || 70;
    const h = parseFloat(height) || 175;
    const baseBMR = (10 * w) + (6.25 * h) - (5 * 25) + 5;
    const multipliers = { low: 1.2, moderate: 1.55, high: 1.75 };
    const tdee = baseBMR * (multipliers[activity] || 1.55);
    
    let target = tdee;
    if (goal === 'Lose weight') target -= 500;
    if (goal === 'Gain muscle') target += 500;
    
    return {
      calories: Math.round(target),
      protein: Math.round(target * 0.3 / 4), // 30% protein
      carbs: Math.round(target * 0.4 / 4),   // 40% carbs
      fat: Math.round(target * 0.3 / 9),     // 30% fat
    };
  };

  useEffect(() => {
    async function load() {
      setIsLoadingMeals(true);
      const data = await api.getMeals(location);
      setMeals(data);
      setIsLoadingMeals(false);
    }
    load();
  }, [location]);

  // Smart filtering using real nutrition data if available
  const currentMeals = meals.filter(m => {
    if (!goal) return true;
    if (goal === 'Lose weight') return (m.calories && m.calories <= 750) || m.tags?.includes('low-calorie') || m.category === 'Healthy';
    if (goal === 'Gain muscle') return (m.protein && m.protein >= 30) || m.tags?.includes('high-protein');
    return m.tags?.includes('balanced') || m.category === 'Healthy' || m.category === 'Rice Meals';
  });

  const displayMeals = currentMeals.length > 0 ? currentMeals : meals;

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!goal) return;
    
    setIsGenerating(true);
    setShowResults(false);
    setGenStep(0);
    
    const targets = calculateTDEE();
    setCalculatedTargets(targets);
    
    // Simulate multi-step processing
    const stepDuration = 500;
    GEN_STEPS.forEach((_, idx) => {
      setTimeout(() => {
        setGenStep(idx);
        if (idx === GEN_STEPS.length - 1) {
          setTimeout(() => {
            setIsGenerating(false);
            setShowResults(true);
            setTimeout(() => {
              const el = document.getElementById('results-view');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }, stepDuration);
        }
      }, idx * stepDuration);
    });
  };

  if (isLoadingMeals) {
    return (
      <div className="w-full flex-1 flex flex-col items-center justify-center bg-white min-h-screen">
        <div className="w-10 h-10 border-4 border-slate-100 border-t-orange-500 rounded-full animate-spin"></div>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-4">Syncing campus meals...</p>
      </div>
    );
  }

  return (
    <div className="w-full flex-1 flex flex-col bg-[#FAFAFA] min-h-screen pb-32 font-sans">
      
      {/* SECTION 1: Ultra Clean Header */}
      <div className="pt-8 pb-8 px-6 bg-white border-b border-gray-100/50 shadow-[0_4px_30px_rgba(0,0,0,0.02)] relative z-10 transition-all duration-500">
        <div className="flex items-center mb-1 -ml-3">
          <img src="/Naija.png" alt="Naija Logo" className="h-[6rem] w-auto object-contain" />
        </div>

        <h1 className="text-[2.75rem] font-black text-slate-900 leading-[1.05] tracking-tighter mb-3">
          Eat Smart. <br />
          <span className="text-gray-400">Stay Fit.</span>
        </h1>
        <p className="text-base text-gray-500 font-medium max-w-[280px] leading-snug">
          Select your goal. We'll curate the perfect meals for your body.
        </p>
      </div>

      {/* SECTION 2: Form */}
      <div className="px-5 mt-6 relative z-10">
        <form onSubmit={handleGenerate} className="space-y-6">
          
          {/* Big Selectable Cards instead of buttons */}
          <div className="grid grid-cols-1 gap-3">
            {[
              { 
                id: 'Lose weight', 
                icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>, 
                desc: 'Shed pounds naturally' 
              },
              { 
                id: 'Gain muscle', 
                icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>, 
                desc: 'High protein fuels' 
              },
              { 
                id: 'Stay fit', 
                icon: <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>, 
                desc: 'Balanced daily macros' 
              }
            ].map(g => (
              <div 
                key={g.id}
                onClick={() => setGoal(g.id)}
                className={`relative p-5 rounded-[24px] cursor-pointer transition-all duration-300 transform active:scale-95 ${
                  goal === g.id 
                    ? 'bg-slate-900 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.4)] ring-1 ring-slate-900' 
                    : 'bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:border-gray-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-[18px] flex items-center justify-center text-2xl transition-colors duration-300 ${
                      goal === g.id ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-800'
                    }`}>
                      {g.icon}
                    </div>
                    <div>
                      <h4 className={`text-[19px] font-black tracking-tight leading-none mb-1.5 transition-colors ${goal === g.id ? 'text-white' : 'text-slate-900'}`}>
                        {g.id}
                      </h4>
                      <p className={`text-[10px] font-extrabold uppercase tracking-widest transition-colors ${goal === g.id ? 'text-gray-400' : 'text-gray-400'}`}>
                        {g.desc}
                      </p>
                    </div>
                  </div>

                  {/* Radio tick */}
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    goal === g.id ? 'border-orange-500 bg-orange-500' : 'border-gray-200'
                  }`}>
                    {goal === g.id && (
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`transition-all duration-500 ${!goal ? 'opacity-40 grayscale pointer-events-none' : 'opacity-100 grayscale-0'}`}>
            <div className="bg-white p-5 rounded-[24px] border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4">
              <div>
                <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">Activity Level</label>
                <select 
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-[16px] py-4 px-4 text-slate-900 font-bold focus:ring-2 focus:ring-slate-900/10 appearance-none transition-all"
                >
                  <option value="low">Low (Light exercise)</option>
                  <option value="moderate">Moderate (Active 3-5 days)</option>
                  <option value="high">High (Daily intense training)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">Weight</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      placeholder="70" 
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-[16px] py-4 pl-4 pr-10 text-slate-900 font-bold focus:ring-2 focus:ring-slate-900/10 placeholder:text-gray-300 transition-all" 
                    />
                    <span className="absolute right-4 top-4 text-[11px] font-extrabold text-gray-400 pointer-events-none uppercase tracking-wider">kg</span>
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">Height</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      placeholder="175" 
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-[16px] py-4 pl-4 pr-10 text-slate-900 font-bold focus:ring-2 focus:ring-slate-900/10 placeholder:text-gray-300 transition-all" 
                    />
                    <span className="absolute right-4 top-4 text-[11px] font-extrabold text-gray-400 pointer-events-none uppercase tracking-wider">cm</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={!goal || isGenerating}
            className={`w-full rounded-[20px] font-black text-sm tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 h-14 ${
              !goal 
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                : isGenerating 
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-orange-500 text-white shadow-[0_10px_30px_-10px_rgba(249,115,22,0.6)] hover:bg-orange-600 active:scale-95'
            }`}
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin -ml-1 text-white h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {GEN_STEPS[genStep]}
              </>
            ) : goal ? 'Get My Meals' : 'Select a Goal Above'}
          </button>
        </form>
      </div>

      {/* RESULTS SECTION */}
      <div id="results-view" className={`mt-10 px-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${showResults ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 hidden'}`}>
        
        {/* Profile Summary Card */}
        <FitProfileSummary 
          weight={weight}
          height={height}
          activity={activity}
          goal={goal}
          targets={calculatedTargets}
        />

        {/* Today's Plan */}
        <div className="mb-10">
          <div className="flex items-end justify-between mb-5">
            <h3 className="text-[24px] font-black text-slate-900 tracking-tighter leading-none">Today's Plan</h3>
            <span className="text-[9px] font-extrabold text-orange-600 bg-orange-100 px-2 py-0.5 rounded uppercase tracking-widest relative top-[-2px]">Active</span>
          </div>
          
          <div className="bg-white rounded-[28px] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-gray-100/60">
            <div className="relative pl-7 space-y-7 border-l-[3px] border-slate-100 ml-2">
              {[
                { time: 'Breakfast', label: goal === 'Lose weight' ? 'Oatmeal & Boiled Egg' : goal === 'Gain muscle' ? '4 Eggs & Sweet Potato' : 'Fruit Parfait & Toast', img: goal === 'Lose weight' ? oatmealBreakfast : boiledYamImage },
                { time: 'Lunch', label: displayMeals[0]?.name || 'Recommended Meal', img: displayMeals[0]?.image || null },
                { time: 'Dinner', label: displayMeals[1]?.name || displayMeals[0]?.name || 'Recommended Meal', img: displayMeals[1]?.image || displayMeals[0]?.image || null }
              ].map((plan, idx) => (
                <div key={idx} className="relative">
                  {/* Timeline Dot */}
                  <div className={`absolute -left-[36px] top-1.5 w-[15px] h-[15px] rounded-full border-[3px] shadow-[0_0_0_4px_white] ${idx === 0 ? 'bg-orange-500 border-orange-500' : 'bg-white border-slate-900'}`}></div>
                  
                  <div className="flex gap-4 items-center group cursor-pointer active:scale-[0.98] transition-transform">
                    <div className="w-[60px] h-[60px] rounded-[20px] overflow-hidden shadow-inner bg-slate-100 flex-shrink-0">
                      {plan.img ? (
                        <img src={plan.img} alt={plan.label} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-tr from-yellow-300 to-orange-400" />
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-0.5">{plan.time}</span>
                      <h4 className="text-[16px] font-black text-slate-900 group-hover:text-orange-500 transition-colors leading-[1.1]">{plan.label}</h4>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Meal Recommendations */}
        <div className="mb-2">
          <h3 className="text-[24px] font-black text-slate-900 tracking-tighter leading-none mb-5">Recommended</h3>
          <div className="grid grid-cols-1 gap-4">
            {displayMeals.map((meal) => (
              <FitMealCard key={meal._id || meal.id} meal={meal} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
