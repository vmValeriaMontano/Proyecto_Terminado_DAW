const form = document.getElementById("registroForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const rol = document.getElementById("rol").value; 

  if (!rol) {
    alert("Por favor, selecciona un tipo de usuario.");
    return;
  }

  const usuario = { nombre, correo, contrasena, rol };

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Usuario registrado exitosamente");
      window.location.href = "login.html";
    } else {
      alert(data.message || "Error al registrar usuario");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Ocurrió un error al registrar el usuario");
  }
});
