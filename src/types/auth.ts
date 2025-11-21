/**
 * Simple Authentication Type Definitions
 * Basic authentication types without RBAC
 */

import type { ReactNode } from 'react';
import type { Permission } from './utils';

export type UserRole =
  | 'super_admin'
  | 'admin'
  | 'manager'
  | 'receptionist'
  | 'housekeeping'
  | 'auditor'
  | 'maintenance';

/**
 * User object
 */
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  propertyId: string;
  propertyName: string;
  createdAt: Date;
  lastLogin: Date;
  role: UserRole;
  permissions?: Permission[];
  isActive?: boolean;
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string;
  password: string;
}

/**
 * Demo user used for local testing
 */
export interface DemoUser {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  propertyId: string;
  propertyName: string;
  phone?: string;
}

/**
 * Auth context value used by AuthContext
 */
export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  hasAllPermissions: (permissions: Permission[]) => boolean;
  hasRole: (role: UserRole | UserRole[]) => boolean;
  isAdmin: boolean;
  isManager: boolean;
  isReceptionist: boolean;
  isHousekeeping: boolean;
  isAuditor: boolean;
}

export interface AuthProviderProps {
  children: ReactNode;
}

export interface LoginResponse {
  user: User;
  token: string;
  refreshToken?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}
