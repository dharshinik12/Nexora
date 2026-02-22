import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
    id: number;
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
    private counter = 0;
    private notificationsSubject = new Subject<Notification>();
    notifications$ = this.notificationsSubject.asObservable();

    showSuccess(message: string): void {
        this.show(message, 'success');
    }

    showError(message: string): void {
        this.show(message, 'error');
    }

    showWarning(message: string): void {
        this.show(message, 'warning');
    }

    showInfo(message: string): void {
        this.show(message, 'info');
    }

    private show(message: string, type: 'success' | 'error' | 'warning' | 'info'): void {
        this.notificationsSubject.next({
            id: ++this.counter,
            message,
            type
        });
    }
}
