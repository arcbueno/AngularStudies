import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AtivosService } from '../services/ativo';

export const ativoExisteGuard: CanActivateFn = (route) => {
  const ativosService = inject(AtivosService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (ativosService.getById(id)) {
    return true;
  }
  return router.createUrlTree(['/']);
};
