import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  module: string;
  details: string;
  ipAddress?: string;
}

interface AuditState {
  logs: AuditLog[];
}

const initialState: AuditState = {
  logs: [],
};

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {
    addAuditLog: (state, action: PayloadAction<Omit<AuditLog, 'id' | 'timestamp'>>) => {
      const log: AuditLog = {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      state.logs.unshift(log);
      
      // Keep only last 1000 logs in memory
      if (state.logs.length > 1000) {
        state.logs = state.logs.slice(0, 1000);
      }
    },
    clearAuditLogs: (state) => {
      state.logs = [];
    },
  },
});

export const {
  addAuditLog,
  clearAuditLogs,
} = auditSlice.actions;

export default auditSlice.reducer;
