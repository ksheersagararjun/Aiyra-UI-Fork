/**
 * Parity Checker + Auto-Fix Redux Slice
 * Ensures PMS and Channel Manager data are in sync
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  ParityMismatch,
  ParityCheckResult,
  ParityCheckerConfig,
  ParityCheckerStats,
  ParityCheckType,
} from '../../types/safety';

interface ParityCheckerState {
  mismatches: ParityMismatch[];
  checkResults: ParityCheckResult[];
  config: ParityCheckerConfig;
  stats: ParityCheckerStats;
  isChecking: boolean;
}

const initialState: ParityCheckerState = {
  mismatches: [],
  checkResults: [],
  config: {
    enabled: true,
    checkIntervalHours: 6,
    checkRangeDays: 30,
    autoFix: true,
    autoFixThreshold: 5, // Max $5 variance for auto-fix
    alertOnMismatch: true,
    checkTypes: ['rates', 'inventory', 'restrictions'],
  },
  stats: {
    totalChecks: 0,
    totalMismatches: 0,
    autoFixed: 0,
    manualFixed: 0,
    pendingFixes: 0,
    lastCheckAt: null,
    averageMismatchRate: 0,
  },
  isChecking: false,
};

const parityCheckerSlice = createSlice({
  name: 'parityChecker',
  initialState,
  reducers: {
    // Start parity check
    startParityCheck: (state) => {
      state.isChecking = true;
    },

    // Complete parity check
    completeParityCheck: (
      state,
      action: PayloadAction<{
        hotelId: string;
        checkType: ParityCheckType;
        startDate: Date;
        endDate: Date;
        totalChecked: number;
        mismatchesFound: number;
        autoFixed: number;
        duration: number;
      }>
    ) => {
      const {
        hotelId,
        checkType,
        startDate,
        endDate,
        totalChecked,
        mismatchesFound,
        autoFixed,
        duration,
      } = action.payload;

      const result: ParityCheckResult = {
        id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        checkType,
        startDate,
        endDate,
        totalChecked,
        mismatchesFound,
        autoFixed,
        manualFixRequired: mismatchesFound - autoFixed,
        checkedAt: new Date(),
        duration,
      };

      state.checkResults.unshift(result);
      state.stats.totalChecks += 1;
      state.stats.totalMismatches += mismatchesFound;
      state.stats.autoFixed += autoFixed;
      state.stats.lastCheckAt = new Date();
      state.isChecking = false;

      // Update average mismatch rate
      if (totalChecked > 0) {
        const newRate = (mismatchesFound / totalChecked) * 100;
        state.stats.averageMismatchRate =
          (state.stats.averageMismatchRate * (state.stats.totalChecks - 1) + newRate) /
          state.stats.totalChecks;
      }
    },

    // Add a mismatch
    addMismatch: (
      state,
      action: PayloadAction<{
        hotelId: string;
        checkType: ParityCheckType;
        date: Date;
        roomType: string;
        pmsValue: any;
        cmValue: any;
      }>
    ) => {
      const { hotelId, checkType, date, roomType, pmsValue, cmValue } = action.payload;

      // Calculate variance for rates
      let variance: number | null = null;
      let severity: 'low' | 'medium' | 'high' = 'low';

      if (checkType === 'rates' && typeof pmsValue === 'number' && typeof cmValue === 'number') {
        variance = Math.abs(pmsValue - cmValue);

        if (variance <= 5) {
          severity = 'low';
        } else if (variance <= 20) {
          severity = 'medium';
        } else {
          severity = 'high';
        }
      } else if (checkType === 'inventory') {
        variance = Math.abs((pmsValue || 0) - (cmValue || 0));
        severity = variance === 0 ? 'low' : variance <= 2 ? 'medium' : 'high';
      }

      const mismatch: ParityMismatch = {
        id: `mismatch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        checkType,
        date,
        roomType,
        pmsValue,
        cmValue,
        variance,
        severity,
        detectedAt: new Date(),
        isFixed: false,
      };

      // Check if auto-fix is enabled and variance is within threshold
      if (
        state.config.autoFix &&
        variance !== null &&
        variance <= state.config.autoFixThreshold
      ) {
        mismatch.isFixed = true;
        mismatch.fixedAt = new Date();
        mismatch.fixedBy = 'auto';
        mismatch.notes = `Auto-fixed: variance of ${variance} within threshold`;
        state.stats.autoFixed += 1;
      } else {
        state.stats.pendingFixes += 1;
      }

      state.mismatches.unshift(mismatch);
      state.stats.totalMismatches += 1;
    },

    // Manually fix a mismatch
    fixMismatch: (
      state,
      action: PayloadAction<{
        mismatchId: string;
        fixedBy: string;
        notes?: string;
      }>
    ) => {
      const { mismatchId, fixedBy, notes } = action.payload;
      const mismatch = state.mismatches.find((m) => m.id === mismatchId);

      if (mismatch && !mismatch.isFixed) {
        mismatch.isFixed = true;
        mismatch.fixedAt = new Date();
        mismatch.fixedBy = 'manual';
        mismatch.notes = notes || `Manually fixed by ${fixedBy}`;

        state.stats.manualFixed += 1;
        state.stats.pendingFixes = Math.max(0, state.stats.pendingFixes - 1);
      }
    },

    // Auto-fix all eligible mismatches
    autoFixEligible: (state) => {
      let fixedCount = 0;

      state.mismatches.forEach((mismatch) => {
        if (
          !mismatch.isFixed &&
          mismatch.variance !== null &&
          mismatch.variance <= state.config.autoFixThreshold
        ) {
          mismatch.isFixed = true;
          mismatch.fixedAt = new Date();
          mismatch.fixedBy = 'auto';
          mismatch.notes = `Auto-fixed: variance of ${mismatch.variance} within threshold`;
          fixedCount += 1;
        }
      });

      state.stats.autoFixed += fixedCount;
      state.stats.pendingFixes = Math.max(0, state.stats.pendingFixes - fixedCount);
    },

    // Clear fixed mismatches
    clearFixedMismatches: (state) => {
      state.mismatches = state.mismatches.filter((m) => !m.isFixed);
    },

    // Clear old check results
    clearOldResults: (state, action: PayloadAction<number>) => {
      const daysToKeep = action.payload;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      state.checkResults = state.checkResults.filter(
        (r) => r.checkedAt.getTime() > cutoffDate.getTime()
      );
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<ParityCheckerConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Run parity check (simulated)
    runParityCheck: (
      state,
      action: PayloadAction<{
        hotelId: string;
        checkType: ParityCheckType;
        pmsData: Array<{ date: Date; roomType: string; value: number | string | boolean }>;
        cmData: Array<{ date: Date; roomType: string; value: number | string | boolean }>;
      }>
    ) => {
      const { hotelId, checkType, pmsData, cmData } = action.payload;

      state.isChecking = true;

      let mismatchCount = 0;
      let autoFixCount = 0;

      // Compare data
      pmsData.forEach((pmsItem) => {
        const cmItem = cmData.find(
          (cm) =>
            cm.date.toString() === pmsItem.date.toString() &&
            cm.roomType === pmsItem.roomType
        );

        if (cmItem && pmsItem.value !== cmItem.value) {
          // Found mismatch
          const variance =
            typeof pmsItem.value === 'number' && typeof cmItem.value === 'number'
              ? Math.abs(pmsItem.value - cmItem.value)
              : null;

          const canAutoFix =
            variance !== null && variance <= state.config.autoFixThreshold && state.config.autoFix;

          const mismatch: ParityMismatch = {
            id: `mismatch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            hotelId,
            checkType,
            date: pmsItem.date,
            roomType: pmsItem.roomType,
            pmsValue: pmsItem.value,
            cmValue: cmItem.value,
            variance,
            severity: variance && variance <= 5 ? 'low' : variance && variance <= 20 ? 'medium' : 'high',
            detectedAt: new Date(),
            isFixed: canAutoFix,
            fixedAt: canAutoFix ? new Date() : undefined,
            fixedBy: canAutoFix ? 'auto' : undefined,
            notes: canAutoFix ? `Auto-fixed: variance ${variance}` : undefined,
          };

          state.mismatches.unshift(mismatch);
          mismatchCount += 1;

          if (canAutoFix) {
            autoFixCount += 1;
          } else {
            state.stats.pendingFixes += 1;
          }
        }
      });

      // Create check result
      const result: ParityCheckResult = {
        id: `check_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        checkType,
        startDate: pmsData[0]?.date || new Date(),
        endDate: pmsData[pmsData.length - 1]?.date || new Date(),
        totalChecked: pmsData.length,
        mismatchesFound: mismatchCount,
        autoFixed: autoFixCount,
        manualFixRequired: mismatchCount - autoFixCount,
        checkedAt: new Date(),
        duration: 1500, // Simulated
      };

      state.checkResults.unshift(result);
      state.stats.totalChecks += 1;
      state.stats.totalMismatches += mismatchCount;
      state.stats.autoFixed += autoFixCount;
      state.stats.lastCheckAt = new Date();
      state.isChecking = false;
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 86400000);

      // Sample mismatches
      state.mismatches = [
        {
          id: 'mismatch_1',
          hotelId: 'prop-001',
          checkType: 'rates',
          date: tomorrow,
          roomType: 'Deluxe',
          pmsValue: 285,
          cmValue: 290,
          variance: 5,
          severity: 'low',
          detectedAt: new Date(now.getTime() - 1800000),
          isFixed: true,
          fixedAt: new Date(now.getTime() - 1800000),
          fixedBy: 'auto',
          notes: 'Auto-fixed: variance of 5 within threshold',
        },
        {
          id: 'mismatch_2',
          hotelId: 'prop-001',
          checkType: 'inventory',
          date: tomorrow,
          roomType: 'Suite',
          pmsValue: 5,
          cmValue: 3,
          variance: 2,
          severity: 'medium',
          detectedAt: new Date(now.getTime() - 3600000),
          isFixed: false,
          notes: 'Inventory mismatch detected - requires manual review',
        },
        {
          id: 'mismatch_3',
          hotelId: 'prop-001',
          checkType: 'rates',
          date: new Date(tomorrow.getTime() + 86400000),
          roomType: 'Standard',
          pmsValue: 120,
          cmValue: 145,
          variance: 25,
          severity: 'high',
          detectedAt: new Date(now.getTime() - 7200000),
          isFixed: false,
          notes: 'Large rate variance - manual fix required',
        },
      ];

      // Sample check results
      state.checkResults = [
        {
          id: 'check_1',
          hotelId: 'prop-001',
          checkType: 'rates',
          startDate: tomorrow,
          endDate: new Date(tomorrow.getTime() + 30 * 86400000),
          totalChecked: 90, // 3 room types × 30 days
          mismatchesFound: 8,
          autoFixed: 5,
          manualFixRequired: 3,
          checkedAt: new Date(now.getTime() - 7200000),
          duration: 2350,
        },
        {
          id: 'check_2',
          hotelId: 'prop-001',
          checkType: 'inventory',
          startDate: tomorrow,
          endDate: new Date(tomorrow.getTime() + 30 * 86400000),
          totalChecked: 90,
          mismatchesFound: 3,
          autoFixed: 1,
          manualFixRequired: 2,
          checkedAt: new Date(now.getTime() - 3600000),
          duration: 1850,
        },
      ];

      state.stats = {
        totalChecks: 24,
        totalMismatches: 47,
        autoFixed: 32,
        manualFixed: 10,
        pendingFixes: 2,
        lastCheckAt: new Date(now.getTime() - 3600000),
        averageMismatchRate: 5.2,
      };
    },
  },
});

export const {
  startParityCheck,
  completeParityCheck,
  addMismatch,
  fixMismatch,
  autoFixEligible,
  clearFixedMismatches,
  clearOldResults,
  updateConfig,
  runParityCheck,
  initializeSampleData,
} = parityCheckerSlice.actions;

export default parityCheckerSlice.reducer;
