import { Component, OnInit, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { Cv } from './cv.model';
import { CvService } from './cv.service';
import { AuthService } from '../auth/auth.service';
import { ToastService } from '../shared/toast.service';
import { CvImagePipe } from '../shared/cv-image.pipe';

// Page /cv/:id (TP2, ex. 3 et 4) : détail d'un CV + suppression via l'API.
@Component({
  selector: 'app-cv-details-page',
  imports: [RouterLink, CvImagePipe],
  templateUrl: './cv-details-page.component.html',
  styleUrl: './cv-details-page.component.css',
})
export class CvDetailsPageComponent implements OnInit {
  private readonly cvService = inject(CvService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  // Rempli automatiquement depuis l'URL grâce à withComponentInputBinding()
  readonly id = input.required<string>();
  readonly cv = signal<Cv | null>(null);
  readonly loading = signal(true);
  readonly deleting = signal(false);

  ngOnInit(): void {
    this.cvService.getCvById(Number(this.id())).subscribe((cv) => {
      this.cv.set(cv);
      this.loading.set(false);
    });
  }

  delete(cv: Cv): void {
    this.deleting.set(true);
    this.cvService.deleteCv(cv.id).subscribe({
      next: () => {
        this.toast.success(`${cv.firstname} ${cv.name} a été supprimé.`);
        this.router.navigate(['/cv']);
      },
      error: (err: HttpErrorResponse) => {
        this.deleting.set(false);
        if (err.status === 401) {
          // Token refusé ou expiré : on déconnecte et on renvoie au login
          this.auth.logout();
          this.toast.error('Session expirée : reconnectez-vous.');
          this.router.navigate(['/login'], {
            queryParams: { returnUrl: this.router.url },
          });
          return;
        }
        this.toast.error(
          err.status === 404
            ? "Ce CV n'existe pas dans l'API (CV de démonstration ?)."
            : 'La suppression a échoué.',
        );
      },
    });
  }
}
