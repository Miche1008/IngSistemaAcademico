namespace SistemaAcademico.API.Models.Dto
{
    public class MatriculaDto
    {
        public int Id { get; set; }
        public int EstudianteId { get; set; }
        public string? NombreEstudiante { get; set; }

        public int MateriaId { get; set; }
        public string? NombreMateria { get; set; }

        public DateTime FechaMatricula { get; set; }
        public string Periodo { get; set; }
    }
}
