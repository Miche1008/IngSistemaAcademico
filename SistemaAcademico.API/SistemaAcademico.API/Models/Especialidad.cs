namespace SistemaAcademico.API.Models
{
    public class Especialidad
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = null!;  
        public ICollection<Profesor>? Profesores { get; set; }
    }
}
