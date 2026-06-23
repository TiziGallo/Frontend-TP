import { Routes } from '@angular/router';

import { TraductorComponent } from './components/traductor/traductor';
import { Historial } from './components/historial/historial';
import { PublicacionesList } from './components/publicaciones-list/publicaciones-list';
import { PublicacionForm } from './components/publicacion-form/publicacion-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'traductor',
    pathMatch: 'full'
  },
  {
    path: 'traductor',
    component: TraductorComponent
  },
  {
    path: 'historial',
    component: Historial
  },
  {
    path: 'publicaciones',
    component: PublicacionesList
  },
  {
    path: 'nueva-publicacion',
    component: PublicacionForm
  }
];