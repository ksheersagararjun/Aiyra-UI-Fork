import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Reservation {
  id: string;
  guestName: string;
  guestEmail?: string;
  guestPhone?: string;
  roomNumber: string;
  roomType: string;
  checkIn: string;
  checkOut: string;
  status: 'pending' | 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  numberOfGuests: number;
  specialRequests?: string;
  totalAmount: number;
  source: string;
  createdAt: string;
}

interface ReservationsState {
  reservations: Reservation[];
}

const initialState: ReservationsState = {
  reservations: [],
};

const reservationsSlice = createSlice({
  name: 'reservations',
  initialState,
  reducers: {
    addReservation: (state, action: PayloadAction<Reservation>) => {
      state.reservations.push(action.payload);
    },
    updateReservation: (state, action: PayloadAction<{ id: string; updates: Partial<Reservation> }>) => {
      const index = state.reservations.findIndex(r => r.id === action.payload.id);
      if (index !== -1) {
        state.reservations[index] = { ...state.reservations[index], ...action.payload.updates };
      }
    },
    cancelReservation: (state, action: PayloadAction<string>) => {
      const reservation = state.reservations.find(r => r.id === action.payload);
      if (reservation) {
        reservation.status = 'cancelled';
      }
    },
    confirmReservation: (state, action: PayloadAction<string>) => {
      const reservation = state.reservations.find(r => r.id === action.payload);
      if (reservation) {
        reservation.status = 'confirmed';
      }
    },
    checkInReservation: (state, action: PayloadAction<string>) => {
      const reservation = state.reservations.find(r => r.id === action.payload);
      if (reservation) {
        reservation.status = 'checked-in';
      }
    },
    checkOutReservation: (state, action: PayloadAction<string>) => {
      const reservation = state.reservations.find(r => r.id === action.payload);
      if (reservation) {
        reservation.status = 'checked-out';
      }
    },
    removeReservation: (state, action: PayloadAction<string>) => {
      state.reservations = state.reservations.filter(r => r.id !== action.payload);
    },
  },
});

export const {
  addReservation,
  updateReservation,
  cancelReservation,
  confirmReservation,
  checkInReservation,
  checkOutReservation,
  removeReservation,
} = reservationsSlice.actions;

export default reservationsSlice.reducer;
