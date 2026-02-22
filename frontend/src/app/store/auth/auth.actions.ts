import { createAction, props } from '@ngrx/store';
import { LoginRequest, RegisterRequest, User } from '../../core/models';

// Login
export const login = createAction('[Auth] Login', props<{ request: LoginRequest }>());
export const loginSuccess = createAction('[Auth] Login Success', props<{ user: User; token: string; refreshToken: string }>());
export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

// Register
export const register = createAction('[Auth] Register', props<{ request: RegisterRequest }>());
export const registerSuccess = createAction('[Auth] Register Success', props<{ user: User; token: string; refreshToken: string }>());
export const registerFailure = createAction('[Auth] Register Failure', props<{ error: string }>());

// Logout
export const logout = createAction('[Auth] Logout');

// Load from storage
export const loadUserFromStorage = createAction('[Auth] Load User From Storage');
export const loadUserFromStorageSuccess = createAction('[Auth] Load User From Storage Success', props<{ user: User; token: string }>());

// Clear error
export const clearAuthError = createAction('[Auth] Clear Error');
