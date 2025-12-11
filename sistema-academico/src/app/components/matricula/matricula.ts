import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { MatriculasService } from '../../services/matriculas.service';

@Component({
  selector: 'app-matricula',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './matricula.html',
  styleUrls: ['./matricula.css']
})
export class MatriculaComponent implements OnInit {
  formulario!: FormGroup;
  matriculas: any[] = [];
  estudiantes: any[] = [];
  materias: any[] = [];
  rolUsuario: string = '';
  estudianteIdUsuario: number | null = null; 
  estudianteNombreUsuario: string = '';

  constructor(
    private fb: FormBuilder,
    private matriculasService: MatriculasService,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
  this.rolUsuario = localStorage.getItem('rolUsuario') || '';
  this.estudianteIdUsuario = localStorage.getItem('estudianteId') ? +localStorage.getItem('estudianteId')! : null;

  this.formulario = this.fb.group({
    id: [0],
    estudianteId: [null],
    estudianteNombre: [{ value: '', disabled: true }],
    materiaId: [null, Validators.required],
    fechaMatricula: ['', Validators.required],
    periodo: ['', Validators.required]
  });

  if (this.rolUsuario === 'Admin') {
    this.formulario.get('estudianteId')?.setValidators(Validators.required);
    this.formulario.get('estudianteId')?.updateValueAndValidity();
    this.cargarEstudiantes();
    this.cargarMatriculas();
  } else if (this.rolUsuario === 'Estudiante') {
    const correo = localStorage.getItem('correoUsuario');
    if (correo) {
      this.http.get<any[]>('https://localhost:7215/api/estudiantes').subscribe(estudiantes => {
        const correoToken = correo.trim().toLowerCase();
        const estudiante = estudiantes.find(e => e.correo?.trim().toLowerCase() === correoToken);

        if (estudiante) {
          this.estudiantes = [estudiante];
          this.estudianteIdUsuario = estudiante.id;
          this.estudianteNombreUsuario = estudiante.nombre;

          this.formulario.patchValue({
            estudianteId: estudiante.id,
            estudianteNombre: estudiante.nombre
          });

          this.cargarMatriculas();
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se encontró información del estudiante con ese correo.',
          });
          this.matriculas = [];
        }
      });
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se encontró correo del usuario en localStorage.',
      });
      this.matriculas = [];
    }
  }

  this.cargarMaterias();
}

  cargarMatriculas() {
    this.matriculasService.getMatriculas().subscribe(data => {
      if (this.rolUsuario === 'Estudiante' && this.estudianteIdUsuario) {
        this.matriculas = data.filter(m => Number(m.estudianteId) === this.estudianteIdUsuario);
      } else {
        this.matriculas = data;
      }
    });
  }

  cargarEstudiantes() {
    this.http.get<any[]>('https://localhost:7215/api/estudiantes').subscribe(data => {
      this.estudiantes = data;
    });
  }

  cargarMaterias() {
    this.http.get<any[]>('https://localhost:7215/api/materias').subscribe(data => {
      this.materias = data.sort((a, b) => a.nombre.localeCompare(b.nombre));
    });
  }

  guardar() {
    if (this.formulario.invalid) return;

    const matricula = { ...this.formulario.getRawValue() };

    if (this.rolUsuario === 'Estudiante' && this.estudianteIdUsuario) {
      matricula.estudianteId = this.estudianteIdUsuario;
    }

    if (matricula.id && matricula.id !== 0) {
      this.matriculasService.updateMatricula(matricula.id, matricula).subscribe(() => {
        this.cargarMatriculas();
        this.formulario.reset({ id: 0, estudianteId: this.rolUsuario === 'Estudiante' ? this.estudianteIdUsuario : null });
        if (this.rolUsuario === 'Estudiante') {
          this.formulario.patchValue({ estudianteNombre: this.estudianteNombreUsuario });
        }
        Swal.fire({
          icon: 'success',
          title: 'Matrícula actualizada',
          text: 'La matrícula fue actualizada correctamente.',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      }, error => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo actualizar la matrícula.',
        });
      });
    } else {
      this.matriculasService.createMatricula(matricula).subscribe(() => {
        this.cargarMatriculas();
        this.formulario.reset({ id: 0, estudianteId: this.rolUsuario === 'Estudiante' ? this.estudianteIdUsuario : null });
        if (this.rolUsuario === 'Estudiante') {
          this.formulario.patchValue({ estudianteNombre: this.estudianteNombreUsuario });
        }
        Swal.fire({
          icon: 'success',
          title: 'Matrícula guardada',
          text: 'La matrícula fue creada correctamente.',
          timer: 2000,
          timerProgressBar: true,
          showConfirmButton: false
        });
      }, error => {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo guardar la matrícula.',
        });
      });
    }
  }

  editar(matricula: any) {
    this.formulario.patchValue({
      id: matricula.id,
      estudianteId: matricula.estudianteId,
      estudianteNombre: this.getNombreEstudiante(matricula.estudianteId),
      materiaId: matricula.materiaId,
      fechaMatricula: matricula.fechaMatricula.split('T')[0],
      periodo: matricula.periodo
    });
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
        this.matriculasService.deleteMatricula(id).subscribe(() => {
          this.cargarMatriculas();
          Swal.fire({
            icon: 'success',
            title: 'Eliminado',
            text: 'La matrícula ha sido eliminada.',
            timer: 2000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        });
      }
    });
  }

  cancelar() {
    this.formulario.reset({ id: 0, estudianteId: this.rolUsuario === 'Estudiante' ? this.estudianteIdUsuario : null });
    if (this.rolUsuario === 'Estudiante') {
      this.formulario.patchValue({ estudianteNombre: this.estudianteNombreUsuario });
    }
  }

  volverAlMenu() {
    this.router.navigate(['/home']);
  }

  getNombreEstudiante(id: number): string {
    const estudiante = this.estudiantes.find(e => e.id === id);
    return estudiante ? estudiante.nombre : '';
  }

  getNombreMateria(id: number): string {
    const materia = this.materias.find(m => m.id === id);
    return materia ? materia.nombre : '';
  }
}