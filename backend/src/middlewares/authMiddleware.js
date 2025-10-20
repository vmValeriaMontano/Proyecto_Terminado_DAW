//Para proteger las rutas osea que solo usuarios admin puedan eliminar
import jwt from "jsonwebtoken";

// Middleware para verificar el token
export const verificarToken = (req, res, next) => {  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "Token requerido" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secreto123");

    req.usuario = decoded;

    // Continuamos a la siguiente función o ruta
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
};

// Middleware para verificar rol (por ejemplo, solo admin o maestro)
export const verificarRol = (rolesPermitidos = []) => {
  return (req, res, next) => {
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ message: "No tienes permiso para acceder a esta ruta" });
    }
    next();
  };
};
