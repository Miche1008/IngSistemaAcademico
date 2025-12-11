import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { jwtDecode } from 'jwt-decode';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      Username: ['', Validators.required],
      Password: ['', Validators.required],
    });
  }

  onLogin() {
    if (this.form.valid) {
      this.authService.login(this.form.value).subscribe({
        next: (res) => {
          this.authService.saveToken(res.token);

          let role: string | null = null;
          let estudianteId: number | null = null;
          let profesorId: number | null = null;

          try {
            const decoded = jwtDecode<any>(res.token);
            console.log('Token decodificado:', decoded);

            role = decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || null;

            const nombre = decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] || '';
            const correo = decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] || '';

            localStorage.setItem('estudianteNombre', nombre);
            localStorage.setItem('correoUsuario', correo);
            localStorage.setItem('rolUsuario', role || '');

            estudianteId = decoded.estudianteId || null;
            if (estudianteId) {
              localStorage.setItem('estudianteId', estudianteId.toString());
            } else {
              localStorage.removeItem('estudianteId');
            }

            profesorId = decoded.profesorId || null;
            if (profesorId) {
              localStorage.setItem('profesorId', profesorId.toString());
            } else {
              localStorage.removeItem('profesorId');
            }
          } catch (error) {
            role = null;
            localStorage.removeItem('rolUsuario');
            localStorage.removeItem('estudianteId');
            localStorage.removeItem('profesorId');
            localStorage.removeItem('estudianteNombre');
            localStorage.removeItem('correoUsuario');
          }

          if (role === 'Admin') {
            this.router.navigate(['/home']);
          } else if (role === 'Estudiante') {
            this.router.navigate(['/home']);
          } else if (role === 'Profesor') {
            this.router.navigate(['/home']);
          } else {
            Swal.fire({
              icon: 'warning',
              title: 'Acceso denegado',
              text: 'No tienes permisos para acceder a esta plataforma.',
              timer: 3000,
              timerProgressBar: true,
              showConfirmButton: false
            });
          }
        },
        error: () => {
          Swal.fire({
            icon: 'error',
            title: 'Credenciales inválidas',
            text: 'El usuario o la contraseña son incorrectos. Por favor intenta de nuevo.',
            timer: 3000,
            timerProgressBar: true,
            showConfirmButton: false
          });
        },
      });
    }
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}