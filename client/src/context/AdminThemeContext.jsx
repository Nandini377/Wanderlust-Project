import React, { createContext, useContext, useState, useEffect } from 'react';

const AdminThemeContext = createContext(null);

export const AdminThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      const stored =
        localStorage.getItem('wanderlust-admin-theme') ||
        localStorage.getItem('wanderlust_admin_theme');
      return stored === 'light' ? 'light' : 'dark';
    } catch (e) {
      return 'dark';
    }
  });

  const setThemeMode = (mode) => {
    const next = mode === 'light' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem('wanderlust-admin-theme', next);
      localStorage.setItem('wanderlust_admin_theme', next);
    } catch (e) {}
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('wanderlust-admin-theme', next);
        localStorage.setItem('wanderlust_admin_theme', next);
      } catch (e) {}
      return next;
    });
  };

  const isDark = theme === 'dark';

  return (
    <AdminThemeContext.Provider value={{ theme, isDark, toggleTheme, setThemeMode }}>
      {children}
    </AdminThemeContext.Provider>
  );
};

export const useAdminTheme = () => {
  const context = useContext(AdminThemeContext);
  if (!context) {
    return {
      theme: 'dark',
      isDark: true,
      toggleTheme: () => {},
      setThemeMode: () => {},
    };
  }
  return context;
};
