using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace SistemaAcademico.API.Migrations
{
    /// <inheritdoc />
    public partial class AddNotaYEstadoToMatricula : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Estado",
                table: "Matriculas",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Nota",
                table: "Matriculas",
                type: "float",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Estado",
                table: "Matriculas");

            migrationBuilder.DropColumn(
                name: "Nota",
                table: "Matriculas");
        }
    }
}
