import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransaccionService } from '../../services/transaccion';

@Component({
  selector: 'app-traductor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './traductor.html',
  styleUrls: ['./traductor.css']
})
export class TraductorComponent {
  textoOrigen: string = '';
  textoDestino: string = '';
  origen: string = 'es';
  destino: string = 'en';

  constructor(private transaccionService: TransaccionService) {}

  traducir(): void {
    if (!this.textoOrigen.trim()) {
      alert('Por favor, ingrese un texto para traducir.');
      return;
    }

    this.textoDestino = `[Traducción simulada al ${this.destino.toUpperCase()}] ${this.textoOrigen}`;

    const nuevaTransaccion = {
      textoOrigen: this.textoOrigen,
      textoDestino: this.textoDestino,
      sourceLanguage: this.origen,
      targetLanguage: this.destino
    };

    this.transaccionService.createTransaccion(nuevaTransaccion).subscribe({
      next: (res) => {
        console.log('Transacción guardada con éxito', res);
      },
      error: (err) => {
        console.error('Error al guardar la transacción:', err);
      }
    });
  }
}