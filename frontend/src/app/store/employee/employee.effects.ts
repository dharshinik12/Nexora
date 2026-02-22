import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, switchMap, catchError, withLatestFrom, tap } from 'rxjs/operators';
import { ApiService } from '../../core/services/api.service';
import { NotificationService } from '../../core/services/notification.service';
import * as EmployeeActions from './employee.actions';
import { selectCurrentPage, selectPageSize, selectSort, selectEmployeeFilters } from './employee.selectors';

@Injectable()
export class EmployeeEffects {

    private actions$ = inject(Actions);
    private apiService = inject(ApiService);
    private notificationService = inject(NotificationService);
    private store = inject(Store);

    loadEmployees$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.loadEmployees, EmployeeActions.setFilters, EmployeeActions.setPage,
                EmployeeActions.setPageSize, EmployeeActions.setSort),
            withLatestFrom(
                this.store.select(selectCurrentPage),
                this.store.select(selectPageSize),
                this.store.select(selectSort),
                this.store.select(selectEmployeeFilters)
            ),
            switchMap(([_, page, size, sort, filters]) =>
                this.apiService.getEmployees(page, size, sort.sort, sort.direction, filters).pipe(
                    map((response) => EmployeeActions.loadEmployeesSuccess({ page: response })),
                    catchError((error) =>
                        of(EmployeeActions.loadEmployeesFailure({
                            error: error.error?.message || 'Failed to load employees'
                        }))
                    )
                )
            )
        )
    );

    createEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.createEmployee),
            switchMap(({ employee }) =>
                this.apiService.createEmployee(employee).pipe(
                    map((created) => EmployeeActions.createEmployeeSuccess({ employee: created })),
                    catchError((error) =>
                        of(EmployeeActions.createEmployeeFailure({
                            error: error.error?.message || 'Failed to create employee'
                        }))
                    )
                )
            )
        )
    );

    updateEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.updateEmployee),
            switchMap(({ id, employee }) =>
                this.apiService.updateEmployee(id, employee).pipe(
                    map((updated) => EmployeeActions.updateEmployeeSuccess({ employee: updated })),
                    catchError((error) =>
                        of(EmployeeActions.updateEmployeeFailure({
                            error: error.error?.message || 'Failed to update employee'
                        }))
                    )
                )
            )
        )
    );

    deleteEmployee$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.deleteEmployee),
            switchMap(({ id }) =>
                this.apiService.deleteEmployee(id).pipe(
                    map(() => EmployeeActions.deleteEmployeeSuccess({ id })),
                    catchError((error) =>
                        of(EmployeeActions.deleteEmployeeFailure({
                            error: error.error?.message || 'Failed to delete employee'
                        }))
                    )
                )
            )
        )
    );

    crudSuccess$ = createEffect(() =>
        this.actions$.pipe(
            ofType(EmployeeActions.createEmployeeSuccess, EmployeeActions.updateEmployeeSuccess, EmployeeActions.deleteEmployeeSuccess),
            tap((action) => {
                if (action.type === EmployeeActions.createEmployeeSuccess.type) this.notificationService.showSuccess('Employee created successfully');
                else if (action.type === EmployeeActions.updateEmployeeSuccess.type) this.notificationService.showSuccess('Employee updated successfully');
                else this.notificationService.showSuccess('Employee deleted successfully');
            }),
            map(() => EmployeeActions.loadEmployees())
        )
    );
}
