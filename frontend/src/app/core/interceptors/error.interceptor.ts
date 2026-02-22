import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { StorageService } from '../services/storage.service';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
    const router = inject(Router);
    const storageService = inject(StorageService);
    const notificationService = inject(NotificationService);

    return next(req).pipe(
        catchError((error) => {
            if (error.status === 401 && !req.url.includes('/auth/')) {
                storageService.clear();
                router.navigate(['/auth/login']);
                notificationService.showError('Session expired. Please login again.');
            } else if (error.status === 403) {
                notificationService.showError('Access denied. Insufficient permissions.');
            } else if (error.status >= 500) {
                notificationService.showError('Server error. Please try again later.');
            }
            return throwError(() => error);
        })
    );
};
