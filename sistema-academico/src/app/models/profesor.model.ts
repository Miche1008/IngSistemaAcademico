export interface Profesor {
  id: number;
  nombre: string;
  correo: string;
  telefono: string;
  especialidadId: number;
  nombreEspecialidad?: string;
}