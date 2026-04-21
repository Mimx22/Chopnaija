import React, { useState } from 'react';
import { api } from '../services/api';

export default function VendorLogin({ onLoginSuccess, onBack }) {
  const [identifier, setIdentifier] = useState('');
  const [accessCode, setAccessCode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier || !accessCode) {
      setError('Please fill in both fields.');
      return;
    }
    setIsLoading(true);
    setError('');

    const result = await api.vendorLogin(identifier.trim(), accessCode.trim());

    setIsLoading(false);

    if (result.success) {
      // Save vendor session to localStorage
      localStorage.setItem('chop_vendor_session', JSON.stringify(result.vendor));
      onLoginSuccess(result.vendor);
    } else {
      setError(result.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col justify-center px-6 pb-10 pt-16 animate-in fade-in zoom-in-95 duration-500">
      
      <div className="mb-10 text-center">
        <img
          src="/Naija.png"
          alt="Chop Naija"
          className="h-14 w-auto mx-auto mb-5 brightness-0 invert"
        />
        <h1 className="text-[2rem] font-black text-white tracking-tight leading-none">
          Vendor Portal
        </h1>
        <p className="text-slate-400 font-medium text-sm mt-2">
          Sign in to manage your kitchen.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">
            Email or Phone Number
          </label>
          <input
            type="text"
            value={identifier}
            onChange={e => setIdentifier(e.target.value)}
            placeholder="e.g. iya.moria@chopnaija.com"
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-5 py-4 font-bold text-[15px] placeholder:text-slate-600 focus:outline-none focus:border-orange-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-2">
            Access Code
          </label>
          <input
            type="text"
            value={accessCode}
            onChange={e => setAccessCode(e.target.value)}
            placeholder="e.g. 439011"
            maxLength={8}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-2xl px-5 py-4 font-bold text-[15px] placeholder:text-slate-600 focus:outline-none focus:border-orange-500 transition-colors tracking-[0.3em]"
          />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl px-4 py-3">
            <p className="text-red-400 text-sm font-bold">{error}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-14 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-black text-sm tracking-widest uppercase rounded-2xl shadow-[0_10px_30px_-5px_rgba(249,115,22,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Signing in...
            </>
          ) : (
            'Sign In to Dashboard'
          )}
        </button>
      </form>

      {/* Hint */}
      <div className="mt-8 bg-slate-800/60 rounded-2xl px-5 py-4 border border-slate-700/50">
        <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-widest mb-2">Demo Credentials</p>
        <p className="text-slate-400 text-xs font-medium leading-relaxed">
          Email: <span className="text-orange-400 font-bold">iya.moria@chopnaija.com</span><br/>
          Code: <span className="text-orange-400 font-bold tracking-widest">439011</span>
        </p>
      </div>

      <button
        onClick={onBack}
        className="mt-6 w-full py-4 text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] hover:text-white transition-colors"
      >
        ← Return to Buyer Mode
      </button>
    </div>
  );
}
