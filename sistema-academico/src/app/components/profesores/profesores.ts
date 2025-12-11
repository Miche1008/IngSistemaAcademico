import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

import { ProfesoresService } from '../../services/profesores.service';
import { EspecialidadesService } from '../../services/especialidades.service';
import { Profesor } from '../../models/profesor.model';
import { Especialidad } from '../../models/especialidad.model';

@Component({
  selector: 'app-profesores',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './profesores.html',
  styleUrls: ['./profesores.css'],
})
export class ProfesoresComponent implements OnInit {
  formulario!: FormGroup;
  profesores: Profesor[] = [];
  especialidades: Especialidad[] = [];
  editando = false;

  constructor(
    private fb: FormBuilder,
    private profesoresService: ProfesoresService,
    private especialidadesService: EspecialidadesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      id: [0],
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required],
      especialidadId: [null, Validators.required],
    });

    this.cargarProfesores();
    this.cargarEspecialidades();
  }

  cargarProfesores(): void {
    this.profesoresService.getProfesores().subscribe(data => {
      this.profesores = data;
    });
  }

  cargarEspecialidades(): void {
    this.especialidadesService.getEspecialidades().subscribe(data => {
      this.especialidades = data;
    });
  }

  guardar(): void {
    if (this.formulario.invalid) return;

    const profesor: Profesor = this.formulario.value;

    if (this.editando) {
      this.profesoresService.updateProfesor(profesor.id, profesor).subscribe(() => {
        this.cargarProfesores();
        this.cancelar();

        Swal.fire({
          icon: 'success',
          title: 'Actualizado',
          text: 'El profesor ha sido actualizado correctamente',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      });
    } else {
      this.profesoresService.createProfesor(profesor).subscribe(() => {
        this.cargarProfesores();
        this.formulario.reset({ id: 0 });

        Swal.fire({
          icon: 'success',
          title: 'Creado',
          text: 'El profesor ha sido creado exitosamente',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      });
    }
  }

  editar(profesor: Profesor): void {
    this.formulario.patchValue(profesor);
    this.editando = true;
  }

  eliminar(id: number): void {
  Swal.fire({
    title: '¿Está seguro?',
    text: "Esta acción no se puede deshacer.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      this.profesoresService.deleteProfesor(id).subscribe(() => {
        this.cargarProfesores();
        Swal.fire({
          icon: 'success',
          title: 'Eliminado',
          text: 'El profesor ha sido eliminado.',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      });
    }
  });
}

  cancelar(): void {
    this.formulario.reset({ id: 0 });
    this.editando = false;
  }

  volverAlMenu(): void {
    this.router.navigate(['/home']);
  }

  getNombreEspecialidad(id: number): string {
    const esp = this.especialidades.find(e => e.id === id);
    return esp ? esp.nombre : 'No definida';
  }
}