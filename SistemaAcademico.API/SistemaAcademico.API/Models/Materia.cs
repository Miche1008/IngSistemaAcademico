using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace SistemaAcademico.API.Models
{
    public class Materia
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        public string Nombre { get; set; }
        public string Codigo { get; set; }
        public int Creditos { get; set; }
        public int ProfesorId { get; set; }
        public Profesor? Profesor { get; set; }
        public ICollection<Matricula>? Matriculas { get; set; }
    }
}