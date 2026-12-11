import type { Routes } from '@angular/router';

// UT4.5: rutas con carga perezosa (lazy loading) mediante loadComponent
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    // UT4.8: ruta con parámetro :id
    path: 'detalle/:id',
    loadComponent: () => import('./pages/detalle/detalle.page').then((m) => m.DetallePage),
  },
  {
    path: 'ajustes',
    loadComponent: () => import('./pages/ajustes/ajustes.page').then((m) => m.AjustesPage),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    // Cualquier URL desconocida vuelve a la lista
    path: '**',
    redirectTo: 'home',
  },
];
