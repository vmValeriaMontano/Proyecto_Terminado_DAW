const API_URL = "http://localhost:3000/api";

//Manejamos el login con la base de datos
async function loginUsuario(event) {
  event.preventDefault();

  const correo = document.getElementById("correo").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();

  if (!correo || !contrasena) {
    alert("Por favor, completa todos los campos.");
    return;
  }

  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ correo, contrasena }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Error al iniciar sesión.");
      return;
    }

    // Guardamos el token y datos de usuario en localStorage
    localStorage.setItem("token", data.token);
    localStorage.setItem("usuario", JSON.stringify(data.usuario));

    alert("Inicio de sesión exitoso ");
    window.location.href = "index.html"; // Redirige al panel principal
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    alert("No se pudo conectar con el servidor ");
  }
}

// Verificar si el usuario está logueado
function verificarSesion() {
  const token = localStorage.getItem("token");
  const usuario = localStorage.getItem("usuario");

  if (!token || !usuario) {
    window.location.href = "login.html";
  }
}

//Cerrar sesión
function cerrarSesion() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
}

// Detectar si estamos en login.html o en otra página
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const logoutButtons = document.querySelectorAll(".logout");

  // Si estamos en login.html
  if (loginForm) {
    loginForm.addEventListener("submit", loginUsuario);
  }

  // Si hay botones de logout en otras páginas
  if (logoutButtons.length > 0) {
    logoutButtons.forEach((btn) => {
      btn.addEventListener("click", cerrarSesion);
    });

    // Verificamos que haya sesión activa
    verificarSesion();
  }
});


// CARGAR DATOS DE CADA SECCION

//Función GENERAL para hacer peticiones protegidas (GET, POST PUT, DELETE)
async function fetchProtegido(endpoint, method = "GET", data = null) {
  const token = localStorage.getItem("token");
  
  if (!token) {
    window.location.href = "login.html";
    return;
  }

  try {
    const opciones = {
      method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    };

    if (data) {
      opciones.body = JSON.stringify(data);
    }

    const res = await fetch(`${API_URL}/${endpoint}`, opciones);

    if (res.status === 401 || res.status === 403) {
      alert("Sesión expirada o sin permisos. Por favor, inicia sesión de nuevo.");
      cerrarSesion();
      return;
    }

    const respuesta = await res.json();
    return respuesta;
  } catch (error) {
    console.error(`Error al obtener datos de ${endpoint}:`, error);
  }
}

//-------------------------Cargar alumnos-------------------------
async function cargarAlumnos() {
  const tabla = document.getElementById("tablaAlumnos");
  if (!tabla) return; // si no estamos en la página de alumnos

  const alumnos = await fetchProtegido("alumnos");
  if (!alumnos) return;

  tabla.innerHTML = alumnos
    .map(
      (a) => `
      <tr>
        <td>${a.idAlumno}</td>
        <td>${a.nombre}</td>
        <td>${a.apellido}</td>
        <td>${a.carnet}</td>
      </tr>`
    )
    .join("");
}

//-------------------------Cargar maestros-------------------------
async function cargarMaestros() {
  const tabla = document.getElementById("tablaMaestros");
  if (!tabla) return;

  const maestros = await fetchProtegido("maestros");
  if (!maestros) return;

  tabla.innerHTML = maestros
    .map(
      (m) => `
      <tr>
        <td>${m.idMaestro}</td>
        <td>${m.nombre}</td>
        <td>${m.apellido}</td>
        <td>${m.dui}</td>
      </tr>`
    )
    .join("");
}

// -------------------------Cargar materias-------------------------
async function cargarMaterias() {
  const tabla = document.getElementById("tablaMaterias");
  if (!tabla) return;

  const materias = await fetchProtegido("materias");
  if (!materias) return;

  tabla.innerHTML = materias
    .map(
      (m) => `
      <tr>
        <td>${m.idMateria}</td>
        <td>${m.nombreMateria}</td>
      </tr>`
    )
    .join("");
}

//-------------------------Cargar notas-------------------------
async function cargarNotas() {
  const tabla = document.getElementById("tablaNotas");
  if (!tabla) return;

  const notas = await fetchProtegido("notas");
  if (!notas) return;

  tabla.innerHTML = notas
    .map(
      (n) => `
      <tr>
        <td>${n.idNota}</td>
        <td>${n.nombreAlumno} ${n.apellidoAlumno}</td>
        <td>${n.nombreMateria}</td>
        <td>${n.nota1}</td>
        <td>${n.nota2}</td>
        <td>${n.nota3}</td>
        <td>${n.promedio}</td>
      </tr>`
    )
    .join("");
}

//--------------- Detectar qué cargar según la página-----------
document.addEventListener("DOMContentLoaded", () => {
  cargarAlumnos();
  cargarMaestros();
  cargarMaterias();
  cargarNotas();
});
