import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartType } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  templateUrl: './dashboard.html',
})
export class DashboardComponent implements OnInit {
  totalEstudiantes = 0;
  totalProfesores = 0;
  totalMaterias = 0;

  barChartType: ChartType = 'bar';
  barChartData: ChartConfiguration['data'] = {
  labels: ['Estudiantes', 'Profesores', 'Materias'],
  datasets: [
    {
      data: [0, 0, 0],
      label: 'Total',
      backgroundColor: [
        '#0d6efd',
        '#198754',
        '#ffc107'
      ],
    },
  ],
};

  constructor(private apiService: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.apiService.getDashboardStats().subscribe({
      next: (data) => {
        this.totalEstudiantes = data.totalEstudiantes;
        this.totalProfesores = data.totalProfesores;
        this.totalMaterias = data.totalMaterias;

        this.barChartData = {
          labels: ['Estudiantes', 'Profesores', 'Materias'],
          datasets: [
            {
              data: [
                this.totalEstudiantes,
                this.totalProfesores,
                this.totalMaterias,
              ],
              label: 'Total',
              backgroundColor: [
                '#0d6efd',
                '#198754',
                '#ffc107',
              ],
            },
          ],
        };
      },
      error: (err) => {
        console.error('Error al obtener métricas', err);
      },
    });
  }

  volverAlMenu() {
    this.router.navigate(['/home']);
  }
}