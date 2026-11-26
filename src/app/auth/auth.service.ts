import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { API } from '../config/api.config';

export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
}

// Réponse de POST /Users/login (LoopBack) : "id" est le token.
export interface LoginResponse {
  readonly id: string;
  readonly ttl: number;
  readonly userId: number;
}

const TOKEN_KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  // Au démarrage on relit le token : on reste connecté après un F5
  private readonly tokenState = signal<string | null>(readToken());
  readonly token = this.tokenState.asReadonly();
  readonly isAuthenticated = computed(() => this.token() !== null);

  login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(API.login, credentials)
      .pipe(tap((response) => this.saveToken(response.id)));
  }

  logout(): void {
    if (this.token()) {
      // Invalide aussi le token côté serveur (le résultat n'est pas bloquant)
      this.http.post(API.logout, {}).subscribe({ error: () => undefined });
    }
    this.saveToken(null);
  }

  private saveToken(token: string | null): void {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      // localStorage indisponible (navigation privée stricte) : on garde le signal
    }
    this.tokenState.set(token);
  }
}

function readToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}
