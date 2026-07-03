import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
 
export class Proyectos {
  private urlapi:string ="http://localhost:3000/proyectos";
  //se puede usar get o se puede usar obtener

  constructor(private http:HttpClient)
  {

  }
  getProyectosList(): Observable<any> //OBLIGATORIO se deja como observable  para que quede escuchando hasta 
  // que se le solicite en el componente se trabaja con subscribciones al json
  {
    return this.http.get(this.urlapi);
  }

  }
   
  

