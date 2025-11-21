import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState } from './index';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
// Keep dispatch untyped here to avoid referencing all slice state types in build output
export const useAppDispatch = () => useDispatch();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
