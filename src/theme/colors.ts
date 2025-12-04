export const lightColors = {
  primary: '#CF3642',
  primaryDark: '#A82B35',
  primaryLight: '#E35E68',
  secondary: '#5AC8FA',
  accent: '#FF9500',

  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#F5F5F5',
  backgroundTertiary: '#FAFAFA',

  // Surface colors
  surface: '#FFFFFF',
  surfaceSecondary: '#F2F2F7',
  surfaceTertiary: '#E5E5EA',

  // Text colors
  text: '#06161C',
  textWhite: '#FFFFFF',
  textSecondary: '#98A2B3',
  textTertiary: '#667085',
  textPlaceholder: '#9CA3AF',

  // Border colors
  border: '#E5E5E5',
  borderSecondary: '#E5E5EA',

  // Status colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',

  // Tag colors
  tagBackground: '#F3F4F6',
  tagText: '#374151',

  // System colors
  white: '#FFFFFF',
  black: '#000000',
  gray: '#667085',
  transparent: 'transparent',

  // Shadow
  shadow: '#00000029',
  
  // Card colors
  cardBackground: '#FFFFFF',
  cardBorder: '#E5E5E5',
  
  // Icon colors
  iconActive: '#CF3642',
  iconInactive: '#667085',
} as const;

export const darkColors = {
  primary: '#CF3642',
  primaryDark: '#A82B35',
  primaryLight: '#E35E68',
  secondary: '#64D2FF',
  accent: '#FF9F0A',

  // Background colors
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2C2C2E',

  // Surface colors
  surface: '#1C1C1E',
  surfaceSecondary: '#2C2C2E',
  surfaceTertiary: '#3A3A3C',

  // Text colors
  text: '#FFFFFF',
  textWhite: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textTertiary: '#EBEBF599',
  textPlaceholder: '#EBEBF54D',

  // Border colors
  border: '#38383A',
  borderSecondary: '#48484A',

  // Status colors
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#0A84FF',

  // Tag colors
  tagBackground: '#2C2C2E',
  tagText: '#E5E5EA',

  // System colors
  white: '#FFFFFF',
  black: '#000000',
  gray: '#98A2B3',
  transparent: 'transparent',

  // Shadow
  shadow: '#00000050',
  
  // Card colors
  cardBackground: '#1C1C1E',
  cardBorder: '#38383A',
  
  // Icon colors
  iconActive: '#CF3642',
  iconInactive: '#98A2B3',
} as const;

export type ColorScheme = {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  secondary: string;
  accent: string;
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  surface: string;
  surfaceSecondary: string;
  surfaceTertiary: string;
  text: string;
  textWhite: string;
  textSecondary: string;
  textTertiary: string;
  textPlaceholder: string;
  border: string;
  borderSecondary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  tagBackground: string;
  tagText: string;
  white: string;
  black: string;
  gray: string;
  transparent: string;
  shadow: string;
  cardBackground: string;
  cardBorder: string;
  iconActive: string;
  iconInactive: string;
};
