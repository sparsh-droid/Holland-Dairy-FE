import React, { createContext, useContext, useEffect } from 'react';
import { useThemeStore } from '@/store/themeStore';

interface ThemeContextType {
  theme: 'light' | 'dark' | 'system';
  resolvedTheme: 'light' | 'dark';
  colorScheme: 'blue' | 'green' | 'purple' | 'orange';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setColorScheme: (scheme: 'blue' | 'green' | 'purple' | 'orange') => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const { theme, colorScheme, setTheme, setColorScheme } = useThemeStore();
  const [resolvedTheme, setResolvedTheme] = React.useState<'light' | 'dark'>('light');

  useEffect(() => {
    const updateTheme = () => {
      let newResolvedTheme: 'light' | 'dark' = 'light';

      if (theme === 'system') {
        newResolvedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      } else {
        newResolvedTheme = theme;
      }

      setResolvedTheme(newResolvedTheme);

      // Apply theme to document
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(newResolvedTheme);

      // Apply unified design system color scheme integration
      const colorSchemes = {
        blue: {
          primary: newResolvedTheme === 'dark' ? '59 130 246' : '37 99 235',
          primaryForeground: newResolvedTheme === 'dark' ? '30 58 138' : '255 255 255',
          secondary: newResolvedTheme === 'dark' ? '30 58 138' : '219 234 254',
          accent: newResolvedTheme === 'dark' ? '37 99 235' : '59 130 246',
        },
        green: {
          primary: newResolvedTheme === 'dark' ? '34 197 94' : '22 163 74',
          primaryForeground: newResolvedTheme === 'dark' ? '20 83 45' : '255 255 255',
          secondary: newResolvedTheme === 'dark' ? '20 83 45' : '220 252 231',
          accent: newResolvedTheme === 'dark' ? '22 163 74' : '34 197 94',
        },
        purple: {
          primary: newResolvedTheme === 'dark' ? '168 85 247' : '147 51 234',
          primaryForeground: newResolvedTheme === 'dark' ? '88 28 135' : '255 255 255',
          secondary: newResolvedTheme === 'dark' ? '88 28 135' : '243 232 255',
          accent: newResolvedTheme === 'dark' ? '147 51 234' : '168 85 247',
        },
        orange: {
          primary: newResolvedTheme === 'dark' ? '251 146 60' : '234 88 12',
          primaryForeground: newResolvedTheme === 'dark' ? '154 52 18' : '255 255 255',
          secondary: newResolvedTheme === 'dark' ? '154 52 18' : '255 237 213',
          accent: newResolvedTheme === 'dark' ? '234 88 12' : '251 146 60',
        },
      };

      const colors = colorSchemes[colorScheme];
      Object.entries(colors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });

      // Ensure unified design system variables are properly set
      root.setAttribute('data-theme', newResolvedTheme);
      root.setAttribute('data-color-scheme', colorScheme);

      // Set meta theme color for mobile browsers
      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', newResolvedTheme === 'dark' ? '#1f2937' : '#ffffff');
      }
    };

    updateTheme();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        updateTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, colorScheme]);

  const value: ThemeContextType = {
    theme,
    resolvedTheme,
    colorScheme,
    setTheme,
    setColorScheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;