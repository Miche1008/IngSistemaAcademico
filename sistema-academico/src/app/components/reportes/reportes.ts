import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reportes',
  templateUrl: './reportes.html',
  styleUrls: ['./reportes.css'],
  standalone: true,
  imports: [CommonModule]
})
export class ReportesComponent {
  rolUsuario: string = '';
  correoUsuario: string | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.rolUsuario = localStorage.getItem('rolUsuario') || '';
    this.correoUsuario = localStorage.getItem('correoUsuario');
  }

  descargarReporteEstudiantes() {
    const url = 'https://localhost:44339/Report/DescargarReporteEstudiantes';

    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const fileURL = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = fileURL;
      a.download = 'Reporte de Estudiantes.pdf';
      a.click();
      window.URL.revokeObjectURL(fileURL);
    }, error => {
      alert('Hubo un error al descargar el reporte.');
      console.error(error);
    });
  }

  descargarReporteNotas() {
    if (this.rolUsuario !== 'Estudiante') {
      alert('Solo los estudiantes pueden descargar este reporte.');
      return;
    }

    if (!this.correoUsuario) {
      alert('No se encontró el correo del usuario.');
      return;
    }

    const url = `https://localhost:44339/Report/DescargarReporteNotas?correo=${encodeURIComponent(this.correoUsuario)}`;

    this.http.get(url, { responseType: 'blob' }).subscribe(blob => {
      const fileURL = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = fileURL;
      a.download = 'Reporte de Notas.pdf';
      a.click();
      window.URL.revokeObjectURL(fileURL);
    }, error => {
      alert('Hubo un error al descargar el reporte de notas.');
      console.error(error);
    });
  }

  isAdmin(): boolean {
    return this.rolUsuario === 'Admin';
  }

  isEstudiante(): boolean {
    return this.rolUsuario === 'Estudiante';
  }

  volverAlMenu() {
    this.router.navigate(['/home']);
  }
}