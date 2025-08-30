import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent 
  },
  {
    path: 'places',
    loadChildren: () => import('./features/places/places.routes').then(m => m.PLACES_ROUTES)
  }
];
