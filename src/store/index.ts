import { configureStore } from '@reduxjs/toolkit';
import layoutReducer from './slices/layoutSlice';
import menuReducer from './slices/menuSlice';
import dashboardReducer from './slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    layout: layoutReducer,
    menu: menuReducer,
    dashboard: dashboardReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;