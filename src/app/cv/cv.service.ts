import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, of } from 'rxjs';
import { API } from '../config/api.config';
import { ToastService } from '../shared/toast.service';
import { Cv } from './cv.model';
import { FAKE_CVS } from './fake-cvs';

// Seul endroit qui sait d'où viennent les CV : les composants ne font que demander.
@Injectable({ providedIn: 'root' })
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);

  getCvs(): Observable<readonly Cv[]> {
    return this.http.get<Cv[]>(API.cvs).pipe(
      catchError(() => {
        this.toast.error(
          "Problème d'accès à l'API : affichage des CV de démonstration.",
        );
        return of(FAKE_CVS);
      }),
    );
  }

  getCvById(id: number): Observable<Cv | null> {
    return this.http.get<Cv>(`${API.cvs}/${id}`).pipe(
      catchError(() => {
        const fake = FAKE_CVS.find((cv) => cv.id === id) ?? null;
        this.toast.error(
          fake
            ? "Problème d'accès à l'API : affichage du CV de démonstration."
            : 'Ce CV est introuvable.',
        );
        return of(fake);
      }),
    );
  }

  // Le token est ajouté automatiquement par authInterceptor.
  deleteCv(id: number): Observable<unknown> {
    return this.http.delete(`${API.cvs}/${id}`);
  }
}
