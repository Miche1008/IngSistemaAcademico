import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-materias-profesor',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ReactiveFormsModule],
  templateUrl: './materias-profesor.html',
  styleUrls: ['./materias-profesor.css']
})
export class MateriasProfesorComponent implements OnInit {

  correoProfesor: string = '';
  materias: any[] = [];
  estudiantesMatriculados: any[] = [];
  formularioNotas!: FormGroup;

  materiaSeleccionadaId: number | null = null;
  materiaSeleccionada: any = null;

  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.correoProfesor = localStorage.getItem('correoUsuario') || '';

    this.formularioNotas = this.fb.group({
      nota: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
      estado: ['', Validators.required]
    });

    this.cargarMaterias();
  }

  cargarMaterias(): void {
    this.http.get<any[]>(`https://localhost:7215/api/matriculas/materias-por-profesor/${this.correoProfesor}`)
      .subscribe(data => {
        this.materias = data;
      });
  }

  seleccionarMateria(id: number): void {
    this.materiaSeleccionadaId = id;
    this.cargarEstudiantes(id);
  }

  cargarEstudiantes(materiaId: number): void {
    this.http.get<any[]>(`https://localhost:7215/api/matriculas/estudiantes-por-materia/${materiaId}`)
      .subscribe(data => {
        this.estudiantesMatriculados = data.map(est => ({
          ...est,
          formulario: this.fb.group({
            nota: [est.nota ?? null, [Validators.required, Validators.min(0), Validators.max(100)]],
            estado: [est.estado ?? '', Validators.required]
          })
        }));
      });
  }

  guardarNota(estudiante: any, index: number): void {
  const formGroup = this.estudiantesMatriculados[index].formulario;
  if (formGroup.invalid) return;

  const notaFinal = formGroup.value;

  this.http.put(`https://localhost:7215/api/matriculas/${estudiante.matriculaId}/nota`, notaFinal)
    .subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: '¡Nota guardada!',
          text: `La nota de ${estudiante.estudianteNombre} fue actualizada correctamente.`,
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      },
      error: error => {
        console.error('Error al actualizar nota:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo guardar la nota. Por favor, inténtelo de nuevo.',
          confirmButtonText: 'Aceptar'
        });
      }
    });
}

  volverAlMenu(): void {
    this.router.navigate(['/home']);
  }
}