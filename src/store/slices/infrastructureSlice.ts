/**
 * Infrastructure Redux Slice
 * Manages Backups, PITR, and Blue/Green Deployments
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  BackupRecord,
  PITRSnapshot,
  RestoreOperation,
  DeploymentStatus,
  DeploymentEnvironment,
  DeploymentConfig,
  InfrastructureStats,
} from '../../types/safety';

interface InfrastructureState {
  backups: BackupRecord[];
  pitrSnapshots: PITRSnapshot[];
  restoreOperations: RestoreOperation[];
  deployments: DeploymentStatus[];
  config: DeploymentConfig;
  stats: InfrastructureStats;
}

const initialState: InfrastructureState = {
  backups: [],
  pitrSnapshots: [],
  restoreOperations: [],
  deployments: [],
  config: {
    autoBackupBeforeDeploy: true,
    canaryPercentage: 10,
    healthCheckIntervalMs: 30000,
    rollbackOnErrorThreshold: 5, // 5% error rate
    allowManualSwitch: true,
  },
  stats: {
    totalBackups: 0,
    successfulBackups: 0,
    failedBackups: 0,
    totalStorageUsedGB: 0,
    lastBackupAt: null,
    pitrEnabled: true,
    activeEnvironment: 'blue',
    lastDeploymentAt: null,
  },
};

const infrastructureSlice = createSlice({
  name: 'infrastructure',
  initialState,
  reducers: {
    // Add backup record
    addBackup: (
      state,
      action: PayloadAction<{
        backupType: BackupRecord['backupType'];
        sizeBytes: number;
        location: string;
        retentionDays: number;
        hotelIds?: string[];
      }>
    ) => {
      const { backupType, sizeBytes, location, retentionDays, hotelIds } = action.payload;

      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + retentionDays);

      const backup: BackupRecord = {
        id: `backup_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        backupType,
        status: 'in_progress',
        startedAt: new Date(),
        sizeBytes,
        location,
        retentionDays,
        expiresAt,
        encryptionEnabled: true,
        hotelIds,
      };

      state.backups.unshift(backup);
      state.stats.totalBackups += 1;
    },

    // Update backup status
    updateBackupStatus: (
      state,
      action: PayloadAction<{
        backupId: string;
        status: BackupRecord['status'];
        errorMessage?: string;
      }>
    ) => {
      const { backupId, status, errorMessage } = action.payload;
      const backup = state.backups.find((b) => b.id === backupId);

      if (backup) {
        backup.status = status;
        backup.completedAt = new Date();
        backup.errorMessage = errorMessage;

        if (status === 'completed') {
          state.stats.successfulBackups += 1;
          state.stats.lastBackupAt = new Date();
          state.stats.totalStorageUsedGB += backup.sizeBytes / (1024 * 1024 * 1024);
        } else if (status === 'failed') {
          state.stats.failedBackups += 1;
        }
      }
    },

    // Add PITR snapshot
    addPITRSnapshot: (
      state,
      action: PayloadAction<{
        walPosition: string;
        description: string;
        sizeBytes: number;
      }>
    ) => {
      const snapshot: PITRSnapshot = {
        id: `pitr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date(),
        canRestoreTo: true,
        ...action.payload,
      };

      state.pitrSnapshots.unshift(snapshot);
    },

    // Create restore operation
    createRestoreOperation: (
      state,
      action: PayloadAction<{
        backupId?: string;
        pitrTimestamp?: Date;
        requestedBy: string;
        targetEnvironment: RestoreOperation['targetEnvironment'];
        affectedTables: string[];
      }>
    ) => {
      const restore: RestoreOperation = {
        id: `restore_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        status: 'pending',
        requestedAt: new Date(),
        recordsRestored: 0,
        ...action.payload,
      };

      state.restoreOperations.unshift(restore);
    },

    // Update restore operation
    updateRestoreOperation: (
      state,
      action: PayloadAction<{
        restoreId: string;
        status: RestoreOperation['status'];
        recordsRestored?: number;
        errorMessage?: string;
      }>
    ) => {
      const { restoreId, status, recordsRestored, errorMessage } = action.payload;
      const restore = state.restoreOperations.find((r) => r.id === restoreId);

      if (restore) {
        restore.status = status;
        restore.completedAt = new Date();
        if (recordsRestored !== undefined) restore.recordsRestored = recordsRestored;
        if (errorMessage) restore.errorMessage = errorMessage;
      }
    },

    // Add deployment
    addDeployment: (
      state,
      action: PayloadAction<{
        environment: DeploymentEnvironment;
        version: string;
        deployedBy: string;
      }>
    ) => {
      const { environment, version, deployedBy } = action.payload;

      const deployment: DeploymentStatus = {
        id: `deploy_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        environment,
        version,
        isActive: false,
        trafficPercentage: 0,
        deployedAt: new Date(),
        deployedBy,
        healthStatus: 'healthy',
        lastHealthCheck: new Date(),
        errorRate: 0,
        responseTimeMs: 0,
      };

      state.deployments.unshift(deployment);
      state.stats.lastDeploymentAt = new Date();
    },

    // Switch traffic between blue/green
    switchTraffic: (
      state,
      action: PayloadAction<{
        fromEnvironment: DeploymentEnvironment;
        toEnvironment: DeploymentEnvironment;
        percentage: number;
      }>
    ) => {
      const { fromEnvironment, toEnvironment, percentage } = action.payload;

      // Find deployments
      const fromDeploy = state.deployments.find(
        (d) => d.environment === fromEnvironment && d.isActive
      );
      const toDeploy = state.deployments.find((d) => d.environment === toEnvironment);

      if (fromDeploy && toDeploy) {
        fromDeploy.trafficPercentage = 100 - percentage;
        toDeploy.trafficPercentage = percentage;
        toDeploy.isActive = true;

        if (percentage === 100) {
          fromDeploy.isActive = false;
          state.stats.activeEnvironment = toEnvironment;
        }
      }
    },

    // Update deployment health
    updateDeploymentHealth: (
      state,
      action: PayloadAction<{
        deploymentId: string;
        healthStatus: DeploymentStatus['healthStatus'];
        errorRate: number;
        responseTimeMs: number;
      }>
    ) => {
      const { deploymentId, healthStatus, errorRate, responseTimeMs } = action.payload;
      const deployment = state.deployments.find((d) => d.id === deploymentId);

      if (deployment) {
        deployment.healthStatus = healthStatus;
        deployment.errorRate = errorRate;
        deployment.responseTimeMs = responseTimeMs;
        deployment.lastHealthCheck = new Date();

        // Auto-rollback if error rate exceeds threshold
        if (
          errorRate > state.config.rollbackOnErrorThreshold &&
          deployment.isActive &&
          deployment.trafficPercentage > 0
        ) {
          // Trigger rollback
          deployment.trafficPercentage = 0;
          deployment.isActive = false;

          // Restore other environment
          const otherEnv = deployment.environment === 'blue' ? 'green' : 'blue';
          const otherDeploy = state.deployments.find((d) => d.environment === otherEnv);

          if (otherDeploy) {
            otherDeploy.trafficPercentage = 100;
            otherDeploy.isActive = true;
            state.stats.activeEnvironment = otherEnv;
          }
        }
      }
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<DeploymentConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clean up old backups
    cleanupExpiredBackups: (state) => {
      const now = new Date();

      state.backups = state.backups.filter((backup) => {
        if (now > backup.expiresAt) {
          // Remove expired backup
          state.stats.totalStorageUsedGB -= backup.sizeBytes / (1024 * 1024 * 1024);
          return false;
        }
        return true;
      });
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();

      // Sample backups
      state.backups = [
        {
          id: 'backup_1',
          backupType: 'full',
          status: 'completed',
          startedAt: new Date(now.getTime() - 86400000),
          completedAt: new Date(now.getTime() - 86000000),
          sizeBytes: 2.5 * 1024 * 1024 * 1024, // 2.5 GB
          location: 's3://aiyra-backups/prod/2025-10-24-full.bak',
          retentionDays: 30,
          expiresAt: new Date(now.getTime() + 29 * 86400000),
          encryptionEnabled: true,
        },
        {
          id: 'backup_2',
          backupType: 'incremental',
          status: 'completed',
          startedAt: new Date(now.getTime() - 3600000),
          completedAt: new Date(now.getTime() - 3300000),
          sizeBytes: 150 * 1024 * 1024, // 150 MB
          location: 's3://aiyra-backups/prod/2025-10-25-incremental.bak',
          retentionDays: 7,
          expiresAt: new Date(now.getTime() + 6 * 86400000),
          encryptionEnabled: true,
        },
      ];

      // Sample PITR snapshots
      state.pitrSnapshots = [
        {
          id: 'pitr_1',
          timestamp: new Date(now.getTime() - 1800000),
          walPosition: '0/3000060',
          description: 'Before rate update batch',
          sizeBytes: 50 * 1024 * 1024,
          canRestoreTo: true,
        },
        {
          id: 'pitr_2',
          timestamp: new Date(now.getTime() - 7200000),
          walPosition: '0/2000040',
          description: 'Before bulk booking import',
          sizeBytes: 45 * 1024 * 1024,
          canRestoreTo: true,
        },
      ];

      // Sample deployments
      state.deployments = [
        {
          id: 'deploy_blue_1',
          environment: 'blue',
          version: 'v1.2.5',
          isActive: true,
          trafficPercentage: 100,
          deployedAt: new Date(now.getTime() - 3 * 86400000),
          deployedBy: 'admin@bluebird.com',
          healthStatus: 'healthy',
          lastHealthCheck: new Date(now.getTime() - 30000),
          errorRate: 0.2,
          responseTimeMs: 145,
        },
        {
          id: 'deploy_green_1',
          environment: 'green',
          version: 'v1.3.0-rc1',
          isActive: false,
          trafficPercentage: 0,
          deployedAt: new Date(now.getTime() - 3600000),
          deployedBy: 'admin@bluebird.com',
          healthStatus: 'healthy',
          lastHealthCheck: new Date(now.getTime() - 60000),
          errorRate: 0.1,
          responseTimeMs: 132,
        },
      ];

      state.stats = {
        totalBackups: 2,
        successfulBackups: 2,
        failedBackups: 0,
        totalStorageUsedGB: 2.65,
        lastBackupAt: new Date(now.getTime() - 3300000),
        pitrEnabled: true,
        activeEnvironment: 'blue',
        lastDeploymentAt: new Date(now.getTime() - 3600000),
      };
    },
  },
});

export const {
  addBackup,
  updateBackupStatus,
  addPITRSnapshot,
  createRestoreOperation,
  updateRestoreOperation,
  addDeployment,
  switchTraffic,
  updateDeploymentHealth,
  updateConfig,
  cleanupExpiredBackups,
  initializeSampleData,
} = infrastructureSlice.actions;

export default infrastructureSlice.reducer;
