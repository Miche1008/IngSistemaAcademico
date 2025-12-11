namespace SistemaAcademico.API.Models
{
    public class Estudiante
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Correo { get; set; }
        public DateTime FechaNacimiento { get; set; }
        public string Carrera { get; set; }
        public DateTime FechaIngreso { get; set; }
        public List<Matricula>? Matriculas { get; set; } 
    }
}
