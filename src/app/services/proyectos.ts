import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Proyectos {

  private urlapi: string = 'http://localhost:3000/proyectos';
//se puede usar get o se puede usar obtener
  constructor(private http: HttpClient) {}

  getProyectosList(): Observable<any[]> {
    return this.http.get<any>(this.urlapi).pipe(
      map((response) => Array.isArray(response) ? response : response?.proyectos ?? [])
    );
  }

  addProyecto(proyecto: any): Observable<any> {
    return this.http.post<any>(this.urlapi, proyecto);
  }

  updateProyecto(id: number, proyecto: any): Observable<any> {
    return this.http.put<any>(`${this.urlapi}/${id}`, proyecto);
  }

  deleteProyecto(id: number): Observable<any> {
    return this.http.delete<any>(`${this.urlapi}/${id}`);
  }
}
   
  

