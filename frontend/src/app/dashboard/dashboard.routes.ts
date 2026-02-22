import { Routes } from '@angular/router';
import { DashboardLayoutComponent } from './layout/dashboard-layout.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { EmployeesComponent } from './pages/employees/employees.component';
import { UserManagementComponent } from './pages/user-management/user-management.component';
import { roleGuard } from '../core/guards/role.guard';

export const DASHBOARD_ROUTES: Routes = [
    {
        path: '',
        component: DashboardLayoutComponent,
        children: [
            { path: '', redirectTo: 'overview', pathMatch: 'full' },
            { path: 'overview', component: OverviewComponent },
            { path: 'employees', component: EmployeesComponent },
            {
                path: 'users',
                component: UserManagementComponent,
                canActivate: [roleGuard],
                data: { roles: ['ADMIN'] },
            },
        ],
    },
];
