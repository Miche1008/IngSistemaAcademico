import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { DashboardComponent } from './components/dashboard/dashboard';
import { EstudiantesComponent } from './components/estudiantes/estudiantes';
import { ProfesoresComponent } from './components/profesores/profesores';
import { AsignarMateriasComponent } from './components/asignar-materias/asignar-materias';
import { MatriculaComponent } from './components/matricula/matricula';
import { EspecialidadesComponent } from './components/especialidades/especialidades';
import { RoleGuard } from './guards/role-guard';
import { MateriasProfesorComponent } from './components/materias-profesor/materias-profesor';
import { ReportesComponent } from './components/reportes/reportes';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () =>
      import('./auth/login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./auth/register/register').then((m) => m.Register),
  },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      { path: '', component: HomeComponent },
      {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Admin' }
      },
      {
        path: 'estudiantes',
        component: EstudiantesComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Admin' }
      },
      {
        path: 'profesores',
        component: ProfesoresComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Admin' }
      },
      {
        path: 'asignar-materias',
        component: AsignarMateriasComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Admin' }
      },
      {
        path: 'matricula',
        component: MatriculaComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: ['Admin', 'Estudiante'] }
      },
      {
        path: 'especialidades',
        component: EspecialidadesComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Admin' }
      },
      {
        path: 'materias-profesor',
        component: MateriasProfesorComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: 'Profesor' }
      },
      {
        path: 'reportes',
        component: ReportesComponent,
        canActivate: [RoleGuard],
        data: { expectedRole: ['Admin', 'Estudiante'] }
      }
    ],
  },
];
