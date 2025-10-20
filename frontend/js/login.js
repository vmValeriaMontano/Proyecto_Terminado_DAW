async function login( ) {
    const correo = document.getElementById("correo").value;
    const contrasena = document.getElementById("contrasena").value;

    const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ correo, contrasena })
    });

    const data = await res.json();
    if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Login exitoso");
        window.location.href = "index.html"; // Redirigir al dashboard
    } else {
        alert(data.message || "Error al iniciar sesión");
    }

    const token = localStorage.getItem("token");

    const resp = await fetch("http://localhost:3000/api/alumnos", {
        headers: { Authorization: `Bearer ${token}` }
    });
}