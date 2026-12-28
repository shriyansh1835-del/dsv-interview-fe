import { Routes } from '@angular/router';
import { TaskComponent } from './task-component/task-component';
import { TaskFormComponent } from './task-form-component/task-form-component';

export const routes: Routes = [
    {path: "", redirectTo: "tasks", pathMatch: "full"},
    {path: "tasks", component: TaskComponent},
    {path: "createTask", component: TaskFormComponent},
    {path: "editTask/:id", component: TaskFormComponent}
];
