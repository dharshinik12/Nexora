import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { authReducer } from './store/auth/auth.reducer';
import { employeeReducer } from './store/employee/employee.reducer';
import { dashboardReducer } from './store/dashboard/dashboard.reducer';
import { AuthEffects } from './store/auth/auth.effects';
import { EmployeeEffects } from './store/employee/employee.effects';
import { DashboardEffects } from './store/dashboard/dashboard.effects';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    provideStore({
      auth: authReducer,
      employee: employeeReducer,
      dashboard: dashboardReducer,
    }),
    provideEffects([AuthEffects, EmployeeEffects, DashboardEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
    }),
  ],
};
