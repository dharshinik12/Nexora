import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridReadyEvent, GridApi, ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

// Register AG Grid modules (required for AG Grid v35+)
ModuleRegistry.registerModules([AllCommunityModule]);
import { Employee, EmployeeFilters, EmployeeStatus } from '../../../core/models';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { HasRoleDirective } from '../../../core/directives/has-role.directive';
import * as EmployeeActions from '../../../store/employee/employee.actions';
import {
  selectEmployees, selectTotalElements, selectEmployeeLoading,
  selectCurrentPage, selectPageSize
} from '../../../store/employee/employee.selectors';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, FormsModule, AgGridModule, HasRoleDirective],
  template: `
    <div>
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="page-title">Employees</h1>
          <p class="page-subtitle">Manage your organization's workforce</p>
        </div>
        <div class="flex items-center gap-3">
          <button *appHasRole="['ADMIN', 'MANAGER']" (click)="exportCsv()" class="btn-secondary flex items-center gap-2 text-sm">
            <span>📥</span> Export CSV
          </button>
          <button *appHasRole="['ADMIN', 'MANAGER']" (click)="showAddForm = true" class="btn-primary flex items-center gap-2">
            <span>+</span> Add Employee
          </button>
        </div>
      </div>

      <!-- Filters -->
      <div class="card mb-4">
        <div class="flex flex-wrap gap-4 items-end">
          <div class="flex-1 min-w-[180px]">
            <label class="label">Search Name</label>
            <input type="text" [(ngModel)]="filters.name" (input)="onFilterChange()"
                   placeholder="Search by name..." class="input-field">
          </div>
          <div class="w-44">
            <label class="label">Department</label>
            <select [(ngModel)]="filters.department" (change)="onFilterChange()" class="select-field">
              <option value="">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
            </select>
          </div>
          <div class="w-36">
            <label class="label">Status</label>
            <select [(ngModel)]="filters.status" (change)="onFilterChange()" class="select-field">
              <option value="">All Status</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="ON_LEAVE">On Leave</option>
            </select>
          </div>
          <button (click)="clearFilters()" class="btn-secondary text-sm">Clear</button>
        </div>
      </div>

      <!-- Grid -->
      <div class="card !p-0 overflow-hidden">
        <ng-container *ngIf="loading$ | async; else gridContent">
          <div class="flex items-center justify-center h-64">
            <div class="flex items-center gap-3 text-slate-500">
              <svg class="animate-spin h-6 w-6" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              Loading employees...
            </div>
          </div>
        </ng-container>

        <ng-template #gridContent>
          <ag-grid-angular
            class="ag-theme-alpine w-full"
            [style.height.px]="450"
            [rowData]="employees$ | async"
            [columnDefs]="columnDefs"
            [defaultColDef]="defaultColDef"
            [animateRows]="true"
            [pagination]="false"
            [overlayNoRowsTemplate]="'<div class=\\'p-8 text-center text-slate-400\\'>No employees found</div>'"
            (gridReady)="onGridReady($event)">
          </ag-grid-angular>
        </ng-template>

        <!-- Pagination -->
        <div class="flex items-center justify-between px-6 py-3 border-t border-slate-200 bg-slate-50">
          <span class="text-sm text-slate-500">
            Total: {{ totalElements$ | async }} employees
          </span>
          <div class="flex items-center gap-2">
            <button (click)="prevPage()" [disabled]="(currentPage$ | async) === 0"
                    class="btn-secondary !px-3 !py-1 text-sm disabled:opacity-40">
              ← Prev
            </button>
            <span class="text-sm text-slate-600 px-3">
              Page {{ ((currentPage$ | async) ?? 0) + 1 }}
            </span>
            <button (click)="nextPage()" class="btn-secondary !px-3 !py-1 text-sm">
              Next →
            </button>
          </div>
        </div>
      </div>

      <!-- Add Employee Modal -->
      <ng-container *ngIf="showAddForm">
        <div class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
             (click)="showAddForm = false">
          <div class="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 animate-slide-up"
               (click)="$event.stopPropagation()">
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-lg font-semibold">Add New Employee</h3>
              <button (click)="showAddForm = false" class="text-slate-400 hover:text-slate-600 transition-colors">✕</button>
            </div>
            <div class="space-y-4">
              <div>
                <label class="label">Name</label>
                <input type="text" [(ngModel)]="newEmployee.name" class="input-field" placeholder="Full name">
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Department</label>
                  <select [(ngModel)]="newEmployee.department" class="select-field">
                    <option value="Engineering">Engineering</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>
                <div>
                  <label class="label">Designation</label>
                  <input type="text" [(ngModel)]="newEmployee.designation" class="input-field" placeholder="Job title">
                </div>
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="label">Salary</label>
                  <input type="number" [(ngModel)]="newEmployee.salary" class="input-field" placeholder="Annual salary">
                </div>
                <div>
                  <label class="label">Joining Date</label>
                  <input type="date" [(ngModel)]="newEmployee.joiningDate" class="input-field">
                </div>
              </div>
              <div>
                <label class="label">Status</label>
                <select [(ngModel)]="newEmployee.status" class="select-field">
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="ON_LEAVE">On Leave</option>
                </select>
              </div>
            </div>
            <div class="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-200">
              <button (click)="showAddForm = false" class="btn-secondary">Cancel</button>
              <button (click)="addEmployee()" class="btn-primary">Add Employee</button>
            </div>
          </div>
        </div>
      </ng-container>
    </div>
  `,
})
export class EmployeesComponent implements OnInit {
  employees$: Observable<Employee[]>;
  totalElements$: Observable<number>;
  loading$: Observable<boolean>;
  currentPage$: Observable<number>;
  pageSize$: Observable<number>;

