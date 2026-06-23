import { Routes } from '@angular/router';
import { HistorialComponent } from './components/historial/historial';
import { TraductorComponent } from './components/traductor/traductor';
import { PublicacionesListComponent } from './components/publicaciones-list/publicaciones-list';
import { PublicacionFormComponent } from './components/publicacion-form/publicacion-form';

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
    component: HistorialComponent
  },
  {
    path: 'publicaciones',
    component: PublicacionesListComponent
  },
  {
    path: 'nueva-publicacion',
    component: PublicacionFormComponent
  }
];