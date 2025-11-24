import { useContext } from 'react';
import { ThemeContext, ThemeContextType } from '../context/ThemeContext';

export const useThemeToggle = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  
  if (context === undefined) {
    throw new Error('useThemeToggle must be used within a ThemeProvider');
  }
  
  return context;
};

