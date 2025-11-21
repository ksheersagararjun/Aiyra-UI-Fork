/**
 * Rates Service
 * API service for rate management operations
 */

import { apiClient } from './api/client';
import type { RoomTypeRates, RateUpdate } from '../store/slices/ratesSlice';

export interface UpdateRatePayload {
  roomType: string;
  channel: string;
  newRate: number;
  updatedBy: string;
  effectiveDate?: string;
}

export interface BulkUpdateRatePayload {
  roomType: string;
  channels: string[];
  newRate: number;
  updatedBy: string;
}

export const ratesService = {
  /**
   * Get all room type rates
   */
  getAllRates: async (): Promise<RoomTypeRates[]> => {
    return apiClient.get<RoomTypeRates[]>('/rates');
  },

  /**
   * Get rates for specific room type
   */
  getRatesByRoomType: async (roomType: string): Promise<RoomTypeRates> => {
    return apiClient.get<RoomTypeRates>(`/rates/${roomType}`);
  },

  /**
   * Update rate for specific channel
   */
  updateRate: async (payload: UpdateRatePayload): Promise<RoomTypeRates> => {
    return apiClient.patch<RoomTypeRates>('/rates', payload);
  },

  /**
   * Bulk update rates across multiple channels
   */
  bulkUpdateRates: async (
    payload: BulkUpdateRatePayload
  ): Promise<RoomTypeRates> => {
    return apiClient.post<RoomTypeRates>('/rates/bulk-update', payload);
  },

  /**
   * Get recent rate updates
   */
  getRecentUpdates: async (limit = 20): Promise<RateUpdate[]> => {
    return apiClient.get<RateUpdate[]>('/rates/recent-updates', { limit });
  },

  /**
   * Sync rates to OTA channels
   */
  syncToOTA: async (roomType: string, channel: string): Promise<void> => {
    return apiClient.post('/rates/sync-ota', { roomType, channel });
  },

  /**
   * Get rate history
   */
  getRateHistory: async (
    roomType: string,
    channel: string,
    startDate?: string,
    endDate?: string
  ): Promise<any[]> => {
    return apiClient.get(`/rates/${roomType}/${channel}/history`, {
      startDate,
      endDate,
    });
  },
};
