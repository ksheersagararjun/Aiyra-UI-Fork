/**
 * Sync Queue Redux Slice
 * Manages Channel Manager sync queue and retry logic
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ChannelSyncJob,
  SyncStatus,
  SyncTargetAPI,
  SyncQueueStats,
  RetryConfig,
} from '../../types/safety';
import { DEFAULT_RETRY_CONFIG, calculateNextRetryTime } from '../../utils/retry';

interface SyncQueueState {
  jobs: ChannelSyncJob[];
  stats: SyncQueueStats;
  config: RetryConfig;
  isWorkerRunning: boolean;
  lastWorkerRun: Date | null;
  jobsReadyForRetry?: ChannelSyncJob[];
}

const initialState: SyncQueueState = {
  jobs: [],
  stats: {
    total: 0,
    pending: 0,
    sent: 0,
    success: 0,
    failed: 0,
    retrying: 0,
  },
  config: DEFAULT_RETRY_CONFIG,
  isWorkerRunning: false,
  lastWorkerRun: null,
};

const syncQueueSlice = createSlice({
  name: 'syncQueue',
  initialState,
  reducers: {
    // Add a new sync job to the queue
    addSyncJob: (
      state,
      action: PayloadAction<{
        hotelId: string;
        payload: Record<string, any>;
        targetApi: SyncTargetAPI;
      }>
    ) => {
      const { hotelId, payload, targetApi } = action.payload;
      
      const newJob: ChannelSyncJob = {
        id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        payload,
        targetApi,
        status: 'pending',
        retryCount: 0,
        maxRetries: state.config.maxRetries,
        lastAttemptAt: null,
        nextRetryAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      state.jobs.unshift(newJob);
      state.stats.total += 1;
      state.stats.pending += 1;
    },

    // Update job status
    updateJobStatus: (
      state,
      action: PayloadAction<{
        jobId: string;
        status: SyncStatus;
        errorMessage?: string;
        responseData?: Record<string, any>;
      }>
    ) => {
      const { jobId, status, errorMessage, responseData } = action.payload;
      const job = state.jobs.find((j) => j.id === jobId);
      
      if (job) {
        const oldStatus = job.status;
        job.status = status;
        job.updatedAt = new Date();
        job.lastAttemptAt = new Date();
        
        if (errorMessage) {
          job.errorMessage = errorMessage;
        }
        
        if (responseData) {
          job.responseData = responseData;
        }
        
        // Update stats
        if (oldStatus !== status) {
          state.stats[oldStatus] = Math.max(0, state.stats[oldStatus] - 1);
          state.stats[status] += 1;
        }
      }
    },

    // Mark job for retry
    scheduleRetry: (state, action: PayloadAction<string>) => {
      const jobId = action.payload;
      const job = state.jobs.find((j) => j.id === jobId);
      
      if (job) {
        job.retryCount += 1;
        job.status = 'retrying';
        job.nextRetryAt = calculateNextRetryTime(job.retryCount, state.config);
        job.updatedAt = new Date();
        
        // Update stats
        state.stats.retrying += 1;
        if (job.retryCount === 1) {
          state.stats.failed = Math.max(0, state.stats.failed - 1);
        }
      }
    },

    // Mark job as success
    markJobSuccess: (
      state,
      action: PayloadAction<{
        jobId: string;
        responseData?: Record<string, any>;
      }>
    ) => {
      const { jobId, responseData } = action.payload;
      const job = state.jobs.find((j) => j.id === jobId);
      
      if (job) {
        const oldStatus = job.status;
        job.status = 'success';
        job.updatedAt = new Date();
        job.lastAttemptAt = new Date();
        
        if (responseData) {
          job.responseData = responseData;
        }
        
        // Update stats
        state.stats[oldStatus] = Math.max(0, state.stats[oldStatus] - 1);
        state.stats.success += 1;
      }
    },

    // Mark job as permanently failed
    markJobFailed: (
      state,
      action: PayloadAction<{
        jobId: string;
        errorMessage: string;
      }>
    ) => {
      const { jobId, errorMessage } = action.payload;
      const job = state.jobs.find((j) => j.id === jobId);
      
      if (job) {
        const oldStatus = job.status;
        job.status = 'failed';
        job.errorMessage = errorMessage;
        job.updatedAt = new Date();
        job.lastAttemptAt = new Date();
        
        // Update stats
        state.stats[oldStatus] = Math.max(0, state.stats[oldStatus] - 1);
        state.stats.failed += 1;
      }
    },

    // Remove job from queue
    removeJob: (state, action: PayloadAction<string>) => {
      const jobId = action.payload;
      const jobIndex = state.jobs.findIndex((j) => j.id === jobId);
      
      if (jobIndex !== -1) {
        const job = state.jobs[jobIndex];
        state.stats[job.status] = Math.max(0, state.stats[job.status] - 1);
        state.stats.total = Math.max(0, state.stats.total - 1);
        state.jobs.splice(jobIndex, 1);
      }
    },

    // Clear all successful jobs
    clearSuccessfulJobs: (state) => {
      const successJobs = state.jobs.filter((j) => j.status === 'success');
      state.jobs = state.jobs.filter((j) => j.status !== 'success');
      state.stats.success = 0;
      state.stats.total = Math.max(0, state.stats.total - successJobs.length);
    },

    // Clear all failed jobs
    clearFailedJobs: (state) => {
      const failedJobs = state.jobs.filter((j) => j.status === 'failed');
      state.jobs = state.jobs.filter((j) => j.status !== 'failed');
      state.stats.failed = 0;
      state.stats.total = Math.max(0, state.stats.total - failedJobs.length);
    },

    // Clear all jobs
    clearAllJobs: (state) => {
      state.jobs = [];
      state.stats = {
        total: 0,
        pending: 0,
        sent: 0,
        success: 0,
        failed: 0,
        retrying: 0,
      };
    },

    // Update retry configuration
    updateRetryConfig: (state, action: PayloadAction<Partial<RetryConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Set worker status
    setWorkerRunning: (state, action: PayloadAction<boolean>) => {
      state.isWorkerRunning = action.payload;
      if (action.payload) {
        state.lastWorkerRun = new Date();
      }
    },

    // Retry all failed jobs
    retryAllFailed: (state) => {
      state.jobs.forEach((job) => {
        if (job.status === 'failed') {
          job.status = 'pending';
          job.retryCount = 0;
          job.nextRetryAt = null;
          job.errorMessage = undefined;
          job.updatedAt = new Date();
          
          state.stats.failed = Math.max(0, state.stats.failed - 1);
          state.stats.pending += 1;
        }
      });
    },

    // Get jobs ready for retry
    getJobsReadyForRetry: (state) => {
      const now = new Date();
      state.jobsReadyForRetry = state.jobs.filter(
        (job) =>
          (job.status === 'pending' ||
            (job.status === 'retrying' && job.nextRetryAt && job.nextRetryAt <= now)) &&
          job.retryCount < job.maxRetries
      );
    },

    // Initialize with sample data (for demo)
    initializeSampleData: (state) => {
      const sampleJobs: ChannelSyncJob[] = [
        {
          id: 'job_sample_1',
          hotelId: 'prop-001',
          payload: { roomType: 'Deluxe', rate: 285, date: '2025-10-25' },
          targetApi: 'channel_manager_rates',
          status: 'success',
          retryCount: 0,
          maxRetries: 5,
          lastAttemptAt: new Date(Date.now() - 300000),
          nextRetryAt: null,
          createdAt: new Date(Date.now() - 600000),
          updatedAt: new Date(Date.now() - 300000),
        },
        {
          id: 'job_sample_2',
          hotelId: 'prop-001',
          payload: { roomType: 'Suite', inventory: 5, date: '2025-10-25' },
          targetApi: 'channel_manager_inventory',
          status: 'retrying',
          retryCount: 2,
          maxRetries: 5,
          lastAttemptAt: new Date(Date.now() - 120000),
          nextRetryAt: new Date(Date.now() + 60000),
          createdAt: new Date(Date.now() - 300000),
          updatedAt: new Date(Date.now() - 120000),
          errorMessage: 'Connection timeout',
        },
        {
          id: 'job_sample_3',
          hotelId: 'prop-001',
          payload: { minStay: 2, maxStay: 7, date: '2025-10-26' },
          targetApi: 'channel_manager_restrictions',
          status: 'pending',
          retryCount: 0,
          maxRetries: 5,
          lastAttemptAt: null,
          nextRetryAt: null,
          createdAt: new Date(Date.now() - 60000),
          updatedAt: new Date(Date.now() - 60000),
        },
      ];

      state.jobs = sampleJobs;
      state.stats = {
        total: 3,
        pending: 1,
        sent: 0,
        success: 1,
        failed: 0,
        retrying: 1,
      };
    },
  },
});

export const {
  addSyncJob,
  updateJobStatus,
  scheduleRetry,
  markJobSuccess,
  markJobFailed,
  removeJob,
  clearSuccessfulJobs,
  clearFailedJobs,
  clearAllJobs,
  updateRetryConfig,
  setWorkerRunning,
  retryAllFailed,
  initializeSampleData,
} = syncQueueSlice.actions;

export default syncQueueSlice.reducer;
