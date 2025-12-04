// Application constants

export const API_CONFIG = {
  BASE_URL: __DEV__ ? 'http://localhost:3000' : 'https://api.yourapp.com',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
} as const;

export const STORAGE_KEYS = {
  THEME_MODE: '@app/theme_mode',
  LANGUAGE: '@app/language',
  USER_TOKEN: '@app/user_token',
  USER_DATA: '@app/user_data',
  ONBOARDING_COMPLETED: '@app/onboarding_completed',
} as const;

export const SCREEN_NAMES = {
  HOME: 'Home',
  PROFILE: 'Profile',
  SETTINGS: 'Settings',
  ABOUT: 'About',
} as const;

export const ANIMATION_DURATION = {
  SHORT: 200,
  MEDIUM: 300,
  LONG: 500,
} as const;

export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 8,
  USERNAME_MIN_LENGTH: 3,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

import { Alert, Dimensions, Platform } from 'react-native';

const ScreenSize = {
  windowHeight: Dimensions.get('window').height,
  windowWidth: Dimensions.get('window').width,
  screenWidth: Dimensions.get('screen').width,
  screenHeight: Dimensions.get('screen').height,
  heightAspectRatio: Dimensions.get('window').height / 844,
  widthAspectRatio: Dimensions.get('window').width / 390,
};

const getHeight = (height: number) => {
  return (ScreenSize.screenHeight * height) / 852;
};

const getWidth = (width: number) => {
  return (ScreenSize.screenWidth * width) / 393;
};

const getFontSize = (baseFontSize: number) => {
  return baseFontSize * ScreenSize.widthAspectRatio;
};

export { ScreenSize, getHeight, getWidth, getFontSize };

export const activeopacity = 0.6;

// <============================== Hit Slop (Touch area) ==============================>

export const customHitSlop = {
  top: getWidth(20),
  bottom: getWidth(20),
  left: getWidth(20),
  right: getWidth(20),
};

export const messages = {
  cameraPermission:
    'This allows you to choose photos from library within the app (e.g for your profile photo)',
  galleryPermission:
    'This allows you to choose photos from library within the app (e.g for your profile photo)',
  locationPermission:
    'Allow “App” to use your location? The location enables comes from the live carte to view the vendors list  of your current location',
  docpermission: 'Allow “App” to use your Document?',
  recordingpermission:
    'This allows you to access to your microphone to record audio',
};
