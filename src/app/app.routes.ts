import { Routes } from '@angular/router';
import { SobreMi } from './sobre-mi/sobre-mi';
import {  ProyectosComponent } from './proyectos/proyectos';
import { Contactos } from './contactos/contactos';
import { Registro } from '../registro/registro';
import { ProyectoForm } from './proyectos-form/proyectos-form';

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
,
{
    path: "registro", component: Registro

},
{
    path: "proyectos-form", component: ProyectoForm
}

]