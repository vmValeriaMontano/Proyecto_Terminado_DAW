const API_ENDPOINT_NOTAS = "notas";

const formNota = document.getElementById("formNota");
const tablaNotas = document.getElementById("tablaNotas");

// Cargar todas las notas
async function cargarNotas() {
  try {
    const notas = await fetchProtegido(API_ENDPOINT_NOTAS, "GET");
    tablaNotas.innerHTML = "";

    if (!notas || notas.length === 0) {
      tablaNotas.innerHTML = `<tr><td colspan="8">No hay notas registradas</td></tr>`;
      return;
    }

    notas.forEach(nota => {
      const fila = `
        <tr>
          <td>${nota.idNota}</td>
          <td>${nota.nombreAlumno} ${nota.apellidoAlumno}</td>
          <td>${nota.nombreMateria}</td>
          <td>${nota.nota1}</td>
          <td>${nota.nota2}</td>
          <td>${nota.nota3}</td>
          <td>${nota.promedio}</td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="eliminarNota(${nota.idNota})">Eliminar</button>
          </td>
        </tr>`;
      tablaNotas.innerHTML += fila;
    });
  } catch (error) {
    console.error("Error al cargar notas:", error);
  }
}

// Agregar nueva nota
formNota.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevaNota = {
    idInscripcion: parseInt(document.getElementById("idInscripcion").value),
    nota1: parseFloat(document.getElementById("nota1").value),
    nota2: parseFloat(document.getElementById("nota2").value),
    nota3: parseFloat(document.getElementById("nota3").value),
  };

  try {
    const res = await fetchProtegido(API_ENDPOINT_NOTAS, "POST", nuevaNota);
    alert(res.mensaje || "Notas agregadas exitosamente");
    formNota.reset();
    cargarNotas();
  } catch (error) {
    console.error("Error al agregar nota:", error);
    alert("Error al agregar nota");
  }
});

// Eliminar nota
async function eliminarNota(id) {
  if (confirm("¿Seguro que deseas eliminar esta nota?")) {
    try {
      const res = await fetchProtegido(`${API_ENDPOINT_NOTAS}/${id}`, "DELETE");
      alert(res.mensaje || "Nota eliminada correctamente");
      cargarNotas();
    } catch (error) {
      console.error("Error al eliminar nota:", error);
      alert("Error al eliminar nota");
    }
  }
}

// Cargar notas al iniciar
document.addEventListener("DOMContentLoaded", cargarNotas);
