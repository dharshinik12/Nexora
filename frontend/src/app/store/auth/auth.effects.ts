import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, exhaustMap, catchError, tap } from 'rxjs/operators';
import { ApiService } from '../../core/services/api.service';
import { StorageService } from '../../core/services/storage.service';
import { NotificationService } from '../../core/services/notification.service';
import * as AuthActions from './auth.actions';

@Injectable()
export class AuthEffects {

    private actions$ = inject(Actions);
    private apiService = inject(ApiService);
    private storageService = inject(StorageService);
    private notificationService = inject(NotificationService);
    private router = inject(Router);

    login$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.login),
            exhaustMap(({ request }) =>
                this.apiService.login(request).pipe(
                    map((response) =>
                        AuthActions.loginSuccess({
                            user: response.user,
                            token: response.accessToken,
                            refreshToken: response.refreshToken,
                        })
                    ),
                    catchError((error) =>
                        of(AuthActions.loginFailure({
                            error: error.error?.message || 'Login failed. Please try again.',
                        }))
                    )
                )
            )
        )
    );

    register$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.register),
            exhaustMap(({ request }) =>
                this.apiService.register(request).pipe(
                    map((response) =>
                        AuthActions.registerSuccess({
                            user: response.user,
                            token: response.accessToken,
                            refreshToken: response.refreshToken,
                        })
                    ),
                    catchError((error) =>
                        of(AuthActions.registerFailure({
                            error: error.error?.message || 'Registration failed. Please try again.',
                        }))
                    )
                )
            )
        )
    );

    loginSuccess$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.loginSuccess, AuthActions.registerSuccess),
            tap(({ user, token, refreshToken }) => {
                this.storageService.setToken(token);
                if (refreshToken) this.storageService.setRefreshToken(refreshToken);
                this.storageService.setUser(user);
                this.notificationService.showSuccess(`Welcome back, ${user.name}!`);
                this.router.navigate(['/dashboard']);
            })
        ),
        { dispatch: false }
    );

    loginFailure$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.loginFailure, AuthActions.registerFailure),
            tap(({ error }) => {
                this.notificationService.showError(error);
            })
        ),
        { dispatch: false }
    );

    logout$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.logout),
            tap(() => {
                this.storageService.clear();
                this.router.navigate(['/auth/login']);
                this.notificationService.showInfo('You have been logged out.');
            })
        ),
        { dispatch: false }
    );

    loadUserFromStorage$ = createEffect(() =>
        this.actions$.pipe(
            ofType(AuthActions.loadUserFromStorage),
            map(() => {
                const token = this.storageService.getToken();
                const user = this.storageService.getUser();
                if (token && user) {
                    return AuthActions.loadUserFromStorageSuccess({ user, token });
                }
                return AuthActions.logout();
            })
        )
    );
}
