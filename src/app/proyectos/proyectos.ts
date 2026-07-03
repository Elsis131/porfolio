import { Component } from '@angular/core';
import { Proyectos } from '../services/proyectos';


@Component({
  selector: 'app-proyectos',
  imports: [],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class ProyectosComponent {

proyecto_list:any
constructor(private ProyectosService:Proyectos)  
{
  this.ProyectosService.getProyectosList().subscribe({
    next: ( data:any) => 
      { console.log(data);
        this.proyecto_list= data.proyectos;
      },
    error: (error) => console.error(error),
    complete: () => console.info('complete')
   });
  }
}




