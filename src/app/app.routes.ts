import { Routes } from '@angular/router';
import { LandingComponent }   from './features/landing/landing.component';
import { LoginComponent }     from './features/login/login.component';
import { RegisterComponent }  from './features/register/register.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '',          component: LandingComponent   },
  { path: 'login',     component: LoginComponent     },
  { path: 'register',  component: RegisterComponent  },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**',        redirectTo: ''                },
];