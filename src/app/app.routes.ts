import { Routes } from '@angular/router';
import { Layout } from '@presentation/layouts/layout';
import { sfdTextsResolver } from '@presentation/pages/sfd/sfd-texts';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('@presentation/pages/home/home').then((m) => m.Home),
        title: 'David Muñoz Cruz | Full Stack Developer',
      },
      {
        path: 'contacto',
        loadComponent: () => import('@presentation/pages/contact/contact').then((m) => m.Contact),
        title: 'Contacto | David Muñoz Cruz',
      },
      {
        path: 'sfd-project',
        loadComponent: () => import('@presentation/pages/sfd/sfd').then((m) => m.Sfd),
        resolve: { texts: sfdTextsResolver },
        title: 'SFD | David Muñoz Cruz',
      },
    ],
  },
  // Also catches the previous site's /home, /proyectos and /profile
  { path: '**', redirectTo: '' },
];
