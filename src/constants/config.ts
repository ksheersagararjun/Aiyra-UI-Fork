/**
 * Application Configuration Constants
 * Centralized configuration for the Aiyra PMS application
 */

export const APP_CONFIG = {
  name: 'Aiyra',
  fullName: 'Aiyra Property Management System',
  version: '2.0',
  description: 'Luxury Hotel Management System',
  tagline: 'Luxury & Secure',
  
  // Localization
  defaultLanguage: 'en' as const,
  supportedLanguages: ['en', 'es', 'fr'] as const,
  
  // Regional Settings
  timezone: 'America/New_York',
  currency: 'USD',
  dateFormat: 'YYYY-MM-DD',
  
  // Features
  features: {
    multiTenant: true,
    rbac: true,
    i18n: true,
    darkMode: true,
    aiAssistant: true,
  },
} as const;

export const HOTEL_CONFIG = {
  // Room Settings
  defaultRooms: 50,
  minRooms: 10,
  maxRooms: 100,
  
  // Timing
  defaultCheckInTime: '15:00',
  defaultCheckOutTime: '11:00',
  earlyCheckInFee: 25,
  lateCheckOutFee: 25,
  
  // Capacity
  maxGuestsPerRoom: 4,
  maxReservationDays: 30,
  advanceBookingDays: 365,
  
  // Housekeeping
  cleaningTimeMinutes: 30,
  inspectionTimeMinutes: 10,
} as const;

export const STORAGE_KEYS = {
  authUser: 'aiyra-auth-user',
  theme: 'aiyra-theme',
  language: 'aiyra-language',
  preferences: 'aiyra-preferences',
} as const;

export const API_CONFIG = {
  baseURL: process.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  retryAttempts: 3,
  retryDelay: 1000,
} as const;

export const PAGINATION = {
  defaultPageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
  maxPageSize: 100,
} as const;

export const VALIDATION = {
  minPasswordLength: 8,
  maxPasswordLength: 128,
  minNameLength: 2,
  maxNameLength: 100,
  maxEmailLength: 255,
  maxPhoneLength: 20,
} as const;
