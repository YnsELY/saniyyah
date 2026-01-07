/**
 * Color palette for the Islamic app
 * Based on deep green and gold color scheme
 */

export const Colors = {
  // Primary Colors
  primary: {
    deepGreen: '#006400',
    mediumGreen: '#228B22',
    forestGreen: '#2E8B57',
    lightGreen: '#3CB371',
    veryLightGreen: '#90EE90',
  },

  // Gold Colors
  gold: {
    primary: '#D4AF37',
    bright: '#FFD700',
    warm: '#FFC300',
    light: '#F0E68C',
    pale: '#FAFAD2',
  },

  // Light Mode
  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    card: '#FFFFFF',
    text: {
      primary: '#000000',
      secondary: '#4A4A4A',
      tertiary: '#757575',
    },
    border: '#E0E0E0',
    accent: '#006400',
    accentSecondary: '#D4AF37',
    success: '#2E8B57',
    error: '#D32F2F',
    warning: '#FFC300',
  },

  // Dark Mode
  dark: {
    background: '#000000',
    surface: '#1A1A1A',
    card: '#2A2A2A',
    text: {
      primary: '#FFFFFF',
      secondary: '#E0E0E0',
      tertiary: '#B0B0B0',
    },
    border: '#3A3A3A',
    accent: '#228B22',
    accentSecondary: '#FFD700',
    success: '#3CB371',
    error: '#EF5350',
    warning: '#FFD700',
  },

  // Gradients
  gradients: {
    greenLight: ['#006400', '#228B22', '#2E8B57'],
    greenDark: ['#004d00', '#1a7a1a', '#246847'],
    goldLight: ['#D4AF37', '#FFD700', '#FFC300'],
    goldDark: ['#B8941F', '#E6BE00', '#E6AA00'],
    greenToGold: ['#006400', '#2E8B57', '#D4AF37'],
    header: ['#006400', '#228B22'],
    button: ['#D4AF37', '#FFD700'],
  },

  // Semantic Colors
  semantic: {
    info: '#2196F3',
    success: '#2E8B57',
    warning: '#FFC300',
    error: '#D32F2F',
  },

  // Notification Categories
  notificationColors: {
    morning: '#FFD700',
    evening: '#D4AF37',
    prayer: '#006400',
    general: '#228B22',
  },
};

export type ColorTheme = 'light' | 'dark';
