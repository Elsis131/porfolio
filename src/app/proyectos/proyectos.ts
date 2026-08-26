import { Component, OnInit } from '@angular/core';
import { Proyectos } from '../services/proyectos';

@Component({
  selector: 'app-proyectos',
  imports: [],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class ProyectosComponent implements OnInit {

  proyecto_list: any[] | null = null;

  constructor(private ProyectosService: Proyectos) {}

  ngOnInit(): void {
    this.cargarProyectos();
  }

  cargarProyectos(): void {

    this.ProyectosService.getProyectosList().subscribe({

      next: (data: any[]) => {

        console.log('Proyectos cargados:', data);

        this.proyecto_list = data;

      },

      error: (error) => {

        console.error('Error al cargar los proyectos:', error);

      }

    });

  }

  eliminarProyecto(id: number): void {

    this.ProyectosService.deleteProyecto(id).subscribe({

      next: () => {

        this.cargarProyectos();

      },

      error: (error) => {

        console.error('Error al eliminar el proyecto:', error);

      }

    });

  }

}