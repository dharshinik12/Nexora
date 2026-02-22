import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-loading-spinner',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="flex items-center justify-center" [class.py-12]="fullPage">
      <div class="flex items-center gap-3 text-slate-500">
        <svg class="animate-spin" [class.h-6]="size === 'md'" [class.w-6]="size === 'md'"
             [class.h-4]="size === 'sm'" [class.w-4]="size === 'sm'"
             [class.h-8]="size === 'lg'" [class.w-8]="size === 'lg'"
             viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
        </svg>
        <span *ngIf="message" class="text-sm">{{ message }}</span>
      </div>
    </div>
  `,
})
export class LoadingSpinnerComponent {
    @Input() message = '';
    @Input() size: 'sm' | 'md' | 'lg' = 'md';
    @Input() fullPage = false;
}
