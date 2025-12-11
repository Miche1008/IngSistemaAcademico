using Microsoft.EntityFrameworkCore;
using SistemaAcademico.API.Models;

namespace SistemaAcademico.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Estudiante> Estudiantes { get; set; }
        public DbSet<Profesor> Profesores { get; set; }
        public DbSet<Materia> Materias { get; set; }
        public DbSet<Matricula> Matriculas { get; set; }
        public DbSet<Usuario> Usuarios { get; set; }
        public DbSet<Especialidad> Especialidades { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Estudiante)
                .WithMany(e => e.Matriculas)
                .HasForeignKey(m => m.EstudianteId);

            modelBuilder.Entity<Matricula>()
                .HasOne(m => m.Materia)
                .WithMany(m => m.Matriculas)
                .HasForeignKey(m => m.MateriaId);

            modelBuilder.Entity<Profesor>()
                .HasOne(p => p.Especialidad)
                .WithMany(e => e.Profesores)
                .HasForeignKey(p => p.EspecialidadId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
