using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SistemaAcademico.API.Migrations
{
    /// <inheritdoc />
    public partial class CambiarEspecialidadAEspecialidadIdEnProfesores : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Especialidad",
                table: "Profesores");

            migrationBuilder.AddColumn<int>(
                name: "EspecialidadId",
                table: "Profesores",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EspecialidadId",
                table: "Profesores");

            migrationBuilder.AddColumn<string>(
                name: "Especialidad",
                table: "Profesores",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");
        }
    }
}
