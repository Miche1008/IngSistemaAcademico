import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';

// Importar Chart.js y sus componentes para registrar
import { Chart, registerables } from 'chart.js';

// Registrar todos los componentes necesarios para Chart.js
Chart.register(...registerables);

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
