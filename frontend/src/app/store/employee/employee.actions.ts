import { createAction, props } from '@ngrx/store';
import { Employee, EmployeeFilters, EmployeeRequest, PageResponse } from '../../core/models';

export const loadEmployees = createAction('[Employee] Load Employees');
export const loadEmployeesSuccess = createAction('[Employee] Load Employees Success', props<{ page: PageResponse<Employee> }>());
export const loadEmployeesFailure = createAction('[Employee] Load Employees Failure', props<{ error: string }>());

export const setFilters = createAction('[Employee] Set Filters', props<{ filters: EmployeeFilters }>());
export const setPage = createAction('[Employee] Set Page', props<{ page: number }>());
export const setPageSize = createAction('[Employee] Set Page Size', props<{ size: number }>());
export const setSort = createAction('[Employee] Set Sort', props<{ sort: string; direction: 'asc' | 'desc' }>());

export const createEmployee = createAction('[Employee] Create', props<{ employee: EmployeeRequest }>());
export const createEmployeeSuccess = createAction('[Employee] Create Success', props<{ employee: Employee }>());
export const createEmployeeFailure = createAction('[Employee] Create Failure', props<{ error: string }>());

export const updateEmployee = createAction('[Employee] Update', props<{ id: number; employee: EmployeeRequest }>());
export const updateEmployeeSuccess = createAction('[Employee] Update Success', props<{ employee: Employee }>());
export const updateEmployeeFailure = createAction('[Employee] Update Failure', props<{ error: string }>());

export const deleteEmployee = createAction('[Employee] Delete', props<{ id: number }>());
export const deleteEmployeeSuccess = createAction('[Employee] Delete Success', props<{ id: number }>());
export const deleteEmployeeFailure = createAction('[Employee] Delete Failure', props<{ error: string }>());

export const selectEmployee = createAction('[Employee] Select', props<{ employee: Employee | null }>());
