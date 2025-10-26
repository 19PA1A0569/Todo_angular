import { Routes } from '@angular/router';
import {PostDeleteComponent} from './post-delete/post-delete.component';
import {Todo} from './todo/todo';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path:'add', component: PostDeleteComponent },
  { path:'home', component: Todo }
];
