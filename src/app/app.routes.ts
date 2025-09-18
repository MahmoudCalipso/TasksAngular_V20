import { Routes } from '@angular/router';
import {TasksList} from './tasks-list/tasks-list';
import {TaskForm} from './task-form/task-form';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TasksList },
  { path: 'tasks/create', component: TaskForm },
  { path: 'tasks/edit/:id', component: TaskForm },
];
