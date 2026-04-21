import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Discovery from './components/Discovery'
import TrendingFeed from './components/TrendingFeed'
import ChopFit from './components/ChopFit'
import VendorsPage from './components/VendorsPage'
import LocationGate from './components/LocationGate'
import SplashScreen from './components/SplashScreen'
import GlobalHeader from './components/GlobalHeader'
import RoleSelector from './components/RoleSelector'
import VendorApp from './components/VendorApp'
import UserProfile from './components/UserProfile'
import { api } from './services/api'
import { CartProvider, useCart } from './context/CartContext'
import { AppProvider, useApp } from './context/AppContext'

// ─── Login Modal ─────────────────────────────────────────────────────────────
// ... (rest of the file)
function LoginModal() {
  const { isLoginModalOpen, setIsLoginModalOpen, login } = useApp();
  const [identifier, setIdentifier] = useState("");

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (identifier) {
      login({ identifier });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="w-full max-w-sm bg-white rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
        <h2 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">Final Step.</h2>
        <p className="text-slate-500 text-sm font-medium mb-8">Enter your phone or email to complete your order.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Phone number or Email"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 font-bold text-slate-900 focus:ring-2 focus:ring-orange-500/20 outline-none"
          />
          <button
            type="submit"
            className="w-full h-14 bg-slate-900 text-white font-black text-sm tracking-widest uppercase rounded-2xl shadow-lg active:scale-95 transition-all"
          >
            Sign In & Order
          </button>
        </form>

        <button
          onClick={() => setIsLoginModalOpen(false)}
          className="w-full text-center mt-6 text-xs font-bold text-slate-400 uppercase tracking-widest"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

// ─── Cart Sidebar ─────────────────────────────────────────────────────────────
function CartSidebar() {
  const { cartOpen, setCartOpen, cartItems, increaseQuantity, decreaseQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const { user, setIsLoginModalOpen, location } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      setCartOpen(false);
      setIsLoginModalOpen(true);
      return;
    }

    if (!location) {
      alert("Please select a delivery location first.");
      setCartOpen(false);
      return;
    }

    try {
      setIsSubmitting(true);
      
      const orderData = {
        user: user.identifier,
        items: cartItems.map(item => ({
          mealId: item._id || item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          vendorId: item.vendorId
        })),
        totalPrice: totalPrice,
        location: {
          city: location.city,
          area: location.area,
          street: location.street
        }
      };

      await api.placeOrder(orderData);
      
      clearCart();
      setCartOpen(false);
      alert("Success! Your order has been placed and sent to the kitchen.");
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Sorry, something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-300 ${cartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setCartOpen(false)}
      />

      <div className={`fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white z-[70] rounded-t-[32px] shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${cartOpen ? 'translate-y-0' : 'translate-y-full'}`}>
        <div className="flex justify-center pt-4 pb-2">
          <div className="w-10 h-1 rounded-full bg-slate-200"></div>
        </div>

        <div className="px-6 pb-4 flex items-center justify-between border-b border-gray-100">
          <h2 className="text-[22px] font-black text-slate-900 tracking-tighter">Your Order</h2>
          <button onClick={() => setCartOpen(false)} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
            <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto max-h-[50vh] px-6 py-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="font-bold text-slate-400 text-sm">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemId = item._id || item.id;
              return (
                <div key={itemId} className="flex items-center gap-4 animate-in slide-in-from-right-4 duration-300">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 flex-none">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm leading-tight line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{item.vendor}</p>
                    <p className="text-[13px] font-black text-slate-900 mt-1">₦{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 flex-none">
                    <button onClick={() => decreaseQuantity(itemId)} className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
                      <svg className="w-3.5 h-3.5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M20 12H4"/></svg>
                    </button>
                    <span className="text-sm font-black text-slate-900 w-4 text-center">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(itemId)} className="w-7 h-7 rounded-full bg-slate-900 flex items-center justify-center hover:bg-orange-500 transition-colors">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/></svg>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="px-6 pt-4 pb-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-slate-400">Total</span>
              <span className="text-[22px] font-black text-slate-900 tracking-tighter">₦{totalPrice.toLocaleString()}</span>
            </div>
            <button 
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full h-14 bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-black text-sm tracking-widest uppercase rounded-[18px] shadow-[0_10px_30px_-10px_rgba(249,115,22,0.6)] transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> Processing...</>
              ) : 'Confirm Checkout'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
function AppInner() {
  const [activeTab, setActiveTab] = useState('home');
  const { location, isLocationGateOpen, user, role } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) return <SplashScreen onFinish={() => setShowSplash(false)} />;
  if (!role) return <RoleSelector />;
  if (role === 'vendor') return <VendorApp />;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-orange-100 selection:text-orange-900">
      
      {/* Global Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 pb-24 relative overflow-x-hidden">
        {/* Global Header is now truly global for orders */}
        <GlobalHeader 
          title={
            activeTab === 'profile' ? 'Profile' : 
            activeTab === 'vendors' ? 'Vendors' : 
            activeTab === 'fit' ? 'ChopFit' : 
            'Home'
          } 
        />

        {isLocationGateOpen && <LocationGate />}

        {activeTab === 'home' && !isLocationGateOpen && (
          <>
            <Discovery />
            <TrendingFeed />
          </>
        )}

        {activeTab === 'vendors' && <VendorsPage />}

        {activeTab === 'fit' && <ChopFit />}

        {activeTab === 'profile' && <UserProfile />}
      </main>

      {/* Cart & Auth Modals */}
      <CartSidebar />
      <LoginModal />

      {/* Floating Island Navigation */}
      <div className="fixed bottom-6 w-full flex justify-center px-5 z-50">
        <div className="w-full max-w-md bg-[#111] backdrop-blur-3xl rounded-[32px] p-2 flex justify-between items-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-white/10 relative overflow-hidden isolate">
          <div
            className="absolute top-2 bottom-2 w-[calc(25%-8px)] bg-white/10 rounded-[24px] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0"
            style={{ 
              left: `${['home', 'vendors', 'fit', 'profile'].indexOf(activeTab) * 25}%`,
              transform: 'translateX(4px)'
            }}
          />

          <button onClick={() => setActiveTab('home')} className={`relative z-10 flex flex-col items-center justify-center w-1/4 py-2.5 gap-1.5 transition-colors duration-300 ${activeTab === 'home' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            <svg className="w-[22px] h-[22px]" fill={activeTab === 'home' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeTab === 'home' ? 0 : 2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">Home</span>
          </button>

          <button onClick={() => setActiveTab('vendors')} className={`relative z-10 flex flex-col items-center justify-center w-1/4 py-2.5 gap-1.5 transition-colors duration-300 ${activeTab === 'vendors' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            <svg className="w-[22px] h-[22px]" fill={activeTab === 'vendors' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeTab === 'vendors' ? 0 : 2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">Vendors</span>
          </button>

          <button onClick={() => setActiveTab('fit')} className={`relative z-10 flex flex-col items-center justify-center w-1/4 py-2.5 gap-1.5 transition-colors duration-300 ${activeTab === 'fit' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            <svg className="w-[22px] h-[22px]" fill={activeTab === 'fit' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeTab === 'fit' ? 0 : 2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">ChopFit</span>
          </button>

          <button onClick={() => setActiveTab('profile')} className={`relative z-10 flex flex-col items-center justify-center w-1/4 py-2.5 gap-1.5 transition-colors duration-300 ${activeTab === 'profile' ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}>
            <svg className="w-[22px] h-[22px]" fill={activeTab === 'profile' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={activeTab === 'profile' ? 0 : 2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-[10px] font-bold tracking-wide">Profile</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </AppProvider>
  );
}
