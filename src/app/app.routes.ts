import { Routes } from '@angular/router';
import { HomeUsuarios } from './login/home-usuarios/home-usuarios';
import { HomeAprendiz } from './aprendiz/home-aprendiz/home-aprendiz';
import { PerfilAprendizComponent } from './aprendiz/perfil-aprendiz/perfil-aprendiz';
import { InfoConvocatoriaComponent } from './aprendiz/informacion-convocatorias/informacion-convocatorias';
import { MenuForm } from './formularios/menu-form/menu-form';
import { HomeAdmin } from './administrador/home-admin/home-admin';
import { ListadoAprendices } from './administrador/listado-aprendices/listado-aprendices';
import { SubirConvocatoria } from './administrador/subir-convocatoria/subir-convocatoria';

// RUTAS PRINCIPALES
export const routes: Routes = [
  {
    path: '',
    component: HomeUsuarios
  },
  {
    path: 'aprendiz/home-aprendiz',
    component: HomeAprendiz
  },
  {
    path: 'administrador/home-admin',
    component: HomeAdmin
  },
  // RUTAS DEL MENU EN APRENDIZ
  {
    path: 'aprendiz/perfil-aprendiz',
    component: PerfilAprendizComponent
  },
  {
    path: 'aprendiz/informacion-convocatorias',
    component: InfoConvocatoriaComponent
  },
  // RUTAS DE FORMULARIOS
  {
    path: 'formularios/menu-form',
    component: MenuForm
  },
  // APP RUTAS ADMINISTRADOR

  {
    path: 'administrador/listado-aprendices',
    component: ListadoAprendices
  },
  {
    path: 'administrador/subir-convocatoria',
    component: SubirConvocatoria
  }

  ];