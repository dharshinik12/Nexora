import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { DashboardStats } from '../../../core/models';
import { loadStats } from '../../../store/dashboard/dashboard.actions';
import { selectStats, selectDashboardLoading } from '../../../store/dashboard/dashboard.selectors';
import { DepartmentChartComponent } from '../../../shared/components/department-chart/department-chart.component';
import { SalaryChartComponent } from '../../../shared/components/salary-chart/salary-chart.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, DepartmentChartComponent, SalaryChartComponent],
  template: `
    <div>
      <div class="mb-6">
        <h1 class="page-title">Overview</h1>
        <p class="page-subtitle">Welcome to your enterprise dashboard</p>
      </div>

      <ng-container *ngIf="loading$ | async; else loaded">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div *ngFor="let i of [1,2,3,4]" class="card animate-pulse">
            <div class="h-4 bg-slate-200 rounded w-24 mb-3"></div>
            <div class="h-8 bg-slate-200 rounded w-16"></div>
          </div>
        </div>
      </ng-container>

      <ng-template #loaded>
        <ng-container *ngIf="stats$ | async as stats">
          <!-- Stats Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div class="card hover:shadow-lg transition-shadow duration-300 animate-slide-up border-l-4 border-l-indigo-500">
              <p class="text-sm font-medium text-slate-500 mb-1">Total Employees</p>
              <p class="text-3xl font-bold text-slate-900">{{ stats.totalEmployees }}</p>
              <p class="text-xs text-slate-400 mt-2">{{ stats.departmentCount }} departments</p>
            </div>

            <div class="card hover:shadow-lg transition-shadow duration-300 animate-slide-up border-l-4 border-l-emerald-500">
              <p class="text-sm font-medium text-slate-500 mb-1">Active</p>
              <p class="text-3xl font-bold text-emerald-600">{{ stats.activeEmployees }}</p>
              <p class="text-xs text-slate-400 mt-2">{{ getPercentage(stats.activeEmployees, stats.totalEmployees) }}% of total</p>
            </div>

            <div class="card hover:shadow-lg transition-shadow duration-300 animate-slide-up border-l-4 border-l-red-500">
              <p class="text-sm font-medium text-slate-500 mb-1">Inactive</p>
              <p class="text-3xl font-bold text-red-500">{{ stats.inactiveEmployees }}</p>
              <p class="text-xs text-slate-400 mt-2">{{ getPercentage(stats.inactiveEmployees, stats.totalEmployees) }}% of total</p>
            </div>

            <div class="card hover:shadow-lg transition-shadow duration-300 animate-slide-up border-l-4 border-l-amber-500">
              <p class="text-sm font-medium text-slate-500 mb-1">On Leave</p>
              <p class="text-3xl font-bold text-amber-600">{{ stats.onLeaveEmployees }}</p>
              <p class="text-xs text-slate-400 mt-2">Avg salary: ₹{{ stats.avgSalary | number:'1.0-0' }}</p>
            </div>
          </div>

          <!-- Charts Row -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <app-department-chart [departments]="stats.departmentBreakdown"></app-department-chart>
            <app-salary-chart [departments]="stats.departmentBreakdown"></app-salary-chart>
          </div>

          <!-- Department Breakdown Table -->
          <div class="card">
            <h3 class="text-lg font-semibold text-slate-900 mb-4">Department Details</h3>
            <div class="overflow-x-auto">
              <table class="w-full">
                <thead>
                  <tr class="border-b border-slate-200">
                    <th class="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Department</th>
                    <th class="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Employees</th>
                    <th class="text-right py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Avg Salary</th>
                    <th class="text-left py-3 px-4 text-xs font-semibold text-slate-500 uppercase">Distribution</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let dept of stats.departmentBreakdown" class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td class="py-3 px-4 font-medium text-slate-900">{{ dept.department }}</td>
                    <td class="py-3 px-4 text-right text-slate-700">{{ dept.count }}</td>
                    <td class="py-3 px-4 text-right text-slate-700">₹{{ dept.avgSalary | number:'1.0-0' }}</td>
                    <td class="py-3 px-4 w-48">
                      <div class="bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div class="bg-gradient-to-r from-indigo-500 to-indigo-400 h-full rounded-full transition-all duration-700"
                             [style.width.%]="getPercentage(dept.count, stats.totalEmployees)"></div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ng-container>
      </ng-template>
    </div>
  `,
})
export class OverviewComponent implements OnInit {
  stats$: Observable<DashboardStats | null>;
  loading$: Observable<boolean>;

  constructor(private store: Store) {
    this.stats$ = this.store.select(selectStats);
    this.loading$ = this.store.select(selectDashboardLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(loadStats());
  }

  getPercentage(part: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((part / total) * 100);
  }
}
