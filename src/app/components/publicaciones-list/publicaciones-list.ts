import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PublicacionService } from '../../services/publicacion';

@Component({
  selector: 'app-publicaciones-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './publicaciones-list.html',
})
export class PublicacionesListComponent implements OnInit {
  publicaciones: any[] = [];
  tituloFiltro: string = '';
  vigenteFiltro: string = '';

  constructor(private publicacionService: PublicacionService) {}

  ngOnInit(): void {
    this.listarTodas();
  }

  listarTodas(): void {
    this.publicacionService.getPublicaciones().subscribe({
      next: (data) => {
        this.publicaciones = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  buscar(): void {
    this.publicacionService.getPublicacionesFiltradas(this.tituloFiltro, this.vigenteFiltro).subscribe({
      next: (data) => {
        this.publicaciones = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  limpiar(): void {
    this.tituloFiltro = '';
    this.vigenteFiltro = '';
    this.listarTodas();
  }

  eliminar(id: string): void {
    if (confirm('¿Está seguro de que desea eliminar esta publicación?')) {
      this.publicacionService.deletePublicacion(id).subscribe({
        next: () => {
          this.buscar();
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }
}