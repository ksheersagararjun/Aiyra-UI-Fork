import { Middleware } from '@reduxjs/toolkit';

/**
 * Custom Redux Middleware for Logging
 * Logs: Previous State → Action → Next State
 */
export const loggerMiddleware: Middleware = (store) => (next) => (action) => {
  // Get state before action
  const prevState = store.getState();
  const a: any = action as any;
  
  console.group(`🔄 Action: ${a?.type}`);
  console.log('📋 Previous State:', prevState);
  console.log('⚡ Action Payload:', a?.payload);
  
  // Execute the action
  const result = next(action as any);
  
  // Get state after action
  const nextState = store.getState();
  console.log('✅ Next State:', nextState);
  console.groupEnd();
  
  return result;
};
