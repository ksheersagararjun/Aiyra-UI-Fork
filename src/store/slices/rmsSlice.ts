/**
 * RMS (Revenue Management System) Redux Slice
 * Manages guardrails and reason strings for ML-based pricing
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  RMSGuardrails,
  RMSRecommendation,
  RMSFactor,
  RMSConfig,
  RMSStats,
} from '../../types/safety';

interface RMSState {
  guardrails: RMSGuardrails[];
  recommendations: RMSRecommendation[];
  config: RMSConfig;
  stats: RMSStats;
}

const initialState: RMSState = {
  guardrails: [],
  recommendations: [],
  config: {
    enabled: true,
    autoApply: false,
    confidenceThreshold: 0.75,
    requireApproval: true,
    notifyOnViolation: true,
    explainabilityRequired: true,
  },
  stats: {
    totalRecommendations: 0,
    appliedRecommendations: 0,
    rejectedRecommendations: 0,
    guardrailViolations: 0,
    averageConfidence: 0,
    lastRecommendationAt: null,
  },
};

const rmsSlice = createSlice({
  name: 'rms',
  initialState,
  reducers: {
    // Set guardrails for a room type
    setGuardrails: (state, action: PayloadAction<RMSGuardrails>) => {
      const index = state.guardrails.findIndex(
        (g) => g.hotelId === action.payload.hotelId && g.roomType === action.payload.roomType
      );

      if (index !== -1) {
        state.guardrails[index] = action.payload;
      } else {
        state.guardrails.push(action.payload);
      }
    },

    // Add RMS recommendation
    addRecommendation: (
      state,
      action: PayloadAction<{
        hotelId: string;
        roomType: string;
        date: Date;
        currentPrice: number;
        recommendedPrice: number;
        reason: string;
        factors: RMSFactor[];
        modelConfidence: number;
      }>
    ) => {
      const {
        hotelId,
        roomType,
        date,
        currentPrice,
        recommendedPrice,
        reason,
        factors,
        modelConfidence,
      } = action.payload;

      // Find guardrails for this room type
      const guardrail = state.guardrails.find(
        (g) => g.hotelId === hotelId && g.roomType === roomType
      );

      let violatedGuardrail = false;
      let blockedReason: string | undefined;

      // Check guardrails
      if (guardrail) {
        // Check min/max price
        if (recommendedPrice < guardrail.minPrice) {
          violatedGuardrail = true;
          blockedReason = `Below minimum price $${guardrail.minPrice}`;
        } else if (recommendedPrice > guardrail.maxPrice) {
          violatedGuardrail = true;
          blockedReason = `Above maximum price $${guardrail.maxPrice}`;
        }

        // Check percentage change
        const percentageChange = Math.abs((recommendedPrice - currentPrice) / currentPrice) * 100;
        if (percentageChange > guardrail.maxPercentageChange) {
          violatedGuardrail = true;
          blockedReason = `Exceeds max percentage change (${guardrail.maxPercentageChange}%)`;
        }

        // Check blackout dates
        const isBlackout = guardrail.blackoutDates.some(
          (blackoutDate) => blackoutDate.toDateString() === date.toDateString()
        );

        if (isBlackout) {
          violatedGuardrail = true;
          blockedReason = 'Blackout date - RMS changes not allowed';
        }
      }

      const recommendation: RMSRecommendation = {
        id: `rms_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        hotelId,
        roomType,
        date,
        currentPrice,
        recommendedPrice,
        reason,
        factors,
        modelConfidence,
        violatedGuardrail,
        blockedReason,
        createdAt: new Date(),
        wasApplied: false,
      };

      state.recommendations.unshift(recommendation);
      state.stats.totalRecommendations += 1;
      state.stats.lastRecommendationAt = new Date();

      if (violatedGuardrail) {
        state.stats.guardrailViolations += 1;
      }

      // Update average confidence
      state.stats.averageConfidence =
        (state.stats.averageConfidence * (state.stats.totalRecommendations - 1) +
          modelConfidence) /
        state.stats.totalRecommendations;
    },

    // Apply recommendation
    applyRecommendation: (
      state,
      action: PayloadAction<{
        recommendationId: string;
        appliedBy: string;
      }>
    ) => {
      const { recommendationId, appliedBy } = action.payload;
      const recommendation = state.recommendations.find((r) => r.id === recommendationId);

      if (recommendation && !recommendation.violatedGuardrail) {
        recommendation.wasApplied = true;
        recommendation.appliedAt = new Date();
        recommendation.appliedBy = appliedBy;
        state.stats.appliedRecommendations += 1;
      }
    },

    // Reject recommendation
    rejectRecommendation: (state, action: PayloadAction<string>) => {
      const recommendationId = action.payload;
      const recommendation = state.recommendations.find((r) => r.id === recommendationId);

      if (recommendation) {
        state.stats.rejectedRecommendations += 1;
      }
    },

    // Update configuration
    updateConfig: (state, action: PayloadAction<Partial<RMSConfig>>) => {
      state.config = { ...state.config, ...action.payload };
    },

    // Clear old recommendations
    clearOldRecommendations: (state, action: PayloadAction<number>) => {
      const daysToKeep = action.payload;
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

      state.recommendations = state.recommendations.filter(
        (r) => r.createdAt.getTime() > cutoffDate.getTime()
      );
    },

    // Initialize with sample data
    initializeSampleData: (state) => {
      const now = new Date();
      const tomorrow = new Date(now.getTime() + 86400000);

      // Sample guardrails
      state.guardrails = [
        {
          hotelId: 'prop-001',
          roomType: 'Deluxe',
          minPrice: 120,
          maxPrice: 350,
          maxPercentageChange: 15,
          blackoutDates: [],
          updatedAt: now,
          updatedBy: 'admin@bluebird.com',
        },
        {
          hotelId: 'prop-001',
          roomType: 'Suite',
          minPrice: 200,
          maxPrice: 600,
          maxPercentageChange: 20,
          blackoutDates: [new Date('2025-12-25'), new Date('2025-12-31')],
          updatedAt: now,
          updatedBy: 'admin@bluebird.com',
        },
      ];

      // Sample recommendations
      state.recommendations = [
        {
          id: 'rms_1',
          hotelId: 'prop-001',
          roomType: 'Deluxe',
          date: tomorrow,
          currentPrice: 250,
          recommendedPrice: 285,
          reason: 'High occupancy (87%) + competitor avg $290',
          factors: [
            { name: 'Occupancy Rate', value: 87, weight: 0.4, impact: 'increase' },
            { name: 'Competitor Avg', value: 290, weight: 0.3, impact: 'increase' },
            { name: 'Day of Week', value: 'Friday', weight: 0.2, impact: 'increase' },
            { name: 'Historical Performance', value: 'Good', weight: 0.1, impact: 'neutral' },
          ],
          modelConfidence: 0.85,
          violatedGuardrail: false,
          createdAt: new Date(now.getTime() - 1800000),
          wasApplied: true,
          appliedAt: new Date(now.getTime() - 1200000),
          appliedBy: 'manager@bluebird.com',
        },
        {
          id: 'rms_2',
          hotelId: 'prop-001',
          roomType: 'Suite',
          date: tomorrow,
          currentPrice: 450,
          recommendedPrice: 650,
          reason: 'Holiday surge + high demand',
          factors: [
            { name: 'Holiday Event', value: 'New Years', weight: 0.5, impact: 'increase' },
            { name: 'Demand Index', value: 9.2, weight: 0.3, impact: 'increase' },
            { name: 'Availability', value: 'Low (2 rooms)', weight: 0.2, impact: 'increase' },
          ],
          modelConfidence: 0.92,
          violatedGuardrail: true,
          blockedReason: 'Above maximum price $600',
          createdAt: new Date(now.getTime() - 3600000),
          wasApplied: false,
        },
        {
          id: 'rms_3',
          hotelId: 'prop-001',
          roomType: 'Deluxe',
          date: new Date(tomorrow.getTime() + 86400000),
          currentPrice: 285,
          recommendedPrice: 265,
          reason: 'Low occupancy forecast (45%) + price sensitivity',
          factors: [
            { name: 'Occupancy Forecast', value: 45, weight: 0.4, impact: 'decrease' },
            { name: 'Competitor Avg', value: 260, weight: 0.3, impact: 'decrease' },
            { name: 'Cancellation Rate', value: 12, weight: 0.2, impact: 'decrease' },
            { name: 'Booking Pace', value: 'Slow', weight: 0.1, impact: 'decrease' },
          ],
          modelConfidence: 0.78,
          violatedGuardrail: false,
          createdAt: new Date(now.getTime() - 7200000),
          wasApplied: false,
        },
      ];

      state.stats = {
        totalRecommendations: 3,
        appliedRecommendations: 1,
        rejectedRecommendations: 0,
        guardrailViolations: 1,
        averageConfidence: 0.85,
        lastRecommendationAt: new Date(now.getTime() - 1800000),
      };
    },
  },
});

export const {
  setGuardrails,
  addRecommendation,
  applyRecommendation,
  rejectRecommendation,
  updateConfig,
  clearOldRecommendations,
  initializeSampleData,
} = rmsSlice.actions;

export default rmsSlice.reducer;
