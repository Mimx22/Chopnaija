import React from 'react';

export default function FitProfileSummary({ weight, height, activity, goal, targets }) {
  // Simple Metric Calculations
  const w = parseFloat(weight) || 70;
  const h = parseFloat(height) || 170;
  
  // BMI
  const bmi = (w / ((h / 100) ** 2)).toFixed(1);
  
  // Simplified TDEE Calculation if targets not provided
  const calculateFallback = () => {
    const bmr = (10 * w) + (6.25 * h) - (5 * 25);
    const multipliers = { low: 1.2, moderate: 1.55, high: 1.75 };
    const tdee = Math.round(bmr * (multipliers[activity] || 1.55));
    
    let target = tdee;
    let split = { protein: 30, carbs: 40, fats: 30 }; 
    if (goal === 'Lose weight') {
      target -= 500;
      split = { protein: 40, carbs: 30, fats: 30 };
    } else if (goal === 'Gain muscle') {
      target += 500;
      split = { protein: 35, carbs: 45, fats: 20 };
    }
    return { calories: target, split };
  };

  const { calories: targetCals, split } = targets 
    ? { calories: targets.calories, split: { protein: 30, carbs: 40, fats: 30 } } // Default splits if using target object
    : calculateFallback();
  
  // Recalculate splits based on goal if targets is present but just calories
  let finalSplit = split;
  if (goal === 'Lose weight') finalSplit = { protein: 40, carbs: 30, fats: 30 };
  if (goal === 'Gain muscle') finalSplit = { protein: 35, carbs: 45, fats: 20 };

  const grams = {
    protein: Math.round(targetCals * (finalSplit.protein / 100) / 4),
    carbs: Math.round(targetCals * (finalSplit.carbs / 100) / 4),
    fats: Math.round(targetCals * (finalSplit.fats / 100) / 9)
  };

  return (
    <div className="bg-slate-900 rounded-[32px] p-8 text-white shadow-2xl relative overflow-hidden mb-10 animate-in zoom-in-95 duration-700">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/20 rounded-full blur-3xl -ml-12 -mb-12"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-xl">
            ⚡
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight leading-none">Your Fit Profile</h3>
            <p className="text-[10px] text-white/40 font-extrabold uppercase tracking-widest mt-1">Calculated biometrics</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1">Target Daily</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black tracking-tighter">{targetCals}</span>
              <span className="text-[10px] font-bold text-white/60 uppercase">kcal</span>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest block mb-1">Current BMI</span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black tracking-tighter">{bmi}</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-orange-500 rounded text-white uppercase">
                {bmi < 18.5 ? 'Under' : bmi < 25 ? 'Healthy' : bmi < 30 ? 'Over' : 'Obese'}
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-end mb-3">
            <span className="text-[11px] font-black text-white/40 uppercase tracking-widest">Recommended Macros</span>
            <span className="text-[10px] font-bold text-orange-400">{goal}</span>
          </div>
          
          <div className="flex h-3 w-full rounded-full overflow-hidden bg-white/10 gap-0.5">
            <div className="bg-blue-400" style={{ width: `${finalSplit.protein}%` }}></div>
            <div className="bg-orange-400" style={{ width: `${finalSplit.carbs}%` }}></div>
            <div className="bg-emerald-400" style={{ width: `${finalSplit.fats}%` }}></div>
          </div>
          
          <div className="flex justify-between mt-3">
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                <span className="text-[9px] font-black text-white/60 uppercase">Protein {finalSplit.protein}%</span>
              </div>
              <span className="text-[11px] font-black pl-3">{grams.protein}g</span>
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                <span className="text-[9px] font-black text-white/60 uppercase">Carbs {finalSplit.carbs}%</span>
              </div>
              <span className="text-[11px] font-black pl-3">{grams.carbs}g</span>
            </div>
            <div className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                <span className="text-[9px] font-black text-white/60 uppercase">Fats {finalSplit.fats}%</span>
              </div>
              <span className="text-[11px] font-black pl-3">{grams.fats}g</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
