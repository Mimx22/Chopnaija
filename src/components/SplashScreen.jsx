import React, { useEffect, useState } from 'react';

export default function SplashScreen({ onFinish }) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onFinish, 600); // Wait for fade animation
    }, 2000); // Show splash for 2 seconds

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[200] bg-orange-500 flex items-center justify-center transition-opacity duration-700 ease-in-out ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className={`transform transition-all duration-1000 ease-out ${fadeOut ? 'scale-110' : 'scale-100'}`}>
        <img 
          src="/Naija.png" 
          alt="Chop Naija" 
          className="h-28 w-auto brightness-0 invert" 
        />
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full text-center">
          <div className="flex justify-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce [animation-delay:-0.3s]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce [animation-delay:-0.15s]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20 animate-bounce"></span>
          </div>
        </div>
      </div>
    </div>
  );
}
