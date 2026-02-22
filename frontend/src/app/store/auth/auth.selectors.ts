import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

export const selectAuthState = createFeatureSelector<AuthState>('auth');
export const selectUser = createSelector(selectAuthState, (state) => state.user);
export const selectToken = createSelector(selectAuthState, (state) => state.token);
export const selectIsLoggedIn = createSelector(selectAuthState, (state) => !!state.token && !!state.user);
export const selectAuthLoading = createSelector(selectAuthState, (state) => state.loading);
export const selectAuthError = createSelector(selectAuthState, (state) => state.error);
export const selectUserRole = createSelector(selectUser, (user) => user?.role ?? null);
export const selectTenantId = createSelector(selectUser, (user) => user?.tenantId ?? null);
export const selectTenantName = createSelector(selectUser, (user) => user?.tenantName ?? null);
