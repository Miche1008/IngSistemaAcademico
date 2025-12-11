using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SistemaAcademico.API.Data;
using SistemaAcademico.API.Models;
using SistemaAcademico.API.DTOs; 
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace SistemaAcademico.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProfesoresController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProfesoresController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/profesores
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProfesorDTO>>> GetProfesores()
        {
            var profesoresDTO = await _context.Profesores
                .Include(p => p.Especialidad)
                .Select(p => new ProfesorDTO
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Correo = p.Correo,
                    Telefono = p.Telefono,
                    EspecialidadId = p.EspecialidadId,
                    NombreEspecialidad = p.Especialidad != null ? p.Especialidad.Nombre : ""
                })
                .ToListAsync();

            return Ok(profesoresDTO);
        }

        // GET: api/profesores/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ProfesorDTO>> GetProfesor(int id)
        {
            var profesor = await _context.Profesores
                .Include(p => p.Especialidad)
                .Where(p => p.Id == id)
                .Select(p => new ProfesorDTO
                {
                    Id = p.Id,
                    Nombre = p.Nombre,
                    Correo = p.Correo,
                    Telefono = p.Telefono,
                    EspecialidadId = p.EspecialidadId,
                    NombreEspecialidad = p.Especialidad != null ? p.Especialidad.Nombre : ""
                })
                .FirstOrDefaultAsync();

            if (profesor == null)
                return NotFound();

            return Ok(profesor);
        }

        // POST: api/profesores
        [HttpPost]
        public async Task<ActionResult<Profesor>> PostProfesor(Profesor profesor)
        {
            _context.Profesores.Add(profesor);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProfesor), new { id = profesor.Id }, profesor);
        }

        // PUT: api/profesores/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProfesor(int id, Profesor profesor)
        {
            if (id != profesor.Id)
                return BadRequest();

            _context.Entry(profesor).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProfesorExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        // DELETE: api/profesores/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProfesor(int id)
        {
            var profesor = await _context.Profesores.FindAsync(id);
            if (profesor == null)
                return NotFound();

            _context.Profesores.Remove(profesor);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProfesorExists(int id)
        {
            return _context.Profesores.Any(e => e.Id == id);
        }

        [HttpGet("{profesorId}/materias-con-estudiantes")]
        public async Task<IActionResult> GetMateriasConEstudiantes(int profesorId)
        {
            var materias = await _context.Materias
                .Where(m => m.ProfesorId == profesorId)
                .Include(m => m.Matriculas!)
                    .ThenInclude(mat => mat.Estudiante)
                .ToListAsync();

            var resultado = materias.Select(m => new MateriaConEstudiantesDTO
            {
                MateriaId = m.Id,
                NombreMateria = m.Nombre,
                Codigo = m.Codigo,
                Estudiantes = m.Matriculas!.Select(mat => new EstudianteMatriculadoDTO
                {
                    EstudianteId = mat.Estudiante.Id,
                    NombreEstudiante = mat.Estudiante.Nombre,
                    FechaMatricula = mat.FechaMatricula,
                    Periodo = mat.Periodo,
                    Nota = mat.Nota,
                    Estado = mat.Estado
                }).ToList()
            }).ToList();

            return Ok(resultado);
        }
    }
}