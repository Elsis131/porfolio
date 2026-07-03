import { Routes } from '@angular/router';
import { SobreMi } from './sobre-mi/sobre-mi';
import {  ProyectosComponent } from './proyectos/proyectos';
import { Contactos } from './contactos/contactos';

export const routes: Routes = [
{
    path: "sobre-mi", component: SobreMi
},
{
    path: "proyectos", component: ProyectosComponent
},
{
    path: "contactos", component: Contactos
}
];
