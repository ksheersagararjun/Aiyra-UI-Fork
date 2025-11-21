/**
 * Authentication Context
 * Provides dummy authentication for RBAC demonstration
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type {
  User,
  UserRole,
  LoginCredentials,
  AuthContextValue,
  AuthProviderProps,
  DemoUser,
} from '../types/auth';
import type { Permission } from '../types';
import {
  roleHasPermission,
  roleHasAnyPermission,
  roleHasAllPermissions,
  isRoleAllowed,
} from '@/utils/rbac';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'aiyra-auth-user';

/**
 * Demo users for testing different roles
 * In production, replace with real authentication
 */
export const DEMO_USERS: DemoUser[] = [
  {
    email: 'admin@aiyra.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    role: 'super_admin',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 123-4567',
  },
  {
    email: 'manager@aiyra.com',
    password: 'manager123',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'manager',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 234-5678',
  },
  {
    email: 'receptionist@aiyra.com',
    password: 'reception123',
    firstName: 'Michael',
    lastName: 'Chen',
    role: 'receptionist',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 345-6789',
  },
  {
    email: 'housekeeping@aiyra.com',
    password: 'cleaning123',
    firstName: 'Maria',
    lastName: 'Garcia',
    role: 'housekeeping',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 456-7890',
  },
  {
    email: 'auditor@aiyra.com',
    password: 'audit123',
    firstName: 'David',
    lastName: 'Smith',
    role: 'auditor',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 567-8901',
  },
];

/**
 * Create full user object from demo user
 */
const createUserFromDemo = (demoUser: DemoUser): User => {
  return {
    ...demoUser,
    id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date(),
    lastLogin: new Date(),
    isActive: true,
  };
};

/**
 * Authentication Provider Component
 */
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Try to restore user from localStorage
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          // Restore dates
          parsed.createdAt = new Date(parsed.createdAt);
          if (parsed.lastLogin) {
            parsed.lastLogin = new Date(parsed.lastLogin);
          }
          return parsed;
        }
      } catch (error) {
        console.error('Error restoring user from localStorage:', error);
      }
    }
    return null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = !!user;

  /**
   * Persist user to localStorage
   */
  useEffect(() => {
    if (user) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } catch (error) {
        console.error('Error saving user to localStorage:', error);
      }
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  /**
   * Login with credentials
   * In production, replace with real API call
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Find demo user
      const demoUser = DEMO_USERS.find(
        u => u.email === credentials.email && u.password === credentials.password
      );

      if (!demoUser) {
        throw new Error('Invalid email or password');
      }

      // Create and set user
      const newUser = createUserFromDemo(demoUser);
      setUser(newUser);
      setError(null);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(() => {
    setUser(null);
    setError(null);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  /**
   * Update user information
   */
  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => {
      if (!prev) return null;
      return { ...prev, ...updates };
    });
  }, []);

  /**
   * Check if user has a specific permission
   */
  const hasPermission = useCallback(
    (permission: Permission): boolean => {
      if (!user) return false;
      
      // Check custom permissions first
      if (user.permissions?.includes(permission)) {
        return true;
      }
      
      // Check role-based permissions
      return roleHasPermission(user.role, permission);
    },
    [user]
  );

  /**
   * Check if user has any of the specified permissions
   */
  const hasAnyPermission = useCallback(
    (permissions: Permission[]): boolean => {
      if (!user) return false;
      return permissions.some(permission => hasPermission(permission));
    },
    [user, hasPermission]
  );

  /**
   * Check if user has all of the specified permissions
   */
  const hasAllPermissions = useCallback(
    (permissions: Permission[]): boolean => {
      if (!user) return false;
      return permissions.every(permission => hasPermission(permission));
    },
    [user, hasPermission]
  );

  /**
   * Check if user has specific role(s)
   */
  const hasRole = useCallback(
    (role: UserRole | UserRole[]): boolean => {
      if (!user) return false;
      return isRoleAllowed(user.role, role);
    },
    [user]
  );

  // Role shortcuts
  const isAdmin = user?.role === 'super_admin';
  const isManager = user?.role === 'manager' || isAdmin;
  const isReceptionist = user?.role === 'receptionist';
  const isHousekeeping = user?.role === 'housekeeping';
  const isAuditor = user?.role === 'auditor';

  const value: AuthContextValue = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    updateUser,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    isAdmin,
    isManager,
    isReceptionist,
    isHousekeeping,
    isAuditor,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Hook to access auth context
 * @throws Error if used outside AuthProvider
 */
export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
};

/**
 * Get demo user credentials for testing
 */
export const getDemoCredentials = (role: UserRole): LoginCredentials => {
  const demoUser = DEMO_USERS.find(u => u.role === role);
  if (!demoUser) {
    throw new Error(`No demo user found for role: ${role}`);
  }
  return {
    email: demoUser.email,
    password: demoUser.password,
  };
};

export default AuthProvider;
