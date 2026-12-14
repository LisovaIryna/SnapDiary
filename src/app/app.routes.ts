import { Routes } from '@angular/router';
import { Gallery } from './features/gallery/gallery';
import { Trash } from './features/trash/trash';

export const routes: Routes = [
    { path: '', redirectTo: 'gallery', pathMatch: 'full' },
    { path: 'gallery', component: Gallery },
    { path: 'trash', component: Trash }
];
