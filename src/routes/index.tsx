import React, { lazy, Suspense } from 'react';
import { RouteObject, Navigate } from 'react-router-dom';
import LoadingFallback from '../components/LoadingFallback';

// Lazy load all route components for code splitting
const Dashboard = lazy(() => import('../components/Dashboard'));
const FrontDesk = lazy(() => import('../components/FrontDesk'));
const Rates = lazy(() => import('../components/Rates'));
const Housekeeping = lazy(() => import('../components/Housekeeping'));
const Reports = lazy(() => import('../components/Reports'));
const Administration = lazy(() => import('../components/Administration'));
const LoginScreen = lazy(() => import('../components/LoginScreen'));

/**
 * Route Configuration Interface
 */
export interface AppRoute {
  path: string;
  element: React.ReactNode;
  title: string;
  icon?: string;
  requiresAuth?: boolean;
  children?: AppRoute[];
}

/**
 * Wrapper component for lazy loaded routes with Suspense
 */
const LazyRoute: React.FC<{ 
  component: React.LazyExoticComponent<any>; 
  props?: any;
  fallbackMessage?: string;
}> = ({ component: Component, props = {}, fallbackMessage }) => (
  <Suspense fallback={<LoadingFallback message={fallbackMessage} fullScreen />}>
    <Component {...props} />
  </Suspense>
);

/**
 * Public Routes (No Authentication Required)
 */
export const publicRoutes: RouteObject[] = [
  {
    path: '/login',
    element: (
      <LazyRoute 
        component={LoginScreen} 
        fallbackMessage="Preparing login screen..."
      />
    ),
  },
];

/**
 * Protected Routes (Authentication Required)
 */
export const protectedRoutes = (hotelData: any): RouteObject[] => [
  {
    path: '/',
    element: <Navigate to="/dashboard" replace />,
  },
  {
    path: '/dashboard',
    element: (
      <LazyRoute 
        component={Dashboard} 
        props={{ hotelData }}
        fallbackMessage="Loading dashboard..."
      />
    ),
  },
  {
    path: '/front-desk',
    element: (
      <LazyRoute 
        component={FrontDesk} 
        props={{ hotelData }}
        fallbackMessage="Loading front desk..."
      />
    ),
  },
  {
    path: '/rates',
    element: (
      <LazyRoute 
        component={Rates} 
        fallbackMessage="Loading rates management..."
      />
    ),
  },
  {
    path: '/housekeeping',
    element: (
      <LazyRoute 
        component={Housekeeping} 
        props={{ hotelData }}
        fallbackMessage="Loading housekeeping..."
      />
    ),
  },
  {
    path: '/reports',
    element: (
      <LazyRoute 
        component={Reports} 
        fallbackMessage="Loading reports..."
      />
    ),
  },
  {
    path: '/administration',
    element: (
      <LazyRoute 
        component={Administration} 
        fallbackMessage="Loading administration..."
      />
    ),
  },
  
  // Dynamic Routes - Future implementation
  {
    path: '/guests/:guestId',
    element: (
      <Suspense fallback={<LoadingFallback message="Loading guest details..." fullScreen />}>
        <div className="p-6">Guest Details - Coming Soon (ID: {':guestId'})</div>
      </Suspense>
    ),
  },
  {
    path: '/rooms/:roomNumber',
    element: (
      <Suspense fallback={<LoadingFallback message="Loading room details..." fullScreen />}>
        <div className="p-6">Room Details - Coming Soon (Room: {':roomNumber'})</div>
      </Suspense>
    ),
  },
  {
    path: '/reservations/:reservationId',
    element: (
      <Suspense fallback={<LoadingFallback message="Loading reservation..." fullScreen />}>
        <div className="p-6">Reservation Details - Coming Soon (ID: {':reservationId'})</div>
      </Suspense>
    ),
  },
  
  // 404 Fallback
  {
    path: '*',
    element: (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: 'var(--background)' }}
      >
        <div className="text-center space-y-4">
          <h1 className="text-6xl" style={{ color: 'var(--gold-primary)' }}>404</h1>
          <h2 className="text-2xl" style={{ color: 'var(--foreground)' }}>Page Not Found</h2>
          <p style={{ color: 'var(--muted-foreground)' }}>
            The page you're looking for doesn't exist.
          </p>
          <a 
            href="/dashboard" 
            className="inline-block px-6 py-2 rounded-lg mt-4"
            style={{ 
              backgroundColor: 'var(--gold-primary)', 
              color: 'var(--primary)' 
            }}
          >
            Go to Dashboard
          </a>
        </div>
      </div>
    ),
  },
];

/**
 * Navigation Menu Configuration
 * Used for sidebar/navigation rendering
 */
export const navigationConfig = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: '/dashboard',
    icon: 'Home',
  },
  {
    id: 'frontdesk',
    label: 'Front Desk',
    path: '/front-desk',
    icon: 'Users',
  },
  {
    id: 'rates',
    label: 'Rates',
    path: '/rates',
    icon: 'DollarSign',
  },
  {
    id: 'housekeeping',
    label: 'Housekeeping',
    path: '/housekeeping',
    icon: 'ClipboardCheck',
  },
  {
    id: 'reports',
    label: 'Reports',
    path: '/reports',
    icon: 'BarChart3',
  },
  {
    id: 'administration',
    label: 'Administration',
    path: '/administration',
    icon: 'Settings',
  },
  {
    id: 'safety',
    label: 'Safety Monitor',
    path: '/safety-monitor',
    icon: 'Shield',
  },
];

/**
 * Get all routes (public + protected)
 */
export const getAllRoutes = (hotelData: any): RouteObject[] => [
  ...publicRoutes,
  ...protectedRoutes(hotelData),
];
