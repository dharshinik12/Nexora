import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectUserRole } from '../../store/auth/auth.selectors';
import { RoleName } from '../models';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
    const store = inject(Store);
    const router = inject(Router);
    const requiredRoles: RoleName[] = route.data['roles'] || [];

    return store.select(selectUserRole).pipe(
        take(1),
        map((userRole) => {
            if (!userRole || !requiredRoles.includes(userRole)) {
                router.navigate(['/dashboard']);
                return false;
            }
            return true;
        })
    );
};
