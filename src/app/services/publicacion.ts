import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PublicacionService {

  private api = 'http://localhost:3000/publicaciones';

  constructor(private http: HttpClient) {}

  obtenerTodas() {
    return this.http.get(this.api);
  }

  buscar(titulo: string, vigente: boolean) {
    return this.http.get(
      `${this.api}/buscar?titulo=${titulo}&vigente=${vigente}`
    );
  }

  crear(data: any) {
    return this.http.post(this.api, data);
  }

  eliminar(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}