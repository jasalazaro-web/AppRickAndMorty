import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { appConfig } from './app.config'; // Traemos la configuración que ya hiciste

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering() // Esto le dice que es para el servidor
  ]
};


export const config = mergeApplicationConfig(appConfig, serverConfig);