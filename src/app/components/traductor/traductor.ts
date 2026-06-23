import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

import { TransaccionService } from '../../services/transaccion';

@Component({
  selector: 'app-traductor',
  imports: [CommonModule, FormsModule],
  templateUrl: './traductor.html',
  styleUrl: './traductor.css'
})
export class TraductorComponent {

  texto = '';
  origen = 'es';
  destino = 'en';
  resultado = '';

  constructor(
    private http: HttpClient,
    private transaccionService: TransaccionService
  ) {}

  traducir() {

    const body = {
      q: this.texto,
      source: this.origen,
      target: this.destino,
      format: 'text'
    };

    this.http.post<any>(
      'https://libretranslate.de/translate',
      body
    )
    .subscribe({
      next: (resp) => {

        this.resultado = resp.translatedText;

        const registro = {
          monedaOrigen: this.origen,
          cantidadOrigen: 1,
          monedaDestino: this.destino,
          cantidadDestino: 1,
          emailCliente: 'alumno@tp.com',
          tasaConversion: 1
        };

        this.transaccionService
          .crear(registro)
          .subscribe();
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}