import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { ApiService } from '../../core/services/api.service';
import * as DashboardActions from './dashboard.actions';

@Injectable()
export class DashboardEffects {

    private actions$ = inject(Actions);
    private apiService = inject(ApiService);

    loadStats$ = createEffect(() =>
        this.actions$.pipe(
            ofType(DashboardActions.loadStats),
            switchMap(() =>
                this.apiService.getDashboardStats().pipe(
                    map((stats) => DashboardActions.loadStatsSuccess({ stats })),
                    catchError((error) =>
                        of(DashboardActions.loadStatsFailure({
                            error: error.error?.message || 'Failed to load dashboard stats'
                        }))
                    )
                )
            )
        )
    );
}
