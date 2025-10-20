const API_ENDPOINT_ALUMNOS = "alumnos";

//Elementos DOM
const formAlumnos = document.getElementById("formAlumno");
const tablaAlumnos = document.getElementById("tablaAlumnos");

let editando = false;
let idEditando = null;

//Cargar Materias en el select
async function cargarMaterias() {
  try {
    const materias = await fetchProtegido("materias", "GET");
    const select = document.getElementById("idDetalle");
    select.innerHTML = `<option value="" disabled selected>Seleccione una materia</option>`;

    materias.forEach(materia => {
      const option = `
        <option value="${materia.idDetalle}">
          ${materia.nombreMateria} — ${materia.nombreMaestro} ${materia.apellidoMaestro}
        </option>`;
      select.innerHTML += option;
    });

  } catch (error) {
    console.error("Error al cargar materias:", error);
  }
}

//Mostrar alumnos
async function cargarAlumnos() {
  try {
    const alumnos = await fetchProtegido(API_ENDPOINT_ALUMNOS, "GET");
    tablaAlumnos.innerHTML = "";

    alumnos.forEach(alumno => {
      const fila = `
        <tr>
          <td>${alumno.idInscripcion}</td>
          <td>${alumno.nombre}</td>
          <td>${alumno.apellido}</td>
          <td>${alumno.carnet}</td>
          <td>${alumno.nombreMateria || "Sin materia"} — ${alumno.nombreMaestro || ""} ${alumno.apellidoMaestro || ""}</td>
          <td>
            <button class="btn btn-primary btn-sm"
              onclick="editarAlumno(${alumno.idAlumno}, '${alumno.nombre}', '${alumno.apellido}', '${alumno.carnet}')">
              Editar
            </button>
            <button class="btn btn-danger btn-sm" onclick="eliminarAlumno(${alumno.idAlumno})">Eliminar</button>
          </td>
        </tr>`;
      tablaAlumnos.innerHTML += fila;
    });

  } catch (error) {
    console.error("Error al cargar alumnos:", error);
  }
}


//Agregar o actualizar alumno
formAlumnos.addEventListener("submit", async (e) => {
  e.preventDefault();

  const alumno = {
    nombre: document.getElementById("nombre").value.trim(),
    apellido: document.getElementById("apellido").value.trim(),
    carnet: document.getElementById("carnet").value.trim(),
    idDetalle: document.getElementById("idDetalle").value.trim()
  };

  try {
    if (editando) {
      await fetchProtegido(`${API_ENDPOINT_ALUMNOS}/${idEditando}`, "PUT", alumno);
      alert("Alumno actualizado correctamente");
      editando = false;
      idEditando = null;
      document.querySelector("button[type='submit']").textContent = "Agregar Alumno";
    } else {
      await fetchProtegido(API_ENDPOINT_ALUMNOS, "POST", alumno);
      alert("Alumno agregado exitosamente");
    }

    formAlumnos.reset();
    cargarAlumnos();
  } catch (error) {
    console.error("Error al guardar alumno:", error);
    alert("Error al guardar alumno");
  }
});

//Eliminar alumno
async function eliminarAlumno(id) {
  if (confirm("¿Seguro que deseas eliminar este alumno?")) {
    try {
      await fetchProtegido(`${API_ENDPOINT_ALUMNOS}/${id}`, "DELETE");
      alert("Alumno eliminado exitosamente");
      cargarAlumnos();
    } catch (error) {
      console.error("Error al eliminar alumno:", error);
      alert("Error al eliminar alumno");
    }
  }
}

//Editar alumno
function editarAlumno(id, nombre, apellido, carnet) {
  document.getElementById("nombre").value = nombre;
  document.getElementById("apellido").value = apellido;
  document.getElementById("carnet").value = carnet;

  editando = true;
  idEditando = id;
  document.querySelector("button[type='submit']").textContent = "Actualizar Alumno";
}

//Inicializar
document.addEventListener("DOMContentLoaded", () => {
  cargarAlumnos();
  cargarMaterias();
});
