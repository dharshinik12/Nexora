import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { login } from '../../store/auth/auth.actions';
import { selectAuthLoading, selectAuthError } from '../../store/auth/auth.selectors';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-900 via-primary-800 to-surface-900 p-4">
      <!-- Background decoration -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute -top-40 -right-40 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl"></div>
      </div>

      <div class="relative w-full max-w-md animate-fade-in">
        <!-- Logo -->
        <div class="text-center mb-8">
          <div class="inline-flex items-center justify-center w-16 h-16 bg-primary-500/20 rounded-2xl mb-4 backdrop-blur-sm border border-primary-400/20">
            <span class="text-3xl font-bold text-white">N</span>
          </div>
          <h1 class="text-3xl font-bold text-white tracking-tight">Nexora</h1>
          <p class="text-primary-300 mt-1">Enterprise Dashboard</p>
        </div>

        <!-- Login Card -->
        <div class="card-glass !bg-white/10 !border-white/10 backdrop-blur-xl">
          <h2 class="text-xl font-semibold text-white mb-6">Sign in to your account</h2>

          @if (error$ | async; as error) {
            <div class="mb-4 p-3 bg-danger-500/10 border border-danger-400/20 rounded-lg text-danger-400 text-sm">
              {{ error }}
            </div>
          }

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="mb-4">
              <label class="block text-sm font-medium text-primary-200 mb-1.5">Email</label>
              <input type="email" formControlName="email"
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white
                            placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-400
                            focus:border-transparent transition-all duration-200"
                     placeholder="admin@acme.com">
              @if (loginForm.get('email')?.touched && loginForm.get('email')?.invalid) {
                <p class="text-danger-400 text-xs mt-1">Valid email is required</p>
              }
            </div>

            <div class="mb-6">
              <div class="flex items-center justify-between mb-1.5">
                <label class="block text-sm font-medium text-primary-200">Password</label>
                <a href="#" (click)="forgotPassword($event)" class="text-sm text-primary-400 hover:text-primary-300 transition-colors">Forgot password?</a>
              </div>
              <input type="password" formControlName="password"
                     class="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white
                            placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary-400
                            focus:border-transparent transition-all duration-200"
                     placeholder="••••••••">
              @if (loginForm.get('password')?.touched && loginForm.get('password')?.invalid) {
                <p class="text-danger-400 text-xs mt-1">Password must be at least 6 characters</p>
              }
            </div>

            <button type="submit"
                    [disabled]="loginForm.invalid || (loading$ | async)"
                    class="w-full py-3 bg-primary-500 hover:bg-primary-400 text-white rounded-lg font-semibold
                           transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
                           shadow-lg shadow-primary-500/25 hover:shadow-primary-400/30">
              @if (loading$ | async) {
                <span class="inline-flex items-center gap-2">
                  <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Signing in...
                </span>
              } @else {
                Sign In
              }
            </button>
          </form>

          <!-- Demo credentials -->
          <div class="mt-6 pt-6 border-t border-white/10">
            <p class="text-xs text-primary-300 mb-3">Demo credentials:</p>
            <div class="space-y-2">
              <button (click)="fillCredentials('admin@acme.com', 'admin123')"
                      class="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs">
                <span class="text-primary-300">Admin:</span> <span class="text-white">admin&#64;acme.com</span> / <span class="text-primary-300">admin123</span>
              </button>
              <button (click)="fillCredentials('manager@acme.com', 'manager123')"
                      class="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs">
                <span class="text-primary-300">Manager:</span> <span class="text-white">manager&#64;acme.com</span> / <span class="text-primary-300">manager123</span>
              </button>
              <button (click)="fillCredentials('employee@acme.com', 'employee123')"
                      class="w-full text-left px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs">
                <span class="text-primary-300">Employee:</span> <span class="text-white">employee&#64;acme.com</span> / <span class="text-primary-300">employee123</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class LoginComponent {
    loginForm: FormGroup;
    loading$: Observable<boolean>;
    error$: Observable<string | null>;

    constructor(private fb: FormBuilder, private store: Store) {
        this.loginForm = this.fb.group({
            email: ['', [Validators.required, Validators.email]],
            password: ['', [Validators.required, Validators.minLength(6)]],
        });
        this.loading$ = this.store.select(selectAuthLoading);
        this.error$ = this.store.select(selectAuthError);
    }

    onSubmit(): void {
        if (this.loginForm.valid) {
            this.store.dispatch(login({ request: this.loginForm.value }));
        }
    }

    fillCredentials(email: string, password: string): void {
        this.loginForm.patchValue({ email, password });
    }

    forgotPassword(event: Event): void {
        event.preventDefault();
        // TODO: Implement actual forgot password routing/logic
        alert('Forgot password feature coming soon!');
    }
}
