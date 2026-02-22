import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectUser, selectUserRole } from '../../../store/auth/auth.selectors';
import { logout } from '../../../store/auth/auth.actions';
import { User, RoleName, MenuItem } from '../../../core/models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="h-full flex flex-col bg-slate-900 text-white transition-all duration-300 ease-in-out"
           [ngClass]="collapsed ? 'w-16' : 'w-64'">

      <!-- Logo -->
      <div class="flex items-center h-16 px-4 border-b border-slate-700/50">
        <div class="flex items-center gap-3 overflow-hidden">
          <div class="flex-shrink-0 w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <span class="text-sm font-bold">N</span>
          </div>
          <span *ngIf="!collapsed" class="text-lg font-bold tracking-tight whitespace-nowrap">Nexora</span>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 py-4 overflow-y-auto">
        <a *ngFor="let item of getVisibleMenuItems(userRole$ | async)"
           [routerLink]="item.route" routerLinkActive="bg-indigo-600/20 text-indigo-400 border-r-2 border-indigo-400"
           class="flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80
                  transition-all duration-200 group cursor-pointer mb-0.5"
           [title]="collapsed ? item.label : ''">
          <span class="text-lg flex-shrink-0">{{ item.icon }}</span>
          <span *ngIf="!collapsed" class="text-sm font-medium whitespace-nowrap">{{ item.label }}</span>
        </a>
      </nav>

      <!-- User Info -->
      <ng-container *ngIf="user$ | async as user">
        <div class="border-t border-slate-700/50 p-4">
          <div class="flex items-center gap-3 overflow-hidden">
            <div class="flex-shrink-0 w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold">
              {{ user.name.charAt(0) }}
            </div>
            <div *ngIf="!collapsed" class="min-w-0">
              <p class="text-sm font-medium truncate">{{ user.name }}</p>
              <p class="text-xs text-slate-400 truncate">{{ user.tenantName }}</p>
            </div>
          </div>
          <button (click)="onLogout()" [title]="collapsed ? 'Logout' : ''"
                  class="w-full mt-3 flex items-center gap-2 px-3 py-2 rounded-lg text-slate-400
                         hover:text-red-400 hover:bg-slate-800 transition-all duration-200 text-sm">
            <span>🚪</span>
            <span *ngIf="!collapsed">Logout</span>
          </button>
        </div>
      </ng-container>
    </aside>
  `,
})
export class SidebarComponent {
  @Input() collapsed = false;
  @Output() toggle = new EventEmitter<void>();

  user$: Observable<User | null>;
  userRole$: Observable<RoleName | null>;

  menuItems: MenuItem[] = [
    { label: 'Overview', icon: '📊', route: '/dashboard/overview', roles: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { label: 'Employees', icon: '👥', route: '/dashboard/employees', roles: ['ADMIN', 'MANAGER'] },
    { label: 'Users', icon: '🔑', route: '/dashboard/users', roles: ['ADMIN'] },
  ];

  constructor(private store: Store) {
    this.user$ = this.store.select(selectUser);
    this.userRole$ = this.store.select(selectUserRole);
  }

  getVisibleMenuItems(role: RoleName | null): MenuItem[] {
    if (!role) return [];
    return this.menuItems.filter((item) => item.roles.includes(role));
  }

  onLogout(): void {
    this.store.dispatch(logout());
  }
}
