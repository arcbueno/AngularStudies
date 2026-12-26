import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { APP_VERSION } from './tokens';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { erroInterceptor } from './interceptors/erro.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: APP_VERSION, useValue: '1.0.0' },
    provideHttpClient(withInterceptors([erroInterceptor])),
  ],
};
