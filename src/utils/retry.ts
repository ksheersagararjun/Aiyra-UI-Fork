/**
 * Retry Logic Utilities
 * Implements exponential backoff and retry mechanisms
 */

import { RetryConfig } from '../types/safety';

/**
 * Default retry configuration
 */
export const DEFAULT_RETRY_CONFIG: RetryConfig = {
  maxRetries: 5,
  initialDelayMs: 1000, // 1 second
  maxDelayMs: 300000, // 5 minutes
  backoffMultiplier: 2,
};

/**
 * Calculate exponential backoff delay
 */
export function calculateBackoffDelay(
  retryCount: number,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): number {
  const delay = config.initialDelayMs * Math.pow(config.backoffMultiplier, retryCount);
  return Math.min(delay, config.maxDelayMs);
}

/**
 * Calculate next retry time
 */
export function calculateNextRetryTime(
  retryCount: number,
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Date {
  const delay = calculateBackoffDelay(retryCount, config);
  return new Date(Date.now() + delay);
}

/**
 * Check if a job should be retried
 */
export function shouldRetry(
  retryCount: number,
  maxRetries: number = DEFAULT_RETRY_CONFIG.maxRetries
): boolean {
  return retryCount < maxRetries;
}

/**
 * Check if it's time to retry a job
 */
export function isTimeToRetry(nextRetryAt: Date | null): boolean {
  if (!nextRetryAt) return true;
  return new Date() >= nextRetryAt;
}

/**
 * Get retry status message
 */
export function getRetryStatusMessage(retryCount: number, maxRetries: number): string {
  if (retryCount === 0) {
    return 'Not attempted yet';
  } else if (retryCount >= maxRetries) {
    return `Failed after ${retryCount} attempts`;
  } else {
    return `Retry ${retryCount} of ${maxRetries}`;
  }
}

/**
 * Format retry delay for display
 */
export function formatRetryDelay(delayMs: number): string {
  if (delayMs < 1000) {
    return `${delayMs}ms`;
  } else if (delayMs < 60000) {
    return `${Math.round(delayMs / 1000)}s`;
  } else {
    return `${Math.round(delayMs / 60000)}min`;
  }
}

/**
 * Get retry schedule (all retry times for a job)
 */
export function getRetrySchedule(
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): Array<{ attempt: number; delay: number; formattedDelay: string }> {
  const schedule = [];
  
  for (let i = 0; i < config.maxRetries; i++) {
    const delay = calculateBackoffDelay(i, config);
    schedule.push({
      attempt: i + 1,
      delay,
      formattedDelay: formatRetryDelay(delay),
    });
  }
  
  return schedule;
}

/**
 * Exponential backoff with jitter (randomization to prevent thundering herd)
 */
export function calculateBackoffWithJitter(
  retryCount: number,
  config: RetryConfig = DEFAULT_RETRY_CONFIG,
  jitterFactor: number = 0.1
): number {
  const baseDelay = calculateBackoffDelay(retryCount, config);
  const jitter = baseDelay * jitterFactor * Math.random();
  
  return Math.min(baseDelay + jitter, config.maxDelayMs);
}

/**
 * Calculate total max time for all retries
 */
export function calculateTotalRetryTime(
  config: RetryConfig = DEFAULT_RETRY_CONFIG
): number {
  let totalTime = 0;
  
  for (let i = 0; i < config.maxRetries; i++) {
    totalTime += calculateBackoffDelay(i, config);
  }
  
  return totalTime;
}

/**
 * Check if retry window has expired
 */
export function isRetryWindowExpired(
  createdAt: Date,
  maxWindowMs: number = 86400000 // 24 hours default
): boolean {
  const elapsed = Date.now() - createdAt.getTime();
  return elapsed > maxWindowMs;
}

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  config: RetryConfig = DEFAULT_RETRY_CONFIG,
  onRetry?: (attempt: number, error: Error) => void
): Promise<T> {
  let lastError: Error = new Error('Unknown error');
  
  for (let attempt = 0; attempt <= config.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
      
      if (attempt < config.maxRetries) {
        const delay = calculateBackoffDelay(attempt, config);
        
        if (onRetry) {
          onRetry(attempt + 1, lastError);
        }
        
        await sleep(delay);
      }
    }
  }
  
  throw lastError;
}

/**
 * Sleep helper function
 */
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Get retry progress percentage
 */
export function getRetryProgress(retryCount: number, maxRetries: number): number {
  return Math.min((retryCount / maxRetries) * 100, 100);
}

/**
 * Determine retry urgency level
 */
export function getRetryUrgency(
  retryCount: number,
  maxRetries: number
): 'low' | 'medium' | 'high' | 'critical' {
  const percentage = (retryCount / maxRetries) * 100;
  
  if (percentage < 25) return 'low';
  if (percentage < 50) return 'medium';
  if (percentage < 75) return 'high';
  return 'critical';
}
