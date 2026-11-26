import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

// TP2, ex. 13 : route réservée aux utilisateurs connectés.
export const authGuard: CanActivateFn = (_route, state) => {
  if (inject(AuthService).isAuthenticated()) return true;
  return inject(Router).createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};

// TP2, ex. 13 : une personne déjà connectée ne peut pas revenir au login.
export const guestGuard: CanActivateFn = () =>
  inject(AuthService).isAuthenticated()
    ? inject(Router).createUrlTree(['/cv'])
    : true;
