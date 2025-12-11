using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SistemaAcademico.API.Data;
using SistemaAcademico.API.DTOs;
using SistemaAcademico.API.Models;
using SistemaAcademico.API.Models.Dto;

namespace SistemaAcademico.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MatriculasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MatriculasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MatriculaDto>>> GetMatriculas()
        {
            var matriculas = await _context.Matriculas
                .Include(m => m.Estudiante)
                .Include(m => m.Materia)
                .ToListAsync();

            var matriculasDto = matriculas.Select(m => new MatriculaDto
            {
                Id = m.Id,
                EstudianteId = m.EstudianteId,
                NombreEstudiante = m.Estudiante?.Nombre,
                MateriaId = m.MateriaId,
                NombreMateria = m.Materia?.Nombre,
                FechaMatricula = m.FechaMatricula,
                Periodo = m.Periodo
            }).ToList();

            return Ok(matriculasDto);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MatriculaDto>> GetMatricula(int id)
        {
            var matricula = await _context.Matriculas
                .Include(m => m.Estudiante)
                .Include(m => m.Materia)
                .FirstOrDefaultAsync(m => m.Id == id);

            if (matricula == null)
                return NotFound();

            var dto = new MatriculaDto
            {
                Id = matricula.Id,
                EstudianteId = matricula.EstudianteId,
                NombreEstudiante = matricula.Estudiante?.Nombre,
                MateriaId = matricula.MateriaId,
                NombreMateria = matricula.Materia?.Nombre,
                FechaMatricula = matricula.FechaMatricula,
                Periodo = matricula.Periodo
            };

            return Ok(dto);
        }

        [HttpGet("materias-por-profesor/{correo}")]
        public async Task<IActionResult> GetMateriasPorProfesor(string correo)
        {
            var profesor = await _context.Profesores.FirstOrDefaultAsync(p => p.Correo == correo);
            if (profesor == null) return NotFound("Profesor no encontrado.");

            var materias = await _context.Materias
                .Where(m => m.ProfesorId == profesor.Id)
                .Select(m => new
                {
                    m.Id,
                    m.Nombre,
                    m.Codigo,
                    m.Creditos
                })
                .ToListAsync();

            return Ok(materias);
        }

        [HttpGet("estudiantes-por-materia/{materiaId}")]
        public async Task<IActionResult> GetEstudiantesPorMateria(int materiaId)
        {
            var estudiantes = await _context.Matriculas
                .Where(m => m.MateriaId == materiaId)
                .Include(m => m.Estudiante)
                .Select(m => new
                {
                    MatriculaId = m.Id,
                    EstudianteId = m.Estudiante.Id,
                    EstudianteNombre = m.Estudiante.Nombre,
                    Nota = m.Nota,
                    Estado = m.Estado
                })
                .ToListAsync();

            return Ok(estudiantes);
        }

        [HttpPut("{id}/nota")]
        public async Task<IActionResult> ActualizarNota(int id, [FromBody] NotaDTo notaDto)
        {
            var matricula = await _context.Matriculas.FindAsync(id);
            if (matricula == null) return NotFound();

            matricula.Nota = notaDto.Nota;
            matricula.Estado = notaDto.Estado;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpPost]
        public async Task<ActionResult> PostMatricula(MatriculaDto matriculaDto)
        {
            var matricula = new Matricula
            {
                EstudianteId = matriculaDto.EstudianteId,
                MateriaId = matriculaDto.MateriaId,
                FechaMatricula = matriculaDto.FechaMatricula,
                Periodo = matriculaDto.Periodo
            };

            _context.Matriculas.Add(matricula);
            await _context.SaveChangesAsync();

            matriculaDto.Id = matricula.Id;

            return CreatedAtAction(nameof(GetMatricula), new { id = matricula.Id }, matriculaDto);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutMatricula(int id, MatriculaDto matriculaDto)
        {
            if (id != matriculaDto.Id)
                return BadRequest();

            var matricula = await _context.Matriculas.FindAsync(id);
            if (matricula == null)
                return NotFound();

            matricula.EstudianteId = matriculaDto.EstudianteId;
            matricula.MateriaId = matriculaDto.MateriaId;
            matricula.FechaMatricula = matriculaDto.FechaMatricula;
            matricula.Periodo = matriculaDto.Periodo;

            _context.Entry(matricula).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MatriculaExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMatricula(int id)
        {
            var matricula = await _context.Matriculas.FindAsync(id);
            if (matricula == null)
                return NotFound();

            _context.Matriculas.Remove(matricula);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MatriculaExists(int id)
        {
            return _context.Matriculas.Any(e => e.Id == id);
        }
    }
}