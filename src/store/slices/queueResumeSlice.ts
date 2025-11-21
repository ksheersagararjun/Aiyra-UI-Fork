/**
 * Queue-and-Resume Mode Redux Slice
 * Manages vendor health monitoring and paused jobs for when vendors are down
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  VendorHealth,
  VendorStatus,
  PausedJob,
  QueueResumeConfig,
  QueueResumeStats,
} from '../../types/safety';

interface QueueResumeState {
  vendors: VendorHealth[];
  pausedJobs: PausedJob[];
  config: QueueResumeConfig;
  stats: QueueResumeStats;
}

const initialState: QueueResumeState = {
  vendors: [],
  pausedJobs: [],
  config: {
    enabled: true,
    healthCheckIntervalMs: 60000, // 1 minute
    resumeDelayMs: 30000, // 30 seconds after recovery
    maxPausedJobs: 1000,
    alertOnPause: true,
  },
  stats: {
    pausedJobs: 0,
    resumedJobs: 0,
    failedResumes: 0,
    vendorsDown: 0,
    lastHealthCheckAt: null,
  },
};

const queueResumeSlice = createSlice({
  name: 'queueResume',
  initialState,
  reducers: {
    // Add or update vendor health
    updateVendorHealth: (state, action: PayloadAction<VendorHealth>) => {
      const index = state.vendors.findIndex((v) => v.vendorId === action.payload.vendorId);

      const oldStatus = index !== -1 ? state.vendors[index].status : null;
      const newStatus = action.payload.status;

      if (index !== -1) {
        state.vendors[index] = action.payload;
      } else {
        state.vendors.push(action.payload);
      }

      // Update vendor down count
      if (oldStatus !== 'down' && newStatus === 'down') {
        state.stats.vendorsDown += 1;
      } else if (oldStatus === 'down' && newStatus !== 'down') {
        state.stats.vendorsDown = Math.max(0, state.stats.vendorsDown - 1);
      }

      state.stats.lastHealthCheckAt = new Date();
    },

    // Perform health check on a vendor
    checkVendorHealth: (
      state,
      action: PayloadAction<{
        vendorId: string;
        vendorName: string;
        isHealthy: boolean;
        responseTimeMs?: number;
        errorMessage?: string;
      }>
    ) => {
      const { vendorId, vendorName, isHealthy, responseTimeMs, errorMessage } = action.payload;

      const vendor = state.vendors.find((v) => v.vendorId === vendorId);
      const now = new Date();

      let status: VendorStatus = 'unknown';
      let consecutiveFailures = vendor?.consecutiveFailures || 0;

      if (isHealthy) {
        status = 'online';
        consecutiveFailures = 0;
      } else {
        consecutiveFailures += 1;
        status = consecutiveFailures >= 3 ? 'down' : 'degraded';
      }

      const nextCheckAt = new Date(now.getTime() + state.config.healthCheckIntervalMs);

      const updatedVendor: VendorHealth = {
        vendorId,
        vendorName,
        status,
        lastCheckAt: now,
        lastSuccessAt: isHealthy ? now : vendor?.lastSuccessAt || null,
        consecutiveFailures,
        responseTimeMs: responseTimeMs || null,
        errorMessage: isHealthy ? undefined : errorMessage,
        nextCheckAt,
      };

      const index = state.vendors.findIndex((v) => v.vendorId === vendorId);
      if (index !== -1) {
        const oldStatus = state.vendors[index].status;
        state.vendors[index] = updatedVendor;

        // Update down count
        if (oldStatus !== 'down' && status === 'down') {
          state.stats.vendorsDown += 1;
        } else if (oldStatus === 'down' && status !== 'down') {
          state.stats.vendorsDown = Math.max(0, state.stats.vendorsDown - 1);
        }
      } else {
        state.vendors.push(updatedVendor);
        if (status === 'down') {
          state.stats.vendorsDown += 1;
        }
      }

      state.stats.lastHealthCheckAt = now;
    },

    // Pause a job due to vendor being down
    pauseJob: (
      state,
      action: PayloadAction<{
        job: any; // ChannelSyncJob
        pauseReason: PausedJob['pauseReason'];
        vendorId?: string;
      }>
    ) => {
      const { job, pauseReason, vendorId } = action.payload;

      // Check max paused jobs
      if (state.pausedJobs.length >= state.config.maxPausedJobs) {
        return; // Don't pause more jobs
      }

      const pausedJob: PausedJob = {
        ...job,
        pauseReason,
        pausedAt: new Date(),
        vendorId,
        status: 'retrying', // Mark as retrying instead of pending
      };

      state.pausedJobs.push(pausedJob);
      state.stats.pausedJobs += 1;
    },

    // Resume paused jobs for a vendor
    resumeJobsForVendor: (state, action: PayloadAction<string>) => {
      const vendorId = action.payload;
      const jobsToResume = state.pausedJobs.filter((j) => j.vendorId === vendorId);

      // Set resume time with delay
      const resumeAt = new Date(Date.now() + state.config.resumeDelayMs);

      jobsToResume.forEach((job) => {
        job.resumeAt = resumeAt;
        job.status = 'pending';
      });

      // Remove from paused jobs
      state.pausedJobs = state.pausedJobs.filter((j) => j.vendorId !== vendorId);

      state.stats.pausedJobs = Math.max(0, state.stats.pausedJobs - jobsToResume.length);
      state.stats.resumedJobs += jobsToResume.length;
    },

    // Resume all paused jobs
    resumeAllJobs: (state) => {
      const resumedCount = state.pausedJobs.length;

      state.pausedJobs.forEach((job) => {
        job.resumeAt = new Date(Date.now() + state.config.resumeDelayMs);
        job.status = 'pending';
      });

      state.pausedJobs = [];
      state.stats.pausedJobs = 0;
      state.stats.resumedJobs += resumedCount;
    },

    // Remove a paused job
    removePausedJob: (state, action: PayloadAction<string>) => {
      const jobId = action.payload;
      state.pausedJobs = state.pausedJobs.filter((j) => j.id !== jobId);
      state.stats.pausedJobs = Math.max(0, state.stats.pausedJobs - 1);
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<QueueResumeConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clear all paused jobs
    clearPausedJobs: (state) => {
      state.pausedJobs = [];
      state.stats.pausedJobs = 0;
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      // Sample vendors
      state.vendors = [
        {
          vendorId: 'booking_com',
          vendorName: 'Booking.com Channel Manager',
          status: 'online',
          lastCheckAt: now,
          lastSuccessAt: now,
          consecutiveFailures: 0,
          responseTimeMs: 245,
          nextCheckAt: new Date(now.getTime() + 60000),
        },
        {
          vendorId: 'expedia',
          vendorName: 'Expedia Partner Central',
          status: 'degraded',
          lastCheckAt: new Date(now.getTime() - 30000),
          lastSuccessAt: new Date(now.getTime() - 120000),
          consecutiveFailures: 1,
          responseTimeMs: 1850,
          errorMessage: 'Slow response time',
          nextCheckAt: new Date(now.getTime() + 30000),
        },
        {
          vendorId: 'airbnb',
          vendorName: 'Airbnb API',
          status: 'down',
          lastCheckAt: new Date(now.getTime() - 60000),
          lastSuccessAt: new Date(now.getTime() - 3600000),
          consecutiveFailures: 5,
          responseTimeMs: null,
          errorMessage: 'Connection timeout - API unreachable',
          nextCheckAt: new Date(now.getTime() + 60000),
        },
      ];

      // Sample paused jobs
      state.pausedJobs = [
        {
          id: 'paused_job_1',
          hotelId: 'prop-001',
          payload: { roomType: 'Deluxe', inventory: 3, date: '2025-10-26' },
          targetApi: 'ota_airbnb',
          status: 'retrying',
          retryCount: 2,
          maxRetries: 5,
          lastAttemptAt: new Date(now.getTime() - 60000),
          nextRetryAt: new Date(now.getTime() + 120000),
          createdAt: new Date(now.getTime() - 300000),
          updatedAt: new Date(now.getTime() - 60000),
          pauseReason: 'vendor_down',
          pausedAt: new Date(now.getTime() - 60000),
          vendorId: 'airbnb',
          errorMessage: 'Airbnb API is down',
        },
        {
          id: 'paused_job_2',
          hotelId: 'prop-001',
          payload: { roomType: 'Suite', rate: 450, date: '2025-10-27' },
          targetApi: 'ota_airbnb',
          status: 'retrying',
          retryCount: 3,
          maxRetries: 5,
          lastAttemptAt: new Date(now.getTime() - 90000),
          nextRetryAt: new Date(now.getTime() + 150000),
          createdAt: new Date(now.getTime() - 450000),
          updatedAt: new Date(now.getTime() - 90000),
          pauseReason: 'vendor_down',
          pausedAt: new Date(now.getTime() - 90000),
          vendorId: 'airbnb',
        },
      ];

      state.stats = {
        pausedJobs: 2,
        resumedJobs: 12,
        failedResumes: 1,
        vendorsDown: 1,
        lastHealthCheckAt: now,
      };
    },
  },
});

export const {
  updateVendorHealth,
  checkVendorHealth,
  pauseJob,
  resumeJobsForVendor,
  resumeAllJobs,
  removePausedJob,
  updateConfig,
  clearPausedJobs,
  initializeSampleData,
} = queueResumeSlice.actions;

export default queueResumeSlice.reducer;
