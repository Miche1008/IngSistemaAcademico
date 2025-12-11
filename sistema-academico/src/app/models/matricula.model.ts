import { Estudiante } from './estudiante.model';
import { Materia } from './materia.model';

export interface Matricula {
  id: number;
  estudianteId: number;
  materiaId: number;
  fechaMatricula: string;
  periodo: string;
  estudiante?: Estudiante;
  materia?: Materia;
}
