namespace SistemaAcademico.API.Models
{
    public class Profesor
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Telefono { get; set; } = null!;
        public int EspecialidadId { get; set; }
        public Especialidad? Especialidad { get; set; }
        public ICollection<Materia>? Materias { get; set; }
    }
}