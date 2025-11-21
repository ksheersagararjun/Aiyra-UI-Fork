import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomNumber: string;
  checkIn: string;
  checkOut: string;
  address?: string;
  specialRequests?: string;
  status: 'checked-in' | 'checked-out' | 'reserved';
  totalAmount: number;
  paymentMethod?: string;
  finalRate?: number;
  appliedDiscounts?: string[];
}

interface GuestsState {
  guests: Guest[];
  checkedInGuests: Guest[];
}

const initialState: GuestsState = {
  guests: [],
  checkedInGuests: [],
};

const guestsSlice = createSlice({
  name: 'guests',
  initialState,
  reducers: {
    addGuest: (state, action: PayloadAction<Guest>) => {
      state.guests.push(action.payload);
      if (action.payload.status === 'checked-in') {
        state.checkedInGuests.push(action.payload);
      }
    },
    checkInGuest: (state, action: PayloadAction<Guest>) => {
      const guest = { ...action.payload, status: 'checked-in' as const };
      state.guests.push(guest);
      state.checkedInGuests.push(guest);
    },
    checkOutGuest: (state, action: PayloadAction<string>) => {
      const guestIndex = state.guests.findIndex(g => g.id === action.payload);
      if (guestIndex !== -1) {
        state.guests[guestIndex].status = 'checked-out';
      }
      state.checkedInGuests = state.checkedInGuests.filter(g => g.id !== action.payload);
    },
    updateGuest: (state, action: PayloadAction<{ id: string; updates: Partial<Guest> }>) => {
      const guestIndex = state.guests.findIndex(g => g.id === action.payload.id);
      if (guestIndex !== -1) {
        state.guests[guestIndex] = { ...state.guests[guestIndex], ...action.payload.updates };
      }
      const checkedInIndex = state.checkedInGuests.findIndex(g => g.id === action.payload.id);
      if (checkedInIndex !== -1) {
        state.checkedInGuests[checkedInIndex] = { ...state.checkedInGuests[checkedInIndex], ...action.payload.updates };
      }
    },
    removeGuest: (state, action: PayloadAction<string>) => {
      state.guests = state.guests.filter(g => g.id !== action.payload);
      state.checkedInGuests = state.checkedInGuests.filter(g => g.id !== action.payload);
    },
  },
});

export const {
  addGuest,
  checkInGuest,
  checkOutGuest,
  updateGuest,
  removeGuest,
} = guestsSlice.actions;

export default guestsSlice.reducer;
