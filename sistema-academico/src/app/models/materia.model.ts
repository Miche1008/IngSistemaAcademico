import { Profesor } from './profesor.model';

export interface Materia {
  id: number;
  nombre: string;
  codigo: string;
  creditos: number;
  profesorId: number;
  profesor?: Profesor;
}