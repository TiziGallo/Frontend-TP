import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransaccionService } from '../../services/transaccion';

@Component({
  selector: 'app-historial',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial.html',
})
export class HistorialComponent implements OnInit {
  transacciones: any[] = [];
  idiomaOrigenFiltro: string = '';
  idiomaDestinoFiltro: string = '';

  constructor(private transaccionService: TransaccionService) {}

  ngOnInit(): void {
    this.recuperarTodos();
  }

  recuperarTodos(): void {
    this.transaccionService.getTransacciones().subscribe({
      next: (data) => {
        this.transacciones = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  recuperarPorFiltro(): void {
    if (this.idiomaOrigenFiltro && this.idiomaDestinoFiltro) {
      this.transaccionService.getTransaccionesPorIdioma(this.idiomaOrigenFiltro, this.idiomaDestinoFiltro).subscribe({
        next: (data) => {
          this.transacciones = data;
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }
}