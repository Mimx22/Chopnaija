import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [location, setLocation] = useState(() => {
    const saved = localStorage.getItem('userLocation');
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('chop_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [role, setRole] = useState(() => {
    return localStorage.getItem('chop_role') || null;
  });

  const [isLocationGateOpen, setIsLocationGateOpen] = useState(!location);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Sync state to localStorage
  useEffect(() => {
    if (location) localStorage.setItem('userLocation', JSON.stringify(location));
    if (user) localStorage.setItem('chop_user', JSON.stringify(user));
    if (role) localStorage.setItem('chop_role', role);
  }, [location, user, role]);

  const updateUserLocation = (loc) => {
    setLocation(loc);
    setIsLocationGateOpen(false);
  };

  const login = (userData) => {
    setUser(userData);
    setIsLoginModalOpen(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('chop_user');
  };

  const resetSession = () => {
    setUser(null);
    setRole(null);
    setLocation(null);
    localStorage.removeItem('chop_user');
    localStorage.removeItem('chop_role');
    localStorage.removeItem('userLocation');
    // We don't necessarily need window.location.reload() if state updates correctly,
    // but it's a safe way to ensure a fresh start.
    window.location.reload();
  };

  return (
    <AppContext.Provider value={{
      location,
      user,
      role,
      setRole,
      isLocationGateOpen,
      setIsLocationGateOpen,
      isLoginModalOpen,
      setIsLoginModalOpen,
      updateUserLocation,
      login,
      logout,
      resetSession,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
