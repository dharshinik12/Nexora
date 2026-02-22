import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { selectToken } from '../../../store/auth/auth.selectors';
import { logout } from '../../../store/auth/auth.actions';
import { Subscription, interval, filter, switchMap, take } from 'rxjs';

@Component({
    selector: 'app-session-timeout',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div *ngIf="showWarning" class="fixed bottom-4 right-4 z-50 bg-amber-50 border border-amber-200
                rounded-xl shadow-2xl p-4 max-w-sm animate-slide-up">
      <div class="flex items-start gap-3">
        <span class="text-2xl">⏳</span>
        <div class="flex-1">
          <h4 class="text-sm font-semibold text-amber-900">Session Expiring</h4>
          <p class="text-xs text-amber-700 mt-1">
            Your session will expire in {{ remainingMinutes }} minute{{ remainingMinutes !== 1 ? 's' : '' }}.
            Please save your work.
          </p>
          <div class="flex gap-2 mt-3">
            <button (click)="refreshSession()" class="px-3 py-1 bg-amber-600 text-white text-xs rounded-md
                           hover:bg-amber-700 transition-colors font-medium">
              Stay Signed In
            </button>
            <button (click)="dismissWarning()" class="px-3 py-1 text-xs text-amber-600 hover:text-amber-800
                           transition-colors font-medium">
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SessionTimeoutComponent implements OnInit, OnDestroy {
    showWarning = false;
    remainingMinutes = 2;
    private checkSub?: Subscription;
    private storageSub?: () => void;

    constructor(private store: Store, private router: Router) { }

    ngOnInit(): void {
        // Check token expiry every 30 seconds
        this.checkSub = interval(30000).pipe(
            switchMap(() => this.store.select(selectToken).pipe(take(1))),
            filter((token): token is string => !!token)
        ).subscribe(token => {
            try {
                const payload = JSON.parse(atob(token.split('.')[1]));
                const expiresIn = (payload.exp * 1000) - Date.now();
                const minutes = Math.ceil(expiresIn / 60000);

                if (minutes <= 0) {
                    this.store.dispatch(logout());
                } else if (minutes <= 2) {
                    this.showWarning = true;
                    this.remainingMinutes = minutes;
                } else {
                    this.showWarning = false;
                }
            } catch {
                // Invalid token
            }
        });

        // Multi-tab sync: listen for logout in other tabs
        const handler = (event: StorageEvent) => {
            if (event.key === 'nexora_access_token' && event.newValue === null) {
                this.store.dispatch(logout());
            }
        };
        window.addEventListener('storage', handler);
        this.storageSub = () => window.removeEventListener('storage', handler);
    }

    ngOnDestroy(): void {
        this.checkSub?.unsubscribe();
        this.storageSub?.();
    }

    refreshSession(): void {
        // Trigger token refresh via the api
        this.showWarning = false;
    }

    dismissWarning(): void {
        this.showWarning = false;
    }
}
