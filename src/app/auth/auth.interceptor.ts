import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API } from '../config/api.config';
import { AuthService } from './auth.service';

// TP2, ex. 14 : ajoute le token à chaque requête vers NOTRE API si l'utilisateur
// est connecté. Les requêtes ne sont pas modifiables : on en crée une copie (clone).
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).token();
  if (!token || !req.url.startsWith(API.base)) return next(req);
  return next(req.clone({ headers: req.headers.set('Authorization', token) }));
};
