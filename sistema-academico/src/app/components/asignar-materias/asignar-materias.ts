import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-asignar-materias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './asignar-materias.html',
  styleUrls: ['./asignar-materias.css']
})
export class AsignarMateriasComponent implements OnInit {
  formulario!: FormGroup;
  materias: any[] = [];
  profesores: any[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      id: [0],
      nombre: ['', Validators.required],
      codigo: ['', Validators.required],
      creditos: [0, [Validators.required, Validators.min(1)]],
      profesorId: [null, Validators.required]
    });

    this.cargarMaterias();
    this.cargarProfesores();
  }

  cargarMaterias() {
    this.http.get<any[]>('https://localhost:7215/api/materias')
      .subscribe(data => this.materias = data);
  }

  cargarProfesores() {
    this.http.get<any[]>('https://localhost:7215/api/profesores')
      .subscribe(data => this.profesores = data);
  }

  guardar() {
    if (this.formulario.invalid) return;

    const materia = { ...this.formulario.value };
    materia.profesorId = Number(materia.profesorId);

    if (materia.id && materia.id !== 0) {
      // Actualizar
      this.http.put(`https://localhost:7215/api/materias/${materia.id}`, materia)
        .subscribe(() => {
          this.cargarMaterias();
          this.formulario.reset({ id: 0 });

          Swal.fire({
            icon: 'success',
            title: 'Materia actualizada',
            text: 'La materia fue actualizada correctamente.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        }, error => {
          console.error('Error al actualizar la materia', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo actualizar la materia.',
          });
        });
    } else {

      this.http.post('https://localhost:7215/api/materias', materia)
        .subscribe(() => {
          this.cargarMaterias();
          this.formulario.reset({ id: 0 });

          Swal.fire({
            icon: 'success',
            title: 'Materia guardada',
            text: 'La materia fue creada correctamente.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        }, error => {
          console.error('Error al guardar la materia', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se pudo guardar la materia.',
          });
        });
    }
  }

  editar(materia: any) {
    this.formulario.patchValue(materia);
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
        this.http.delete(`https://localhost:7215/api/materias/${id}`).subscribe(() => {
          this.cargarMaterias();

          Swal.fire({
            icon: 'success',
            title: 'Eliminado',
            text: 'La materia ha sido eliminada.',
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
