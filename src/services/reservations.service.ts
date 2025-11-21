/**
 * Reservations Service
 * API service for reservation management operations
 */

import { apiClient } from './api/client';
import type { Reservation } from '../types/models';

export interface CreateReservationPayload {
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  numberOfGuests: number;
  specialRequests?: string;
  source: string;
}

export interface UpdateReservationPayload
  extends Partial<CreateReservationPayload> {
  status?: Reservation['status'];
}

export const reservationsService = {
  /**
   * Get all reservations
   */
  getAllReservations: async (filters?: {
    status?: Reservation['status'];
    checkIn?: string;
    checkOut?: string;
  }): Promise<Reservation[]> => {
    return apiClient.get<Reservation[]>('/reservations', filters);
  },

  /**
   * Get reservation by ID
   */
  getReservationById: async (reservationId: string): Promise<Reservation> => {
    return apiClient.get<Reservation>(`/reservations/${reservationId}`);
  },

  /**
   * Create new reservation
   */
  createReservation: async (
    payload: CreateReservationPayload
  ): Promise<Reservation> => {
    return apiClient.post<Reservation>('/reservations', payload);
  },

  /**
   * Update reservation
   */
  updateReservation: async (
    reservationId: string,
    payload: UpdateReservationPayload
  ): Promise<Reservation> => {
    return apiClient.patch<Reservation>(
      `/reservations/${reservationId}`,
      payload
    );
  },

  /**
   * Cancel reservation
   */
  cancelReservation: async (
    reservationId: string,
    reason?: string
  ): Promise<Reservation> => {
    return apiClient.post<Reservation>(
      `/reservations/${reservationId}/cancel`,
      { reason }
    );
  },

  /**
   * Confirm reservation
   */
  confirmReservation: async (
    reservationId: string
  ): Promise<Reservation> => {
    return apiClient.post<Reservation>(
      `/reservations/${reservationId}/confirm`
    );
  },

  /**
   * Get upcoming arrivals
   */
  getUpcomingArrivals: async (date?: string): Promise<Reservation[]> => {
    return apiClient.get<Reservation[]>('/reservations/arrivals', { date });
  },

  /**
   * Get upcoming departures
   */
  getUpcomingDepartures: async (date?: string): Promise<Reservation[]> => {
    return apiClient.get<Reservation[]>('/reservations/departures', { date });
  },
};
