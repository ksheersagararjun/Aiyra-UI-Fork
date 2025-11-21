/**
 * useAuth Hook
 * Provides easy access to authentication state and methods
 */

import { useSimpleAuth } from '../utils/SimpleAuthContext';

export const useAuth = () => {
  return useSimpleAuth();
};

export default useAuth;
