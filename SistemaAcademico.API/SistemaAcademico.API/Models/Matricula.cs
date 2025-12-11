namespace SistemaAcademico.API.Models
{
    public class Matricula
    {
        public int Id { get; set; }

        public int EstudianteId { get; set; }
        public Estudiante Estudiante { get; set; }

        public int MateriaId { get; set; }
        public Materia Materia { get; set; }

        public DateTime FechaMatricula { get; set; }
        public string Periodo { get; set; }

        public double? Nota { get; set; }
        public string? Estado { get; set; }
    }
}
