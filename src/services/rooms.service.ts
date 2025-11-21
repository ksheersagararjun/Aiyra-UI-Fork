/**
 * Rooms Service
 * API service for room management operations
 */

import { apiClient } from './api/client';
import type { Room } from '../types/models';

export interface UpdateRoomStatusPayload {
  status: Room['status'];
  reason?: string;
}

export interface UpdateHousekeepingStatusPayload {
  housekeepingStatus: Room['housekeepingStatus'];
  assignedTo?: string;
  notes?: string;
}

export const roomsService = {
  /**
   * Get all rooms
   */
  getAllRooms: async (filters?: {
    floor?: number;
    status?: Room['status'];
    type?: string;
  }): Promise<Room[]> => {
    return apiClient.get<Room[]>('/rooms', filters);
  },

  /**
   * Get room by number
   */
  getRoomByNumber: async (roomNumber: string): Promise<Room> => {
    return apiClient.get<Room>(`/rooms/${roomNumber}`);
  },

  /**
   * Update room status
   */
  updateRoomStatus: async (
    roomNumber: string,
    payload: UpdateRoomStatusPayload
  ): Promise<Room> => {
    return apiClient.patch<Room>(`/rooms/${roomNumber}/status`, payload);
  },

  /**
   * Update housekeeping status
   */
  updateHousekeepingStatus: async (
    roomNumber: string,
    payload: UpdateHousekeepingStatusPayload
  ): Promise<Room> => {
    return apiClient.patch<Room>(`/rooms/${roomNumber}/housekeeping`, payload);
  },

  /**
   * Get room history
   */
  getRoomHistory: async (
    roomNumber: string,
    startDate?: string,
    endDate?: string
  ): Promise<any[]> => {
    return apiClient.get(`/rooms/${roomNumber}/history`, {
      startDate,
      endDate,
    });
  },

  /**
   * Get room availability
   */
  getRoomAvailability: async (
    startDate: string,
    endDate: string,
    roomType?: string
  ): Promise<any> => {
    return apiClient.get('/rooms/availability', {
      startDate,
      endDate,
      roomType,
    });
  },

  /**
   * Block room
   */
  blockRoom: async (
    roomNumber: string,
    startDate: string,
    endDate: string,
    reason: string
  ): Promise<any> => {
    return apiClient.post(`/rooms/${roomNumber}/block`, {
      startDate,
      endDate,
      reason,
    });
  },

  /**
   * Unblock room
   */
  unblockRoom: async (roomNumber: string): Promise<Room> => {
    return apiClient.post(`/rooms/${roomNumber}/unblock`);
  },
};
