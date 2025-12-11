import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  standalone: true,
  imports: [CommonModule, RouterModule],
})
export class HomeComponent {
  role: string | null = null;
  profesorId: number | null = null;

  constructor(private router: Router, private authService: AuthService) {
    this.role = this.authService.getUserRole();
    const profIdStr = localStorage.getItem('profesorId');
    this.profesorId = profIdStr ? +profIdStr : null;
  }

  goTo(path: string) {
    this.router.navigate(['/home', path]);
  }

  isAdmin(): boolean {
    return this.role === 'Admin';
  }

  isEstudiante(): boolean {
    return this.role === 'Estudiante';
  }

  isProfesor(): boolean {
    return this.role === 'Profesor';
  }

  isHomeRoute(): boolean {
    return this.router.url === '/home';
  }
}