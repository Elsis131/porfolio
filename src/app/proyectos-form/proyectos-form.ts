import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Proyectos } from '../services/proyectos';

@Component({
  selector: 'app-proyecto-form',
  imports: [ReactiveFormsModule],
  templateUrl: './proyectos-form.html',
  styleUrl: './proyectos-form.css',
  standalone: true

})
export class ProyectoForm {

  private formBuilder = inject(FormBuilder);

  constructor(private proyectosService: Proyectos) {}

  proyectoForm = this.formBuilder.group({
    nombre: ['', Validators.required],
    descripcion: ['', Validators.required],
    tecnologias: ['', Validators.required],
    url: ['', [
      Validators.required,
      Validators.pattern('https?://.+')
    ]]
  });


  get nombre() {
    return this.proyectoForm.get('nombre');
  }

  get descripcion() {
    return this.proyectoForm.get('descripcion');
  }

  get tecnologias() {
    return this.proyectoForm.get('tecnologias');
  }

  get url() {
    return this.proyectoForm.get('url');
  }


  guardarProyecto() {

    if (this.proyectoForm.invalid) {

      this.proyectoForm.markAllAsTouched();

      return;
    }

    const proyecto = {
      nombre: this.proyectoForm.value.nombre,
      descripcion: this.proyectoForm.value.descripcion,

      tecnologias: this.proyectoForm.value.tecnologias
        ?.split(',')
        .map(tecnologia => tecnologia.trim()),

      url: this.proyectoForm.value.url
    };


    this.proyectosService.addProyecto(proyecto).subscribe({

      next: (data) => {

        console.log('Proyecto agregado:', data);

        alert('Proyecto agregado correctamente.');

        this.proyectoForm.reset();
      },

      error: (error) => {

        console.error('Error al agregar el proyecto:', error);

        alert('No se pudo agregar el proyecto.');
      }

    });
  }
}