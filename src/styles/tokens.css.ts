import { createTheme, createThemeContract } from '@vanilla-extract/css';

export const vars = createThemeContract({
  color: {
    primary: null,
    primaryHover: null,
    secondary: null,
    secondaryHover: null,
    accent: null,
    accentHover: null,
    destructive: null,
    destructiveHover: null,
    background: null,
    foreground: null,
    border: null,
    muted: null,
    mutedForeground: null,
  },
  spacing: {
    xs: null,
    sm: null,
    md: null,
    lg: null,
    xl: null,
  },
  borderRadius: {
    sm: null,
    md: null,
    lg: null,
  },
  fontSize: {
    sm: null,
    base: null,
    lg: null,
  },
  fontWeight: {
    normal: null,
    medium: null,
    semibold: null,
  },
});

export const lightTheme = createTheme(vars, {
  color: {
    primary: '#0066cc',
    primaryHover: '#0052a3',
    secondary: '#6b7280',
    secondaryHover: '#4b5563',
    accent: '#8b5cf6',
    accentHover: '#7c3aed',
    destructive: '#ef4444',
    destructiveHover: '#dc2626',
    background: '#ffffff',
    foreground: '#000000',
    border: '#e5e7eb',
    muted: '#f3f4f6',
    mutedForeground: '#6b7280',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  borderRadius: {
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
  },
  fontSize: {
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
  },
});

export const darkTheme = createTheme(vars, {
  color: {
    primary: '#3b82f6',
    primaryHover: '#2563eb',
    secondary: '#9ca3af',
    secondaryHover: '#d1d5db',
    accent: '#a855f7',
    accentHover: '#9333ea',
    destructive: '#f87171',
    destructiveHover: '#ef4444',
    background: '#000000',
    foreground: '#ffffff',
    border: '#374151',
    muted: '#1f2937',
    mutedForeground: '#9ca3af',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  borderRadius: {
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
  },
  fontSize: {
    sm: '0.875rem',
    base: '1rem',
    lg: '1.125rem',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
  },
});
