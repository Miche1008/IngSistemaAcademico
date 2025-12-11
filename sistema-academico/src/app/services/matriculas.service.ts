import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Matricula } from '../models/matricula.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MatriculasService {
  private apiUrl = 'https://localhost:7215/api/matriculas';

  constructor(private http: HttpClient) {}

  getMatriculas(): Observable<Matricula[]> {
    return this.http.get<Matricula[]>(this.apiUrl);
  }

  createMatricula(matricula: Matricula): Observable<Matricula> {
    return this.http.post<Matricula>(this.apiUrl, matricula);
  }

  updateMatricula(id: number, matricula: Matricula): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, matricula);
  }

  deleteMatricula(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}