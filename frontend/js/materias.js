const API_ENDPOINT_MATERIAS = "materias";

// Elementos del DOM
const formMateria = document.getElementById("formMateria");
const tablaMaterias = document.getElementById("tablaMaterias");
const buscador = document.getElementById("buscadorMateria");

// Cargar materias (con filtro opcional)
async function cargarMaterias(filtro = "") {
  try {
    let endpoint = API_ENDPOINT_MATERIAS;
    if (filtro) endpoint += `?nombre=${encodeURIComponent(filtro)}`;

    const materias = await fetchProtegido(endpoint, "GET");
    tablaMaterias.innerHTML = "";

    if (!materias || materias.length === 0) {
      tablaMaterias.innerHTML = `<tr><td colspan="3">No hay materias registradas</td></tr>`;
      return;
    }
P
    materias.forEach(materia => {
      const fila = `
        <tr>
          <td>${materia.idMateria}</td>
          <td>${materia.nombreMateria}</td>
          <td>${materia.nombreMaestro ? materia.nombreMaestro + " " + materia.apellidoMaestro : "Sin maestro asignado"}</td>
        </tr>`;
      tablaMaterias.innerHTML += fila;
    });
  } catch (error) {
    console.error("Error al cargar materias:", error);
  }
}

// Agregar materia
formMateria.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nuevaMateria = {
    nombreMateria: document.getElementById("nombreMateria").value.trim()
  };

  try {
    const res = await fetchProtegido(API_ENDPOINT_MATERIAS, "POST", nuevaMateria);
    alert(res.mensaje || "Materia agregada exitosamente");
    formMateria.reset();
    cargarMaterias();
  } catch (error) {
    console.error("Error al agregar materia:", error);
    alert("Error al agregar materia");
  }
});

// Buscador en vivo
buscador.addEventListener("input", (e) => {
  const texto = e.target.value.trim();
  cargarMaterias(texto);
});

// Cargar al iniciar
document.addEventListener("DOMContentLoaded", () => cargarMaterias());
