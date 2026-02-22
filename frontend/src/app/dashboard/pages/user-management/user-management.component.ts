import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, RoleName } from '../../../core/models';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
    selector: 'app-user-management',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div>
      <div class="mb-6">
        <h1 class="page-title">User Management</h1>
        <p class="page-subtitle">Manage users and their roles in your organization</p>
      </div>

      <div class="card !p-0 overflow-hidden">
        <table class="w-full">
          <thead>
            <tr class="bg-slate-50 border-b border-slate-200">
              <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th class="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users; trackBy: trackByUserId"
                class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                       [class]="user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : user.role === 'MANAGER' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'">
                    {{ user.name.charAt(0) }}
                  </div>
                  <span class="font-medium text-slate-900">{{ user.name }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-slate-600">{{ user.email }}</td>
              <td class="px-6 py-4">
                <span class="badge" [ngClass]="{
                  'badge-admin': user.role === 'ADMIN',
                  'badge-manager': user.role === 'MANAGER',
                  'badge-employee': user.role === 'EMPLOYEE'
                }">{{ user.role }}</span>
              </td>
              <td class="px-6 py-4">
                <span class="badge" [ngClass]="user.active ? 'badge-active' : 'badge-inactive'">
                  {{ user.active ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <select [(ngModel)]="user.role" (change)="changeRole(user)"
                        class="text-sm border border-slate-300 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-indigo-500">
                  <option value="ADMIN">Admin</option>
                  <option value="MANAGER">Manager</option>
                  <option value="EMPLOYEE">Employee</option>
                </select>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="loading" class="flex items-center justify-center py-12">
          <svg class="animate-spin h-6 w-6 text-indigo-500" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
          </svg>
        </div>

        <div *ngIf="!loading && users.length === 0" class="text-center py-12 text-slate-400">
          No users found
        </div>
      </div>
    </div>
  `,
})
export class UserManagementComponent implements OnInit {
    users: User[] = [];
    loading = false;

    constructor(
        private apiService: ApiService,
        private notificationService: NotificationService
    ) { }

    ngOnInit(): void {
        this.loadUsers();
    }

    loadUsers(): void {
        this.loading = true;
        this.apiService.getUsers().subscribe({
            next: (users) => { this.users = users; this.loading = false; },
            error: (err) => {
                this.notificationService.showError('Failed to load users');
                this.loading = false;
            },
        });
    }

    changeRole(user: User): void {
        this.apiService.changeUserRole(user.id, user.role).subscribe({
            next: (updated) => {
                this.notificationService.showSuccess(`Role changed to ${user.role} for ${user.name}`);
            },
            error: (err) => {
                this.notificationService.showError(err.error?.message || 'Failed to change role');
                this.loadUsers(); // revert
            },
        });
    }

    trackByUserId(index: number, user: User): number {
        return user.id;
    }
}
