import { Routes } from '@angular/router';

import { Home } from './routes/home/home'; 
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
 
export const routes: Routes = [
  {
    path: 'auth',
    component: AuthLayout,
    children: [
      // เดี๋ยวค่อยใส่ login
    ],
  },
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: 'home', component: Home },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  
  
];
