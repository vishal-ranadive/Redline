// src\features\auth\authSlice.ts

import { createAsyncThunk, createSlice,  } from '@reduxjs/toolkit';
import type { AuthState, Credentials, LoginResponse } from './types';

import { isExpired, parseJwt, type JwtPayload } from '../../utils/jwt';
import { apiLogin } from '../../services/apiClient';

const STORAGE_KEY = 'auth_token';

const initialState: AuthState = {
  token: null,
  permissions: [],
  user: null,
  status: 'idle',
};

export const login = createAsyncThunk<LoginResponse, Credentials>(
  'auth/login',
  async (creds, { rejectWithValue }) => {
    try {
      // Replace with your real backend call
      const res = await apiLogin(creds);
      return res;
    } catch (e: any) {
      return rejectWithValue(e?.message ?? 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    initFromStorage(state) {
      const token = localStorage.getItem(STORAGE_KEY);
      if (!token) return;

      const payload = parseJwt<JwtPayload>(token);
      if (!payload || isExpired(payload.exp)) {
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      state.token = token;
      state.permissions = Array.isArray(payload.permissions) ? payload.permissions : [];
      state.user = {
        id: payload.sub,
        name: (payload as any).name,
        email: (payload as any).email,
      };
      state.status = 'authenticated';
    },
    logout(state) {
      state.token = null;
      state.permissions = [];
      state.user = null;
      state.status = 'idle';
      localStorage.removeItem(STORAGE_KEY);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(login.fulfilled, (state, action) => {
        const token = action.payload.accessToken;
        const payload = parseJwt<JwtPayload>(token);

        if (!payload || isExpired(payload.exp)) {
          state.status = 'error';
          state.error = 'Invalid or expired token';
          return;
        }

        state.token = token;
        state.permissions = Array.isArray(payload.permissions) ? payload.permissions : [];
        state.user = {
          id: payload.sub,
          name: (payload as any).name,
          email: (payload as any).email,
        };
        state.status = 'authenticated';
        localStorage.setItem(STORAGE_KEY, token);
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'error';
        state.error = (action.payload as string) ?? 'Login failed';
      });
  },
});

export const { initFromStorage, logout } = authSlice.actions;
export default authSlice.reducer;