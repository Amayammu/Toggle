import { createTheme, Theme } from '@mui/material/styles';

export const colors = {
  light: {
    primary: '#1976d2',
    primaryLight: '#bbdefb',
    primaryLighter: '#e3f2fd',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: {
      primary: '#000000',
      secondary: '#424242',
      tertiary: '#0d47a1',
    },
    hover: 'rgba(255, 255, 255, 0.1)',
  },
  dark: {
    primary: '#90caf9',
    primaryLight: '#bbdefb',
    primaryLighter: '#1a237e',
    secondary: '#64b5f6',
    border: '#3949ab',
    background: '#1e1e1e',
    surface: '#2d2d2d',
    surfaceDark: '#121212',
    text: {
      primary: '#ffffff',
      secondary: '#b0b0b0',
      tertiary: '#bbdefb',
      light: '#e0e0e0',
    },
    accent: '#ffd700',
    hover: 'rgba(255, 215, 0, 0.1)',
  },
};

export const shadows = {
  light: {
    small: '0 2px 4px rgba(0,0,0,0.1)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.1)',
    large: '0 8px 24px rgba(0, 0, 0, 0.15)',
  },
  dark: {
    small: '0 2px 4px rgba(0,0,0,0.5)',
    medium: '0 4px 12px rgba(0, 0, 0, 0.5)',
    large: '0 8px 24px rgba(0, 0, 0, 0.7)',
  },
};

export const transitions = {
  backgroundColor: 'background-color 0.3s ease-in-out',
  all: 'all 0.3s ease-in-out',
  transform: 'transform 0.3s ease',
};

export const spacing = {
  borderRadius: {
    small: '4px',
    medium: '8px',
    large: '12px',
  },
};

export const gradients = {
  light: {
    highlight: (start: string, end: string) => `linear-gradient(120deg, ${start} 0%, ${end} 100%)`,
  },
  dark: {
    highlight: 'linear-gradient(120deg, rgba(25, 118, 210, 0.2) 0%, rgba(100, 181, 246, 0.2) 100%)',
  },
};

export const lightTheme: Theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: colors.light.primary,
    },
    background: {
      default: colors.light.background,
      paper: colors.light.surface,
    },
    text: {
      primary: colors.light.text.primary,
      secondary: colors.light.text.secondary,
    },
  },
  transitions: {
    duration: {
      standard: 300,
    },
  },
});

export const darkTheme: Theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: colors.dark.primary,
    },
    background: {
      default: colors.dark.background,
      paper: colors.dark.surface,
    },
    text: {
      primary: colors.dark.text.primary,
      secondary: colors.dark.text.secondary,
    },
  },
  transitions: {
    duration: {
      standard: 300,
    },
  },
});

