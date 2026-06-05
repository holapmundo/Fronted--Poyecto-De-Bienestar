import { Routes } from '@angular/router';

import { HomeUsuarios } from './login/home-usuarios/home-usuarios';
import { HomeAprendiz } from './aprendiz/home-aprendiz/home-aprendiz';
import { HomeAdmin } from './administrador/home-admin/home-admin';
import { DeclaracionJuramentada } from './formularios/declaracion-juramentada/declaracion-juramentada';

export const routes: Routes = [
  { path: '', redirectTo: 'admin', pathMatch: 'full' },
  { path: 'admin', component: HomeAdmin },
  { path: 'aprendiz', component: HomeAprendiz },
  { path: 'declaracion', component: DeclaracionJuramentada }
];
