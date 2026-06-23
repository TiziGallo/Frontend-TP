import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PublicacionService {
  private urlPublicaciones = 'http://localhost:3000/api/publicaciones';
  private urlEmpleados = 'http://localhost:3000/api/empleados';

  constructor(private http: HttpClient) {}

  getPublicaciones(): Observable<any[]> {
    return this.http.get<any[]>(this.urlPublicaciones);
  }

  getPublicacionesFiltradas(titulo: string, vigente: string): Observable<any[]> {
    let params = new HttpParams();
    if (titulo) {
      params = params.set('titulo', titulo);
    }
    if (vigente !== '') {
      params = params.set('vigente', vigente);
    }
    return this.http.get<any[]>(this.urlPublicaciones, { params });
  }

  getPublicacionPorId(id: string): Observable<any> {
    return this.http.get<any>(`${this.urlPublicaciones}/${id}`);
  }

  createPublicacion(publicacion: any): Observable<any> {
    return this.http.post(this.urlPublicaciones, publicacion);
  }

  updatePublicacion(id: string, publicacion: any): Observable<any> {
    return this.http.put(`${this.urlPublicaciones}/${id}`, publicacion);
  }

  deletePublicacion(id: string): Observable<any> {
    return this.http.delete(`${this.urlPublicaciones}/${id}`);
  }

  getEmpleados(): Observable<any[]> {
    return this.http.get<any[]>(this.urlEmpleados);
  }
}