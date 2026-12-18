import { Routes } from '@angular/router';
import { AccueilEvenements } from './pages/accueil-evenements/accueil-evenements';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full',
  },
  {
    path: 'evenements',
    component: AccueilEvenements,
  },
  {
    path: 'evenements/:id',
    loadComponent: () => import('./pages/detail-evenement/detail-evenement').then((m) => m.DetailEvenement),
  },

  //protected routes :
  {
    path: 'evenements/:id/reserver',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/reserver-evenement/reserver-evenement').then((m) => m.ReserverEvenement),
  },
  {
    path: 'mes-reservations',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/mes-reservations/mes-reservations').then((m) => m.MesReservations),
  },
  {
    path: 'organisateur/nouveau',
    canActivate: [authGuard, organisateurGuard],
    loadComponent: () => import('./pages/nouvel-evenement/nouvel-evenement').then((m) => m.NouvelEvenement),
  },
  {
    path: 'evenements/connexion',
    canActivate : [authGuard],
    loadComponent: () => import('./pages/connexion/connexion').then((m) => m.Connexion),
  },
  {
    path: '**',
    loadComponent: () => import('./pages/introuvable/introuvable').then(m => m.Introuvable)
  }
];
