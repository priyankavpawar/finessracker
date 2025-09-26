import { Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule} from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';


// import { HeaderComponent } from './components/header/header.component';
// import { FooterComponent } from './components/footer/footer.component';

export const routes: Routes = [

    { path: '', loadChildren: () => import('./pages/home/home-module').then(m => m.HomeModule) },
    { path: 'workouts', loadChildren: () => import('./pages/workouts/workouts-module').then(m => m.WorkoutsModule) },
    { path: 'progress', loadChildren: () => import('./pages/progress/progress-module').then(m => m.ProgressModule) },
    { path: 'settings', loadChildren: () => import('./pages/settins/settins-module').then(m => m.SettinsModule) },
    { path: '**', redirectTo: '' }

];
