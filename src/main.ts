import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { Zona } from './app/zona/zona';

bootstrapApplication(Zona, appConfig)
  .catch((err) => console.error(err));
