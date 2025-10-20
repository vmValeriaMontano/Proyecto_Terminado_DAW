const API_ENDPOINT_MAESTROS = "maestros";

// Elementos DOM
const formMaestro = document.getElementById("formMaestro");
const tablaMaestros = document.getElementById("tablaMaestros");

// Mostrar maestros
async function cargarMaestros() {
  try {
    const maestros = await fetchProtegido(API_ENDPOINT_MAESTROS, "GET");
    tablaMaestros.innerHTML = "";

    if (!maestros || maestros.length === 0) {
      tablaMaestros.innerHTML = `<tr><td colspan="5">No hay maestros registrados</td></tr>`;
      return;
    }

    maestros.forEach(maestro => {
      const fila = `
        <tr>
          <td>${maestro.idMaestro}</td>
          <td>${maestro.nombre}</td>
          <td>${maestro.apellido}</td>
          <td>${maestro.dui}</td>
          <td>
            <button class="btn btn-danger btn-sm" onclick="eliminarMaestro(${maestro.idMaestro})">Eliminar</button>
          </td>
        </tr>`;
      tablaMaestros.innerHTML += fila;
    });
  } catch (error) {
    console.error("Error al cargar maestros:", error);
  }
}

// Agregar maestro
formMaestro.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nuevoMaestro = {
    nombre: document.getElementById("nombre").value.trim(),
    apellido: document.getElementById("apellido").value.trim(),
    dui: document.getElementById("dui").value.trim(),
    materia: document.getElementById("materia").value.trim(),
  };

  try {
    const res = await fetchProtegido(API_ENDPOINT_MAESTROS, "POST", nuevoMaestro);
    alert(res.mensaje || "Maestro agregado exitosamente");
    formMaestro.reset();
    cargarMaestros();
  } catch (error) {
    console.error("Error al agregar maestro:", error);
    alert("Error al agregar maestro");
  }
});

// Eliminar maestro
async function eliminarMaestro(id) {
  if (confirm("¿Seguro que deseas eliminar este maestro?")) {
    try {
      const res = await fetchProtegido(`${API_ENDPOINT_MAESTROS}/${id}`, "DELETE");
      alert(res.mensaje || "Maestro eliminado correctamente");
      cargarMaestros();
    } catch (error) {
      console.error("Error al eliminar maestro:", error);
      alert("Error al eliminar maestro");
    }
  }
}

// Al cargar la página
document.addEventListener("DOMContentLoaded", cargarMaestros);
