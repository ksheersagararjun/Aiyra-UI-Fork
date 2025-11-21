/**
 * Authentication Service
 * API service for authentication operations
 */

import { apiClient } from './api/client';
import type { User, LoginCredentials, LoginResponse } from '../types/auth';

export interface RegisterPayload {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  propertyId: string;
}

export const authService = {
  /**
   * Login user
   */
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>(
      '/auth/login',
      credentials
    );
    
    // Store token in localStorage
    if (response.token) {
      localStorage.setItem('auth-token', response.token);
    }
    
    return response;
  },

  /**
   * Logout user
   */
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
    localStorage.removeItem('auth-token');
    localStorage.removeItem('refresh-token');
  },

  /**
   * Register new user
   */
  register: async (payload: RegisterPayload): Promise<LoginResponse> => {
    return apiClient.post<LoginResponse>('/auth/register', payload);
  },

  /**
   * Refresh access token
   */
  refreshToken: async (refreshToken: string): Promise<LoginResponse> => {
    return apiClient.post<LoginResponse>('/auth/refresh', { refreshToken });
  },

  /**
   * Verify email
   */
  verifyEmail: async (token: string): Promise<void> => {
    return apiClient.post('/auth/verify-email', { token });
  },

  /**
   * Request password reset
   */
  requestPasswordReset: async (email: string): Promise<void> => {
    return apiClient.post('/auth/forgot-password', { email });
  },

  /**
   * Reset password
   */
  resetPassword: async (token: string, newPassword: string): Promise<void> => {
    return apiClient.post('/auth/reset-password', { token, newPassword });
  },

  /**
   * Get current user
   */
  getCurrentUser: async (): Promise<User> => {
    return apiClient.get<User>('/auth/me');
  },

  /**
   * Update current user profile
   */
  updateProfile: async (updates: Partial<User>): Promise<User> => {
    return apiClient.patch<User>('/auth/profile', updates);
  },
};
