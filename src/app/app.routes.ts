import { Routes } from '@angular/router';
import { login } from '../login/login';
import { Register } from '../register/register';
import { Control } from '../control/control'

export const routes: Routes = [
    {path:'login', component: login},
    {path:'register', component: Register},
    {path:'control', component: Control},
    
    {path:'', redirectTo:'login', pathMatch:'full'}
];
