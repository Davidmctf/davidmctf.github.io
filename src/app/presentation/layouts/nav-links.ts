export interface NavLink {
  readonly label: string;
  readonly icon: string;
  readonly path: string;
  readonly fragment?: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: 'nav.home', icon: 'pi pi-home', path: '/' },
  { label: 'nav.aboutme', icon: 'pi pi-user', path: '/', fragment: 'aboutme' },
  { label: 'nav.experience', icon: 'pi pi-briefcase', path: '/', fragment: 'experience' },
  { label: 'nav.sfd', icon: 'pi pi-sitemap', path: '/sfd-project' },
  { label: 'nav.contact', icon: 'pi pi-envelope', path: '/contacto' },
];
