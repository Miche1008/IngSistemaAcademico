namespace SistemaAcademico.API.DTOs
{
    public class EstudianteMatriculadoDTO
    {
        public int EstudianteId { get; set; }
        public string NombreEstudiante { get; set; }
        public DateTime FechaMatricula { get; set; }
        public string Periodo { get; set; }
        public double? Nota { get; set; }
        public string? Estado { get; set; }
    }

    public class MateriaConEstudiantesDTO
    {
        public int MateriaId { get; set; }
        public string NombreMateria { get; set; }
        public string Codigo { get; set; }
        public List<EstudianteMatriculadoDTO> Estudiantes { get; set; } = new();
    }
}
