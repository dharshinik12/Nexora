import { createAction, props } from '@ngrx/store';
import { DashboardStats } from '../../core/models';

export const loadStats = createAction('[Dashboard] Load Stats');
export const loadStatsSuccess = createAction('[Dashboard] Load Stats Success', props<{ stats: DashboardStats }>());
export const loadStatsFailure = createAction('[Dashboard] Load Stats Failure', props<{ error: string }>());
