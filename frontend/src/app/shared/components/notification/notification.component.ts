import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService, Notification } from '../../../core/services/notification.service';

@Component({
    selector: 'app-notification',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="toast-container">
      @for (notification of notifications; track notification.id) {
        <div class="toast"
             [ngClass]="{
               'toast-success': notification.type === 'success',
               'toast-error': notification.type === 'error',
               'toast-warning': notification.type === 'warning',
               'toast-info': notification.type === 'info'
             }">
          <span class="text-lg">
            {{ notification.type === 'success' ? '✓' : notification.type === 'error' ? '✕' : notification.type === 'warning' ? '⚠' : 'ℹ' }}
          </span>
          <span class="text-sm font-medium flex-1">{{ notification.message }}</span>
          <button (click)="dismiss(notification.id)" class="text-current opacity-50 hover:opacity-100 ml-2">✕</button>
        </div>
      }
    </div>
  `,
})
export class NotificationComponent {
    notifications: Notification[] = [];

    constructor(private notificationService: NotificationService) {
        this.notificationService.notifications$.subscribe((notification) => {
            this.notifications.push(notification);
            setTimeout(() => this.dismiss(notification.id), 5000);
        });
    }

    dismiss(id: number): void {
        this.notifications = this.notifications.filter((n) => n.id !== id);
    }
}
