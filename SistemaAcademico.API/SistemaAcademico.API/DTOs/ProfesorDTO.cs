namespace SistemaAcademico.API.DTOs
{
    public class ProfesorDTO
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = null!;
        public string Correo { get; set; } = null!;
        public string Telefono { get; set; } = null!;
        public int EspecialidadId { get; set; }
        public string NombreEspecialidad { get; set; } = null!;
    }
}
