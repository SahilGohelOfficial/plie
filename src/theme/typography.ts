import { fonts } from '../assets';

export const typography = {
  // Font families with Gothic A1
  fontFamily: {
    thin: fonts.GothicA1.Thin,
    extraLight: fonts.GothicA1.ExtraLight,
    light: fonts.GothicA1.Light,
    regular: fonts.GothicA1.Regular,
    medium: fonts.GothicA1.Medium,
    semiBold: fonts.GothicA1.SemiBold,
    bold: fonts.GothicA1.Bold,
    extraBold: fonts.GothicA1.ExtraBold,
    black: fonts.GothicA1.Black,
  },
  
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
  },
  
  // Line heights
  lineHeight: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 36,
    '3xl': 40,
    '4xl': 44,
    '5xl': 48,
  },
  
  // Font weights
  fontWeight: {
    '100': '100' as const,
    '200': '200' as const,
    '300': '300' as const,
    '400': '400' as const,
    '500': '500' as const,
    '600': '600' as const,
    '700': '700' as const,
    '800': '800' as const,
    '900': '900' as const,
    thin: '100' as const,
    extraLight: '200' as const,
    light: '300' as const,
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extraBold: '800' as const,
    black: '900' as const,
  },
} as const;

export type Typography = typeof typography;
