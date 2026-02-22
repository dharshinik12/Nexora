import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { register } from '../../store/auth/auth.actions';
import { selectAuthLoading, selectAuthError } from '../../store/auth/auth.selectors';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen flex items-center justify-center p-4"
         style="background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)">

      <!-- Decorative orbs -->
      <div class="fixed top-20 left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl"></div>
      <div class="fixed bottom-20 right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div class="relative z-10 w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-2xl mb-4 shadow-lg shadow-indigo-500/30">
            <span class="text-2xl font-bold text-white">N</span>
          </div>
          <h1 class="text-3xl font-bold text-white">Create Account</h1>
          <p class="text-slate-400 mt-2">Join Nexora Enterprise Dashboard</p>
        </div>

        <!-- Card -->
        <div class="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8">
          <!-- Error -->
          <div *ngIf="error$ | async as error" class="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p class="text-sm text-red-300">{{ error }}</p>
          </div>

          <form (ngSubmit)="onRegister()" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
              <input type="text" [(ngModel)]="form.name" name="name" required
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400
                            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                     placeholder="John Doe">
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
              <input type="email" [(ngModel)]="form.email" name="email" required
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400
                            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                     placeholder="you@company.com">
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <input type="password" [(ngModel)]="form.password" name="password" required minlength="6"
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400
                            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                     placeholder="Min 6 characters">
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1.5">Confirm Password</label>
              <input type="password" [(ngModel)]="confirmPassword" name="confirmPassword" required
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white placeholder-slate-400
                            focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                     placeholder="Re-enter password">
              <p *ngIf="confirmPassword && form.password !== confirmPassword" class="text-xs text-red-400 mt-1">
                Passwords do not match
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-300 mb-1.5">Organization</label>
              <select [(ngModel)]="form.tenantId" name="tenantId" required
                      class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white
                             focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all">
                <option value="1" class="bg-slate-800">Acme Corporation</option>
                <option value="2" class="bg-slate-800">Globex Industries</option>
              </select>
            </div>

            <button type="submit" [disabled]="(loading$ | async) || form.password !== confirmPassword"
                    class="w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700
                           focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-transparent
                           transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                           shadow-lg shadow-indigo-500/30">
              <span *ngIf="!(loading$ | async)">Create Account</span>
              <span *ngIf="loading$ | async" class="flex items-center justify-center gap-2">
                <svg class="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                </svg>
                Creating...
              </span>
            </button>
          </form>

          <p class="text-center text-sm text-slate-400 mt-6">
            Already have an account?
            <a routerLink="/auth/login" class="text-indigo-400 hover:text-indigo-300 font-medium transition-colors cursor-pointer"
               (click)="goToLogin()">Sign in</a>
          </p>
        </div>
      </div>
    </div>
  `,
})
export class RegisterComponent {
  form = { name: '', email: '', password: '', tenantId: 1 };
  confirmPassword = '';
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(private store: Store, private router: Router) {
    this.loading$ = this.store.select(selectAuthLoading);
    this.error$ = this.store.select(selectAuthError);
  }

  onRegister(): void {
    if (this.form.password !== this.confirmPassword) return;
    this.store.dispatch(register({
      request: {
        name: this.form.name,
        email: this.form.email,
        password: this.form.password,
        tenantId: this.form.tenantId,
      }
    }));
  }

  goToLogin(): void {
    this.router.navigate(['/auth/login']);
  }
}
