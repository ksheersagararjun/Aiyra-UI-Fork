import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface HousekeepingTask {
  id: string;
  roomNumber: string;
  status: 'dirty' | 'in-progress' | 'clean' | 'inspected';
  priority: 'high' | 'medium' | 'low';
  assignedTo?: string;
  estimatedTime?: number;
  actualTime?: number;
  notes?: string;
  createdAt: string;
  completedAt?: string;
}

export interface MaintenanceRequest {
  id: string;
  roomNumber: string;
  issueType: string;
  priority: 'urgent' | 'high' | 'medium' | 'low';
  status: 'reported' | 'in-progress' | 'resolved' | 'verified';
  description: string;
  assignedTo?: string;
  cost?: number;
  reportedBy: string;
  reportedAt: string;
  resolvedAt?: string;
}

interface HousekeepingState {
  tasks: HousekeepingTask[];
  maintenanceRequests: MaintenanceRequest[];
}

const initialState: HousekeepingState = {
  tasks: [],
  maintenanceRequests: [],
};

const housekeepingSlice = createSlice({
  name: 'housekeeping',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<HousekeepingTask>) => {
      state.tasks.push(action.payload);
    },
    updateTaskStatus: (state, action: PayloadAction<{ id: string; status: HousekeepingTask['status'] }>) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.status = action.payload.status;
        if (action.payload.status === 'clean' || action.payload.status === 'inspected') {
          task.completedAt = new Date().toISOString();
        }
      }
    },
    assignTask: (state, action: PayloadAction<{ id: string; assignedTo: string }>) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) {
        task.assignedTo = action.payload.assignedTo;
      }
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    addMaintenanceRequest: (state, action: PayloadAction<MaintenanceRequest>) => {
      state.maintenanceRequests.push(action.payload);
    },
    updateMaintenanceStatus: (state, action: PayloadAction<{ id: string; status: MaintenanceRequest['status'] }>) => {
      const request = state.maintenanceRequests.find(r => r.id === action.payload.id);
      if (request) {
        request.status = action.payload.status;
        if (action.payload.status === 'resolved' || action.payload.status === 'verified') {
          request.resolvedAt = new Date().toISOString();
        }
      }
    },
    assignMaintenance: (state, action: PayloadAction<{ id: string; assignedTo: string }>) => {
      const request = state.maintenanceRequests.find(r => r.id === action.payload.id);
      if (request) {
        request.assignedTo = action.payload.assignedTo;
      }
    },
  },
});

export const {
  addTask,
  updateTaskStatus,
  assignTask,
  removeTask,
  addMaintenanceRequest,
  updateMaintenanceStatus,
  assignMaintenance,
} = housekeepingSlice.actions;

export default housekeepingSlice.reducer;
