import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const erroInterceptor: HttpInterceptorFn = (req, next) => {
  const reqComHeader = req.clone({
    setHeaders: { 'X-App-Client': 'angular-studies' },
  });

  return next(reqComHeader).pipe(
    catchError((erro) => {
      console.error('Erro HTTP:', erro.status, erro.message);
      return throwError(() => erro);
    }),
  );
};
