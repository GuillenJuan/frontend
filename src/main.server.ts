import { bootstrapApplication, type BootstrapContext } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

// IMPORTANTE: aceptar el BootstrapContext que Angular pasa en SSR
export default function bootstrap(context: BootstrapContext) {
  return bootstrapApplication(App, config, context);
}