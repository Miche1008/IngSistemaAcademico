import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-estudiantes',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './estudiantes.html',
  styleUrls: ['./estudiantes.css'],
})
export class EstudiantesComponent implements OnInit {
  formulario!: FormGroup;
  estudiantes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      id: [0],
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      fechaNacimiento: ['', Validators.required],
      carrera: ['', Validators.required],
      fechaIngreso: ['', Validators.required],
    });

    this.cargarEstudiantes();
  }

  cargarEstudiantes() {
    this.http
      .get<any[]>('https://localhost:7215/api/estudiantes')
      .subscribe((data) => {
        this.estudiantes = data;
      });
  }

 guardar() {
  if (this.formulario.invalid) return;

  const estudiante = { ...this.formulario.value };

  estudiante.fechaNacimiento = new Date(estudiante.fechaNacimiento).toISOString();
  estudiante.fechaIngreso = new Date(estudiante.fechaIngreso).toISOString();

  if (estudiante.id === 0) {
    this.http.post('https://localhost:7215/api/estudiantes', estudiante).subscribe(() => {
      this.cargarEstudiantes();
      this.formulario.reset({ id: 0 });

      Swal.fire({
        icon: 'success',
        title: '¡Estudiante guardado!',
        text: 'El estudiante fue creado exitosamente.',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
    }, error => {
      console.error('Error al crear estudiante:', error);
    });
  } else {
    this.http.put(`https://localhost:7215/api/estudiantes/${estudiante.id}`, estudiante).subscribe(() => {
      this.cargarEstudiantes();
      this.formulario.reset({ id: 0 });

      Swal.fire({
        icon: 'success',
        title: '¡Estudiante actualizado!',
        text: 'Los datos se actualizaron correctamente.',
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false
      });
    });
  }
}

  editar(est: any) {
    this.formulario.patchValue(est);
  }

  eliminar(id: number) {
  Swal.fire({
    title: '¿Estás seguro?',
    text: "Esta acción no se puede deshacer.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar'
  }).then((result) => {
    if (result.isConfirmed) {
      this.http.delete(`https://localhost:7215/api/estudiantes/${id}`).subscribe(() => {
        this.cargarEstudiantes();
        Swal.fire({
                    icon: 'success',
                    title: 'Eliminado',
                    text: 'El estudiante ha sido eliminado.',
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
