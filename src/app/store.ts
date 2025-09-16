// src\app\store.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer, { initFromStorage } from '../features/auth/authSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  // (optional) add middleware here
});

// Hydrate auth state from localStorage (token, decoded claims)
store.dispatch(initFromStorage());

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;