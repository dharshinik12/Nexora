import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map, take } from 'rxjs/operators';
import { selectIsLoggedIn } from '../../store/auth/auth.selectors';

export const authGuard: CanActivateFn = () => {
    const store = inject(Store);
    const router = inject(Router);

    return store.select(selectIsLoggedIn).pipe(
        take(1),
        map((isLoggedIn) => {
            if (isLoggedIn) return true;
            router.navigate(['/auth/login']);
            return false;
        })
    );
};

export const guestGuard: CanActivateFn = () => {
    const store = inject(Store);
    const router = inject(Router);

    return store.select(selectIsLoggedIn).pipe(
        take(1),
        map((isLoggedIn) => {
            if (!isLoggedIn) return true;
            router.navigate(['/dashboard']);
            return false;
        })
    );
};
