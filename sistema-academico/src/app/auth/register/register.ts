import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      Nombre: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      Username: ['', Validators.required],
      Password: ['', Validators.required],
      Rol: ['', Validators.required]
    });
  }

  register() {
  if (this.form.valid) {
    this.authService.register(this.form.value).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Cuenta creada exitosamente',
          text: 'Ahora puedes iniciar sesión con tu cuenta.',
          timer: 3000,
          timerProgressBar: true,
          showConfirmButton: false,
          position: 'center'
        });

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (err) => {
        console.error('Error en el registro:', err);
        Swal.fire({
          icon: 'error',
          title: 'Error en el registro',
          text: err?.error?.message || err.message || 'Desconocido'
        });
      }
    });
  }
}
}
