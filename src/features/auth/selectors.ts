import type { RootState } from '../../app/store';

export const selectAuth = (s: RootState) => s.auth;
export const selectIsAuthenticated = (s: RootState) => s.auth.status === 'authenticated';
export const selectPermissions = (s: RootState) => s.auth.permissions;
export const selectUser = (s: RootState) => s.auth.user;
export const selectToken = (s: RootState) => s.auth.token;