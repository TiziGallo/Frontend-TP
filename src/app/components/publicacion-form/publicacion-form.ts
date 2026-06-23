import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PublicacionService } from '../../services/publicacion';

@Component({
  selector: 'app-publicacion-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './publicacion-form.html',
})
export class PublicacionFormComponent implements OnInit {
  publicacion: any = {
    titulo: '',
    contenido: '',
    imagenAsociada: '',
    fechaPublicacion: '',
    empleado: '',
    vigente: true
  };
  
  empleados: any[] = [];
  esEdicion: boolean = false;
  idPublicacion: string = '';

  constructor(
    private publicacionService: PublicacionService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarEmpleados();
    
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.esEdicion = true;
        this.idPublicacion = params['id'];
        this.cargarPublicacion(this.idPublicacion);
      } else {
        this.publicacion.fechaPublicacion = new Date().toISOString().split('T')[0];
      }
    });
  }

  cargarEmpleados(): void {
    this.publicacionService.getEmpleados().subscribe({
      next: (data) => {
        this.empleados = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  cargarPublicacion(id: string): void {
    this.publicacionService.getPublicacionPorId(id).subscribe({
      next: (data) => {
        this.publicacion = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.publicacion.imagenAsociada = reader.result as string;
      };
    }
  }

  guardar(): void {
    if (!this.publicacion.titulo || !this.publicacion.contenido || !this.publicacion.empleado) {
      alert('Por favor, complete los campos obligatorios.');
      return;
    }

    if (this.esEdicion) {
      this.publicacionService.updatePublicacion(this.idPublicacion, this.publicacion).subscribe({
        next: () => {
          this.router.navigate(['/publicaciones']);
        },
        error: (err) => {
          console.error(err);
        }
      });
    } else {
      this.publicacionService.createPublicacion(this.publicacion).subscribe({
        next: () => {
          this.router.navigate(['/publicaciones']);
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }
}