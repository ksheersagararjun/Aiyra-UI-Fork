/**
 * Application Routes Constants
 * Centralized route definitions for consistent navigation
 */

export const ROUTES = {
  // Root
  root: '/',
  
  // Main Modules
  dashboard: '/dashboard',
  frontDesk: '/front-desk',
  rates: '/rates',
  housekeeping: '/housekeeping',
  reports: '/reports',
  administration: '/administration',
  
  // Authentication
  login: '/login',
  logout: '/logout',
  
  // Dynamic Routes
  guest: (guestId: string) => `/guests/${guestId}`,
  room: (roomNumber: string) => `/rooms/${roomNumber}`,
  reservation: (reservationId: string) => `/reservations/${reservationId}`,
  
  // Error Pages
  notFound: '/404',
  unauthorized: '/401',
  serverError: '/500',
} as const;

/**
 * Navigation Configuration
 * Used for main navigation menu
 */
export const NAVIGATION_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: ROUTES.dashboard,
    icon: 'Home',
  },
  {
    id: 'front-desk',
    label: 'Front Desk',
    path: ROUTES.frontDesk,
    icon: 'Users',
  },
  {
    id: 'rates',
    label: 'Rates',
    path: ROUTES.rates,
    icon: 'DollarSign',
  },
  {
    id: 'housekeeping',
    label: 'Housekeeping',
    path: ROUTES.housekeeping,
    icon: 'ClipboardCheck',
  },
  {
    id: 'reports',
    label: 'Reports',
    path: ROUTES.reports,
    icon: 'BarChart3',
  },
  {
    id: 'administration',
    label: 'Administration',
    path: ROUTES.administration,
    icon: 'Settings',
  },
] as const;
