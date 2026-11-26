import { Component, inject, input, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';
import { BlacklistEmailValidatorDirective } from './blacklist-email.validator';
import { ToastService } from '../shared/toast.service';

// TP2, ex. 5 à 8 et 12 : formulaire template-driven + login via l'API.
@Component({
  selector: 'app-login',
  imports: [FormsModule, BlacklistEmailValidatorDirective],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  // ?returnUrl=/cv/1334 posé par authGuard, lu grâce à withComponentInputBinding()
  readonly returnUrl = input<string>();
  readonly email = signal('');
  readonly password = signal('');
  readonly loading = signal(false);
  readonly error = signal('');

  login(form: NgForm): void {
    if (form.invalid) return;
    this.loading.set(true);
    this.error.set('');
    this.auth
      .login({ email: this.email().trim(), password: this.password() })
      .subscribe({
        next: () => {
          this.toast.success('Connexion réussie.');
          this.router.navigateByUrl(this.safeReturnUrl());
        },
        error: (err: HttpErrorResponse) => {
          this.loading.set(false);
          this.error.set(
            err.status === 401
              ? 'Email ou mot de passe incorrect.'
              : 'Connexion impossible : le serveur ne répond pas.',
          );
        },
      });
  }

  // On ne redirige que vers une page de l'application (pas vers un autre site)
  private safeReturnUrl(): string {
    const url = this.returnUrl();
    return url && url.startsWith('/') && !url.startsWith('//') ? url : '/cv';
  }
}
