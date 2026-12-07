import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding() : les paramètres de l'url (:id, :title)
    // sont injectés directement dans les input() des composants routés.
    provideRouter(routes, withComponentInputBinding())
  ]
};
