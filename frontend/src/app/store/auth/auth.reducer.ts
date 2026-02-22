import { createReducer, on } from '@ngrx/store';
import { User } from '../../core/models';
import * as AuthActions from './auth.actions';

export interface AuthState {
    user: User | null;
    token: string | null;
    refreshToken: string | null;
    loading: boolean;
    error: string | null;
}

export const initialAuthState: AuthState = {
    user: null,
    token: null,
    refreshToken: null,
    loading: false,
    error: null,
};

export const authReducer = createReducer(
    initialAuthState,

    on(AuthActions.login, AuthActions.register, (state) => ({
        ...state, loading: true, error: null,
    })),

    on(AuthActions.loginSuccess, AuthActions.registerSuccess, (state, { user, token, refreshToken }) => ({
        ...state, user, token, refreshToken, loading: false, error: null,
    })),

    on(AuthActions.loginFailure, AuthActions.registerFailure, (state, { error }) => ({
        ...state, loading: false, error,
    })),

    on(AuthActions.logout, () => ({ ...initialAuthState })),

    on(AuthActions.loadUserFromStorageSuccess, (state, { user, token }) => ({
        ...state, user, token, loading: false,
    })),

    on(AuthActions.clearAuthError, (state) => ({
        ...state, error: null,
    })),
);
