import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Home } from './home/home';
import { Footer } from './footer/footer';
import { Nav } from './nav/nav';
import { SobreMi } from './sobre-mi/sobre-mi';
import { Contactos } from './contactos/contactos';
import { ProyectosComponent } from './proyectos/proyectos';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Home,Footer,Nav,SobreMi,Contactos,ProyectosComponent
    
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Proyecto_Portfolio');
}
