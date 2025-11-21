import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface RateCard {
  channel: string;
  rate: number;
  lastUpdated: string;
  syncStatus: 'synced' | 'syncing' | 'error';
}

export interface RoomTypeRates {
  roomType: string;
  baseRate: number;
  rates: RateCard[];
}

export interface RateUpdate {
  id: string;
  roomType: string;
  channel: string;
  oldRate: number;
  newRate: number;
  updatedBy: string;
  timestamp: string;
  syncedToOTA: boolean;
}

interface RatesState {
  roomTypeRates: RoomTypeRates[];
  recentUpdates: RateUpdate[];
}

const initialState: RatesState = {
  roomTypeRates: [
    {
      roomType: 'Standard Room',
      baseRate: 150,
      rates: [
        { channel: 'Walk-in', rate: 150, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Direct', rate: 145, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Booking.com', rate: 160, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Expedia', rate: 158, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Hotels.com', rate: 155, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Airbnb', rate: 162, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
      ],
    },
    {
      roomType: 'Deluxe Suite',
      baseRate: 250,
      rates: [
        { channel: 'Walk-in', rate: 250, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Direct', rate: 240, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Booking.com', rate: 265, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Expedia', rate: 262, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Hotels.com', rate: 258, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
        { channel: 'Airbnb', rate: 270, lastUpdated: new Date().toISOString(), syncStatus: 'synced' },
      ],
    },
  ],
  recentUpdates: [],
};

const ratesSlice = createSlice({
  name: 'rates',
  initialState,
  reducers: {
    updateRate: (state, action: PayloadAction<{ roomType: string; channel: string; newRate: number; updatedBy: string }>) => {
      const roomTypeRates = state.roomTypeRates.find(r => r.roomType === action.payload.roomType);
      if (roomTypeRates) {
        const rateCard = roomTypeRates.rates.find(r => r.channel === action.payload.channel);
        if (rateCard) {
          const oldRate = rateCard.rate;
          rateCard.rate = action.payload.newRate;
          rateCard.lastUpdated = new Date().toISOString();
          rateCard.syncStatus = 'syncing';
          
          // Add to recent updates
          state.recentUpdates.unshift({
            id: `update-${Date.now()}`,
            roomType: action.payload.roomType,
            channel: action.payload.channel,
            oldRate,
            newRate: action.payload.newRate,
            updatedBy: action.payload.updatedBy,
            timestamp: new Date().toISOString(),
            syncedToOTA: false,
          });
          
          // Keep only last 20 updates
          if (state.recentUpdates.length > 20) {
            state.recentUpdates = state.recentUpdates.slice(0, 20);
          }
          
          // Simulate sync completion
          setTimeout(() => {
            rateCard.syncStatus = 'synced';
          }, 1000);
        }
      }
    },
    bulkUpdateRates: (state, action: PayloadAction<{ roomType: string; newRate: number; updatedBy: string }>) => {
      const roomTypeRates = state.roomTypeRates.find(r => r.roomType === action.payload.roomType);
      if (roomTypeRates) {
        roomTypeRates.rates.forEach(rateCard => {
          const oldRate = rateCard.rate;
          rateCard.rate = action.payload.newRate;
          rateCard.lastUpdated = new Date().toISOString();
          rateCard.syncStatus = 'syncing';
          
          state.recentUpdates.unshift({
            id: `update-${Date.now()}-${rateCard.channel}`,
            roomType: action.payload.roomType,
            channel: rateCard.channel,
            oldRate,
            newRate: action.payload.newRate,
            updatedBy: action.payload.updatedBy,
            timestamp: new Date().toISOString(),
            syncedToOTA: false,
          });
        });
        
        if (state.recentUpdates.length > 20) {
          state.recentUpdates = state.recentUpdates.slice(0, 20);
        }
      }
    },
    markRateSynced: (state, action: PayloadAction<{ roomType: string; channel: string }>) => {
      const roomTypeRates = state.roomTypeRates.find(r => r.roomType === action.payload.roomType);
      if (roomTypeRates) {
        const rateCard = roomTypeRates.rates.find(r => r.channel === action.payload.channel);
        if (rateCard) {
          rateCard.syncStatus = 'synced';
        }
      }
    },
    markRateSyncError: (state, action: PayloadAction<{ roomType: string; channel: string }>) => {
      const roomTypeRates = state.roomTypeRates.find(r => r.roomType === action.payload.roomType);
      if (roomTypeRates) {
        const rateCard = roomTypeRates.rates.find(r => r.channel === action.payload.channel);
        if (rateCard) {
          rateCard.syncStatus = 'error';
        }
      }
    },
  },
});

export const {
  updateRate,
  bulkUpdateRates,
  markRateSynced,
  markRateSyncError,
} = ratesSlice.actions;

export default ratesSlice.reducer;
