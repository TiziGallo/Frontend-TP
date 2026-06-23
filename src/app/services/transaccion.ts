import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TransaccionService {

  private api = 'http://localhost:3000/transacciones';

  constructor(private http: HttpClient) {}

  crear(data: any) {
    return this.http.post(this.api, data);
  }

  obtenerTodas() {
    return this.http.get(this.api);
  }

  filtrar(origen: string, destino: string) {
    return this.http.get(
      `${this.api}/filtro/${origen}/${destino}`
    );
  }
}