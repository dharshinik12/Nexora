import { createReducer, on } from '@ngrx/store';
import { Employee, EmployeeFilters } from '../../core/models';
import * as EmployeeActions from './employee.actions';

export interface EmployeeState {
    employees: Employee[];
    totalElements: number;
    totalPages: number;
    page: number;
    size: number;
    sort: string;
    direction: 'asc' | 'desc';
    filters: EmployeeFilters;
    loading: boolean;
    error: string | null;
    selectedEmployee: Employee | null;
}

export const initialEmployeeState: EmployeeState = {
    employees: [],
    totalElements: 0,
    totalPages: 0,
    page: 0,
    size: 20,
    sort: 'id',
    direction: 'asc',
    filters: {},
    loading: false,
    error: null,
    selectedEmployee: null,
};

export const employeeReducer = createReducer(
    initialEmployeeState,

    on(EmployeeActions.loadEmployees, (state) => ({ ...state, loading: true, error: null })),
    on(EmployeeActions.loadEmployeesSuccess, (state, { page }) => ({
        ...state,
        employees: page.content,
        totalElements: page.totalElements,
        totalPages: page.totalPages,
        page: page.number,
        loading: false,
    })),
    on(EmployeeActions.loadEmployeesFailure, (state, { error }) => ({ ...state, loading: false, error })),

    on(EmployeeActions.setFilters, (state, { filters }) => ({ ...state, filters, page: 0 })),
    on(EmployeeActions.setPage, (state, { page }) => ({ ...state, page })),
    on(EmployeeActions.setPageSize, (state, { size }) => ({ ...state, size, page: 0 })),
    on(EmployeeActions.setSort, (state, { sort, direction }) => ({ ...state, sort, direction })),

    on(EmployeeActions.createEmployee, EmployeeActions.updateEmployee, EmployeeActions.deleteEmployee,
        (state) => ({ ...state, loading: true, error: null })),
    on(EmployeeActions.createEmployeeSuccess, EmployeeActions.updateEmployeeSuccess, EmployeeActions.deleteEmployeeSuccess,
        (state) => ({ ...state, loading: false })),
    on(EmployeeActions.createEmployeeFailure, EmployeeActions.updateEmployeeFailure, EmployeeActions.deleteEmployeeFailure,
        (state, { error }) => ({ ...state, loading: false, error })),

    on(EmployeeActions.selectEmployee, (state, { employee }) => ({ ...state, selectedEmployee: employee })),
);
