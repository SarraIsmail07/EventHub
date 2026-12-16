import { Routes } from '@angular/router';
import { AccueilEvenements } from './pages/accueil-evenements/accueil-evenements';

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
];
