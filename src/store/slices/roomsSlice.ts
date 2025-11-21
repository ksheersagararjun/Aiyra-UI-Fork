import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Room {
  id: string;
  number: string;
  type: string;
  floor: number;
  status: 'available' | 'occupied' | 'maintenance' | 'dirty';
  housekeepingStatus: 'clean' | 'dirty' | 'in-progress' | 'inspected';
  currentGuest?: string;
  rate?: number;
}

interface RoomsState {
  rooms: Room[];
}

const initialState: RoomsState = {
  rooms: Array.from({ length: 50 }, (_, i) => ({
    id: `room-${i + 1}`,
    number: `${Math.floor(i / 10) + 1}0${(i % 10) + 1}`,
    type: i % 3 === 0 ? 'Deluxe Suite' : i % 3 === 1 ? 'Standard Room' : 'Premium Room',
    floor: Math.floor(i / 10) + 1,
    status: 'available' as const,
    housekeepingStatus: 'clean' as const,
    rate: i % 3 === 0 ? 250 : i % 3 === 1 ? 150 : 200,
  })),
};

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    updateRoomStatus: (state, action: PayloadAction<{ roomNumber: string; status: Room['status'] }>) => {
      const room = state.rooms.find(r => r.number === action.payload.roomNumber);
      if (room) {
        room.status = action.payload.status;
      }
    },
    updateHousekeepingStatus: (state, action: PayloadAction<{ roomNumber: string; status: Room['housekeepingStatus'] }>) => {
      const room = state.rooms.find(r => r.number === action.payload.roomNumber);
      if (room) {
        room.housekeepingStatus = action.payload.status;
        if (action.payload.status === 'clean') {
          room.status = 'available';
        }
      }
    },
    assignGuestToRoom: (state, action: PayloadAction<{ roomNumber: string; guestId: string }>) => {
      const room = state.rooms.find(r => r.number === action.payload.roomNumber);
      if (room) {
        room.currentGuest = action.payload.guestId;
        room.status = 'occupied';
      }
    },
    clearRoomGuest: (state, action: PayloadAction<string>) => {
      const room = state.rooms.find(r => r.number === action.payload);
      if (room) {
        room.currentGuest = undefined;
        room.status = 'dirty';
        room.housekeepingStatus = 'dirty';
      }
    },
    updateRoomRate: (state, action: PayloadAction<{ roomNumber: string; rate: number }>) => {
      const room = state.rooms.find(r => r.number === action.payload.roomNumber);
      if (room) {
        room.rate = action.payload.rate;
      }
    },
    addRoom: (state, action: PayloadAction<Room>) => {
      state.rooms.push(action.payload);
    },
    removeRoom: (state, action: PayloadAction<string>) => {
      state.rooms = state.rooms.filter(r => r.id !== action.payload);
    },
  },
});

export const {
  updateRoomStatus,
  updateHousekeepingStatus,
  assignGuestToRoom,
  clearRoomGuest,
  updateRoomRate,
  addRoom,
  removeRoom,
} = roomsSlice.actions;

export default roomsSlice.reducer;
