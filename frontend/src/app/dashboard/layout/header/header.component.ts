import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser } from '../../../store/auth/auth.selectors';
import { User } from '../../../core/models';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 flex-shrink-0">
      <!-- Left -->
      <div class="flex items-center gap-4">
        <button (click)="toggleSidebar.emit()" class="btn-icon text-slate-500 hover:text-slate-700">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        <div>
          <h2 class="text-lg font-semibold text-slate-900">Dashboard</h2>
        </div>
      </div>

      <!-- Right -->
      <ng-container *ngIf="user$ | async as user">
        <div class="flex items-center gap-4">
          <!-- Dark Mode Toggle -->
          <button (click)="toggleDarkMode()" class="btn-icon text-slate-500 hover:text-slate-700" title="Toggle Theme">
            <svg *ngIf="!isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
            </svg>
            <svg *ngIf="isDarkMode" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
            </svg>
          </button>

          <!-- Role Badge -->
          <span class="badge" [ngClass]="{
            'badge-admin': user.role === 'ADMIN',
            'badge-manager': user.role === 'MANAGER',
            'badge-employee': user.role === 'EMPLOYEE'
          }">{{ user.role }}</span>

          <!-- User Avatar -->
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm font-bold">
              {{ user.name.charAt(0) }}
            </div>
            <span class="text-sm font-medium text-slate-700 hidden sm:block">{{ user.name }}</span>
          </div>
        </div>
      </ng-container>
    </header>
  `,
})
export class HeaderComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  user$: Observable<User | null>;
  isDarkMode = false;

  constructor(private store: Store) {
    this.user$ = this.store.select(selectUser);
    this.isDarkMode = localStorage.getItem('nexora_dark_mode') === 'true';
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    }
  }

  toggleDarkMode(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('nexora_dark_mode', String(this.isDarkMode));
    document.documentElement.classList.toggle('dark', this.isDarkMode);
  }
}
