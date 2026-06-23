import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TransaccionService {
  private apiUrl = 'http://localhost:3000/api/transacciones'; 

  constructor(private http: HttpClient) {}

  createTransaccion(transaccion: any): Observable<any> {
    return this.http.post(this.apiUrl, transaccion);
  }

  getTransacciones(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getTransaccionesPorIdioma(origen: string, destino: string): Observable<any[]> {
    let params = new HttpParams()
      .set('origen', origen)
      .set('destino', destino);
    return this.http.get<any[]>(this.apiUrl, { params });
  }
}