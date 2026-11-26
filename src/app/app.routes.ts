import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './auth/auth.guards';

// Chaque page est chargée à la demande (lazy loading) : loadComponent.
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cv' },
  {
    path: 'color',
    title: 'Couleurs',
    loadComponent: () =>
      import('./color/color.component').then((m) => m.ColorComponent),
  },
  {
    path: 'ttc',
    title: 'Calcul TTC',
    loadComponent: () => import('./ttc/ttc.component').then((m) => m.TtcComponent),
  },
  {
    path: 'cv',
    title: 'CVTech',
    loadComponent: () => import('./cv/cv.component').then((m) => m.CvComponent),
  },
  {
    path: 'cv/:id',
    title: 'Détail du CV',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./cv/cv-details-page.component').then(
        (m) => m.CvDetailsPageComponent,
      ),
  },
  {
    path: 'mini-word',
    title: 'Mini Word',
    loadComponent: () =>
      import('./mini-word/mini-word.component').then((m) => m.MiniWordComponent),
  },
  {
    path: 'rainbow',
    title: 'Arc-en-ciel',
    loadComponent: () =>
      import('./rainbow/rainbow.component').then((m) => m.RainbowComponent),
  },
  {
    path: 'todo',
    title: 'Todo',
    loadComponent: () => import('./todo/todo.component').then((m) => m.TodoComponent),
  },
  {
    path: 'week-todo',
    title: 'WeekTodo',
    loadComponent: () =>
      import('./todo/week-todo.component').then((m) => m.WeekTodoComponent),
  },
  {
    path: 'login',
    title: 'Connexion',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./auth/login.component').then((m) => m.LoginComponent),
  },
  { path: '**', redirectTo: 'cv' },
];
