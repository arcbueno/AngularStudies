import { Routes } from '@angular/router';
import { ativoExisteGuard } from './guards/ativo-existe.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/ativos-lista/ativos-lista').then((m) => m.AtivosLista),
  },
  {
    path: 'detalhe/:id',
    canActivate: [ativoExisteGuard],
    loadComponent: () => import('./pages/ativo-detalhe/ativo-detalhe').then((m) => m.AtivoDetalhe),
  },
  {
    path: 'novo',
    loadComponent: () => import('./pages/ativos-form/ativos-form').then((m) => m.AtivosForm),
  },
  { path: '**', redirectTo: '' },
];
