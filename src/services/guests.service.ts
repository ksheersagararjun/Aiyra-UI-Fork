/**
 * Guests Service
 * API service for guest management operations
 */

import { apiClient } from './api/client';
import type { Guest } from '../types/models';

export interface CreateGuestPayload {
  name: string;
  email: string;
  phone: string;
  address?: string;
  specialRequests?: string;
}

export interface UpdateGuestPayload extends Partial<CreateGuestPayload> {}

export interface CheckInPayload {
  guestId: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  rate: number;
  paymentMethod?: string;
}

export const guestsService = {
  /**
   * Get all guests
   */
  getAllGuests: async (filters?: {
    status?: Guest['status'];
    search?: string;
  }): Promise<Guest[]> => {
    return apiClient.get<Guest[]>('/guests', filters);
  },

  /**
   * Get guest by ID
   */
  getGuestById: async (guestId: string): Promise<Guest> => {
    return apiClient.get<Guest>(`/guests/${guestId}`);
  },

  /**
   * Create new guest
   */
  createGuest: async (payload: CreateGuestPayload): Promise<Guest> => {
    return apiClient.post<Guest>('/guests', payload);
  },

  /**
   * Update guest information
   */
  updateGuest: async (
    guestId: string,
    payload: UpdateGuestPayload
  ): Promise<Guest> => {
    return apiClient.patch<Guest>(`/guests/${guestId}`, payload);
  },

  /**
   * Delete guest
   */
  deleteGuest: async (guestId: string): Promise<void> => {
    return apiClient.delete(`/guests/${guestId}`);
  },

  /**
   * Check in guest
   */
  checkIn: async (payload: CheckInPayload): Promise<Guest> => {
    return apiClient.post<Guest>('/guests/check-in', payload);
  },

  /**
   * Check out guest
   */
  checkOut: async (guestId: string): Promise<Guest> => {
    return apiClient.post<Guest>(`/guests/${guestId}/check-out`);
  },

  /**
   * Get guest history
   */
  getGuestHistory: async (guestId: string): Promise<any[]> => {
    return apiClient.get(`/guests/${guestId}/history`);
  },

  /**
   * Search guests
   */
  searchGuests: async (query: string): Promise<Guest[]> => {
    return apiClient.get<Guest[]>('/guests/search', { q: query });
  },
};
