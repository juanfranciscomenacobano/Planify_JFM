import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/auth/login/login.component';
import { SigninComponent } from './components/auth/signin/signin.component';
import { TasklistComponent } from './components/task/tasklist/tasklist.component';
import { TaskformComponent } from './components/task/taskform/taskform.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';

export const routes: Routes = [
    {path:"home",component:HomeComponent},
    {path:"login",component:LoginComponent},
    {path:"signin",component:SigninComponent},
    {path:"task-list",component:TasklistComponent},
    {path:"task-form",component:TaskformComponent},
    {path:"dashcoard",component:DashboardComponent}

];
