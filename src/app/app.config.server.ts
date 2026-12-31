import { ApplicationConfig, mergeApplicationConfig } from '@angular/core';
import { provideServerRendering, RenderMode, withRoutes } from '@angular/ssr';
import { TRANSLOCO_LOADER } from '@jsverse/transloco';
import { StaticTranslateLoader } from '@infrastructure/i18n/static-translate-loader.service';
import { appConfig } from './app.config';

/** Only runs during the build, which writes one HTML file per route. There is no server. */
export const serverConfig: ApplicationConfig = mergeApplicationConfig(appConfig, {
  providers: [
    provideServerRendering(withRoutes([{ path: '**', renderMode: RenderMode.Prerender }])),
    { provide: TRANSLOCO_LOADER, useExisting: StaticTranslateLoader },
  ],
});
