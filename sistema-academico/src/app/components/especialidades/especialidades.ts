import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { EspecialidadesService } from '../../services/especialidades.service';

@Component({
  selector: 'app-especialidades',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './especialidades.html',
  styleUrls: ['./especialidades.css']
})
export class EspecialidadesComponent implements OnInit {
  formulario!: FormGroup;
  especialidades: any[] = [];

  constructor(
    private fb: FormBuilder,
    private especialidadesService: EspecialidadesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      id: [0],
      nombre: ['', Validators.required],
    });

    this.cargarEspecialidades();
  }

  cargarEspecialidades() {
    this.especialidadesService.getEspecialidades().subscribe(data => {
      this.especialidades = data;
    });
  }

  guardar() {
    if (this.formulario.invalid) return;

    const especialidad = this.formulario.value;

    if (especialidad.id && especialidad.id !== 0) {
      this.especialidadesService.updateEspecialidad(especialidad.id, especialidad).subscribe({
        next: () => {
          this.cargarEspecialidades();
          this.formulario.reset({ id: 0 });
          Swal.fire({
            icon: 'success',
            title: 'Carrera actualizada',
            text: 'La carrera fue actualizada correctamente.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo actualizar la carrera.',
          });
        }
      });
    } else {
      this.especialidadesService.createEspecialidad(especialidad).subscribe({
        next: () => {
          this.cargarEspecialidades();
          this.formulario.reset({ id: 0 });
          Swal.fire({
            icon: 'success',
            title: 'Carrera guardada',
            text: 'La carrera fue creada correctamente.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo guardar la carrera.',
          });
        }
      });
    }
  }

  editar(especialidad: any) {
    this.formulario.patchValue(especialidad);
  }

  eliminar(id: number) {
    Swal.fire({
      title: '¿Está seguro?',
      text: 'Esta acción no se puede deshacer.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then(result => {
      if (result.isConfirmed) {
        this.especialidadesService.deleteEspecialidad(id).subscribe(() => {
          this.cargarEspecialidades();
          Swal.fire({
            icon: 'success',
            title: 'Eliminado',
            text: 'La carrera ha sido eliminada.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        });
      }
    });
  }

  cancelar() {
    this.formulario.reset({ id: 0 });
  }

  volverAlMenu() {
    this.router.navigate(['/home']);
  }
}