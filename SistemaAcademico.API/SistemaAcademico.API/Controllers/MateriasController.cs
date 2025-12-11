using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SistemaAcademico.API.Data;
using SistemaAcademico.API.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using SistemaAcademico.API.DTOs;

namespace SistemaAcademico.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MateriasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MateriasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MateriaDTO>>> GetMaterias()
        {
            var materiasDTO = await _context.Materias
                .Include(m => m.Profesor)
                .Select(m => new MateriaDTO
                {
                    Id = m.Id,
                    Nombre = m.Nombre,
                    Codigo = m.Codigo,
                    Creditos = m.Creditos,
                    ProfesorId = m.ProfesorId,                        
                    NombreProfesor = m.Profesor != null ? m.Profesor.Nombre : null
                }).ToListAsync();

            return Ok(materiasDTO);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MateriaDTO>> GetMateria(int id)
        {
            var materiaDTO = await _context.Materias
                .Include(m => m.Profesor)
                .Where(m => m.Id == id)
                .Select(m => new MateriaDTO
                {
                    Id = m.Id,
                    Nombre = m.Nombre,
                    Codigo = m.Codigo,
                    Creditos = m.Creditos,
                    ProfesorId = m.ProfesorId,                        
                    NombreProfesor = m.Profesor != null ? m.Profesor.Nombre : null
                })
                .FirstOrDefaultAsync();

            if (materiaDTO == null)
                return NotFound();

            return materiaDTO;
        }

        [HttpPost]
        public async Task<ActionResult<Materia>> PostMateria(Materia materia)
        {
            
            materia.Id = 0;

            _context.Materias.Add(materia);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMateria), new { id = materia.Id }, materia);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutMateria(int id, Materia materia)
        {
            if (id != materia.Id)
                return BadRequest();

            _context.Entry(materia).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!MateriaExists(id))
                    return NotFound();
                else
                    throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteMateria(int id)
        {
            var materia = await _context.Materias.FindAsync(id);
            if (materia == null)
                return NotFound();

            _context.Materias.Remove(materia);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool MateriaExists(int id)
        {
            return _context.Materias.Any(e => e.Id == id);
        }
    }
}
