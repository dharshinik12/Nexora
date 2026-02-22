import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-confirm-dialog',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
         (click)="onCancel()">
      <div class="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 animate-slide-up"
           (click)="$event.stopPropagation()">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-10 h-10 rounded-full flex items-center justify-center"
               [ngClass]="type === 'danger' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'">
            <span class="text-lg">{{ type === 'danger' ? '⚠️' : '❓' }}</span>
          </div>
          <h3 class="text-lg font-semibold text-slate-900">{{ title }}</h3>
        </div>
        <p class="text-sm text-slate-600 mb-6">{{ message }}</p>
        <div class="flex items-center justify-end gap-3">
          <button (click)="onCancel()" class="btn-secondary">{{ cancelText }}</button>
          <button (click)="onConfirm()" [ngClass]="type === 'danger' ? 'btn-danger' : 'btn-primary'">
            {{ confirmText }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ConfirmDialogComponent {
    @Input() title = 'Confirm Action';
    @Input() message = 'Are you sure?';
    @Input() confirmText = 'Confirm';
    @Input() cancelText = 'Cancel';
    @Input() type: 'danger' | 'warning' = 'warning';
    @Output() confirmed = new EventEmitter<void>();
    @Output() cancelled = new EventEmitter<void>();

    onConfirm(): void { this.confirmed.emit(); }
    onCancel(): void { this.cancelled.emit(); }
}
