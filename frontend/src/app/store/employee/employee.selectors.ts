import { createFeatureSelector, createSelector } from '@ngrx/store';
import { EmployeeState } from './employee.reducer';

export const selectEmployeeState = createFeatureSelector<EmployeeState>('employee');
export const selectEmployees = createSelector(selectEmployeeState, (s) => s.employees);
export const selectTotalElements = createSelector(selectEmployeeState, (s) => s.totalElements);
export const selectTotalPages = createSelector(selectEmployeeState, (s) => s.totalPages);
export const selectCurrentPage = createSelector(selectEmployeeState, (s) => s.page);
export const selectPageSize = createSelector(selectEmployeeState, (s) => s.size);
export const selectSort = createSelector(selectEmployeeState, (s) => ({ sort: s.sort, direction: s.direction }));
export const selectEmployeeFilters = createSelector(selectEmployeeState, (s) => s.filters);
export const selectEmployeeLoading = createSelector(selectEmployeeState, (s) => s.loading);
export const selectEmployeeError = createSelector(selectEmployeeState, (s) => s.error);
export const selectSelectedEmployee = createSelector(selectEmployeeState, (s) => s.selectedEmployee);
