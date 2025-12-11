using System.Linq;
using Microsoft.AspNetCore.Mvc;
using SistemaAcademico.API.Data;
using SistemaAcademico.API.Models;

namespace SistemaAcademico.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DashboardController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetStats()
        {
            var totalEstudiantes = _context.Estudiantes.Count();
            var totalProfesores = _context.Profesores.Count();
            var totalMaterias = _context.Materias.Count();

            return Ok(new
            {
                totalEstudiantes,
                totalProfesores,
                totalMaterias
            });
        }
    }
}
