import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeName = 'emerald' | 'indigo' | 'violet' | 'crimson' | 'amber' | 'mono';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    const saved = localStorage.getItem('procure-ai-theme');
    return (saved as ThemeName) || 'emerald';
  });

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
    localStorage.setItem('procure-ai-theme', newTheme);
  };

  useEffect(() => {
    // Remove existing theme classes from HTML element
    const root = document.documentElement;
    root.classList.remove('theme-emerald', 'theme-indigo', 'theme-violet', 'theme-crimson', 'theme-amber', 'theme-mono');
    
    // Add current theme class
    root.classList.add(`theme-${theme}`);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
