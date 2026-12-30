import { Routes } from '@angular/router';
import { Layout } from '@presentation/layouts/layout';
import { sfdTextsResolver } from '@presentation/pages/sfd/sfd-texts';

/** Each `title` is a key of `meta` in the translation files (see PageMetaStrategy). */
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('@presentation/pages/home/home').then((m) => m.Home),
        title: 'home',
      },
      {
        path: 'contacto',
        loadComponent: () => import('@presentation/pages/contact/contact').then((m) => m.Contact),
        title: 'contact',
      },
      {
        path: 'sfd-project',
        loadComponent: () => import('@presentation/pages/sfd/sfd').then((m) => m.Sfd),
        resolve: { texts: sfdTextsResolver },
        title: 'sfd',
      },
    ],
  },
  // Also catches the previous site's /home, /proyectos and /profile
  { path: '**', redirectTo: '' },
];