  showAddForm = false;
  filters: EmployeeFilters = {};
  filterTimeout: any;
  gridApi!: GridApi;

  newEmployee = {
    name: '', department: 'Engineering', designation: '',
    salary: 0, joiningDate: '', status: 'ACTIVE' as EmployeeStatus,
  };

  columnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 70, sortable: true },
    { field: 'name', headerName: 'Name', flex: 1, minWidth: 150, sortable: true, filter: true },
    { field: 'department', headerName: 'Department', width: 130, sortable: true },
    { field: 'designation', headerName: 'Designation', width: 150, sortable: true },
    {
      field: 'salary', headerName: 'Salary', width: 120, sortable: true,
      valueFormatter: (params: any) => '₹' + (params.value?.toLocaleString() || '0')
    },
    {
      field: 'joiningDate', headerName: 'Joined', width: 110, sortable: true,
      valueFormatter: (params: any) => params.value ? new Date(params.value).toLocaleDateString() : ''
    },
    {
      field: 'status', headerName: 'Status', width: 110,
      cellRenderer: (params: any) => {
        const cls = params.value === 'ACTIVE' ? 'badge-active' :
          params.value === 'INACTIVE' ? 'badge-inactive' : 'badge-on-leave';
        return `<span class="badge ${cls}">${params.value}</span>`;
      }
    },
    {
      headerName: 'Actions', width: 100, sortable: false, filter: false,
      cellRenderer: (params: any) => {
        return `<button class="text-red-500 hover:text-red-700 text-sm font-medium" data-action="delete">Delete</button>`;
      },
      onCellClicked: (params: any) => {
        if (params.event.target.dataset.action === 'delete') {
          if (confirm('Are you sure you want to delete this employee?')) {
            this.store.dispatch(EmployeeActions.deleteEmployee({ id: params.data.id }));
          }
        }
      }
    }
  ];

  defaultColDef: ColDef = {
    resizable: true,
    suppressMovable: true,
  };

  constructor(
    private store: Store,
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {
    this.employees$ = this.store.select(selectEmployees);
    this.totalElements$ = this.store.select(selectTotalElements);
    this.loading$ = this.store.select(selectEmployeeLoading);
    this.currentPage$ = this.store.select(selectCurrentPage);
    this.pageSize$ = this.store.select(selectPageSize);
  }

  ngOnInit(): void {
    this.store.dispatch(EmployeeActions.loadEmployees());
  }

  onGridReady(params: GridReadyEvent): void {
    this.gridApi = params.api;
    params.api.sizeColumnsToFit();
  }

  onFilterChange(): void {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => {
      this.store.dispatch(EmployeeActions.setFilters({ filters: { ...this.filters } }));
    }, 300);
  }

  clearFilters(): void {
    this.filters = {};
    this.store.dispatch(EmployeeActions.setFilters({ filters: {} }));
  }

  prevPage(): void {
    this.currentPage$.subscribe(page => {
      if (page > 0) this.store.dispatch(EmployeeActions.setPage({ page: page - 1 }));
    }).unsubscribe();
  }

  nextPage(): void {
    this.currentPage$.subscribe(page => {
      this.store.dispatch(EmployeeActions.setPage({ page: page + 1 }));
    }).unsubscribe();
  }

  addEmployee(): void {
    this.store.dispatch(EmployeeActions.createEmployee({ employee: { ...this.newEmployee } }));
    this.showAddForm = false;
    this.newEmployee = {
      name: '', department: 'Engineering', designation: '',
      salary: 0, joiningDate: '', status: 'ACTIVE',
    };
  }

  exportCsv(): void {
    const params: any = {};
    if (this.filters.department) params.department = this.filters.department;
    if (this.filters.status) params.status = this.filters.status;

    // Build URL with query params
    let url = 'http://localhost:8080/api/export/employees/csv';
    const queryString = Object.entries(params).map(([k, v]) => `${k}=${v}`).join('&');
    if (queryString) url += '?' + queryString;

    // Fetch and download
    const token = localStorage.getItem('nexora_access_token');
    fetch(url, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => {
        if (!res.ok) throw new Error('Export failed');
        return res.blob();
      })
      .then(blob => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'employees.csv';
        a.click();
        URL.revokeObjectURL(a.href);
        this.notificationService.showSuccess('CSV exported successfully');
      })
      .catch(() => {
        this.notificationService.showError('Failed to export CSV');
      });
  }
}
