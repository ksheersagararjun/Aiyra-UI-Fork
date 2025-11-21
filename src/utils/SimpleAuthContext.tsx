/**
 * Simple Authentication Context
 * Basic authentication without RBAC
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface SimpleUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  propertyId: string;
  propertyName: string;
  createdAt: Date;
  lastLogin: Date;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SimpleAuthContextValue {
  user: SimpleUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

const SimpleAuthContext = createContext<SimpleAuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'aiyra-auth-user';

/**
 * Demo users for testing
 */
const DEMO_USERS = [
  {
    email: 'admin@aiyra.com',
    password: 'admin123',
    firstName: 'Admin',
    lastName: 'User',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 123-4567',
  },
  {
    email: 'manager@aiyra.com',
    password: 'manager123',
    firstName: 'Sarah',
    lastName: 'Johnson',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 234-5678',
  },
  {
    email: 'staff@aiyra.com',
    password: 'staff123',
    firstName: 'John',
    lastName: 'Doe',
    propertyId: 'prop-001',
    propertyName: 'Bluebird Inn',
    phone: '+1 (555) 345-6789',
  },
];

/**
 * Simple Authentication Provider
 */
export const SimpleAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<SimpleUser | null>(() => {
    // Try to restore user from localStorage
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          parsed.createdAt = new Date(parsed.createdAt);
          parsed.lastLogin = new Date(parsed.lastLogin);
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

  // Persist user to localStorage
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

      // Create user object
      const newUser: SimpleUser = {
        ...demoUser,
        id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date(),
        lastLogin: new Date(),
      };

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

  const value: SimpleAuthContextValue = {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
  };

  return <SimpleAuthContext.Provider value={value}>{children}</SimpleAuthContext.Provider>;
};

/**
 * Hook to access simple auth context
 */
export const useSimpleAuth = (): SimpleAuthContextValue => {
  const context = useContext(SimpleAuthContext);

  if (!context) {
    throw new Error('useSimpleAuth must be used within a SimpleAuthProvider');
  }

  return context;
};

/**
 * Get demo user credentials for testing
 */
export const getDemoCredentials = (): LoginCredentials[] => {
  return DEMO_USERS.map(u => ({
    email: u.email,
    password: u.password,
  }));
};

export { DEMO_USERS };
export default SimpleAuthProvider;
