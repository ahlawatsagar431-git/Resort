import { Routes } from '@angular/router';
import { ResortComponent } from './resort/resort';
import { AllresortsComponent } from './allresorts/allresorts.component';

export const routes: Routes = [
    { path: '', component: ResortComponent },
    { path: 'explore', component: AllresortsComponent }
];
