import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { ToastService } from '../shared/toast.service';

interface NavLink {
  readonly path: string;
  readonly label: string;
}

// TP2, ex. 2 : le Header affiche tous les liens ; le router affiche le composant associé.
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  readonly links: readonly NavLink[] = [
    { path: '/color', label: 'Couleurs' },
    { path: '/ttc', label: 'Calcul TTC' },
    { path: '/cv', label: 'CVTech' },
    { path: '/mini-word', label: 'Mini Word' },
    { path: '/rainbow', label: 'Arc-en-ciel' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'WeekTodo' },
  ];

  logout(): void {
    this.auth.logout();
    this.toast.info('Vous êtes déconnecté.');
    this.router.navigate(['/login']);
  }
}
