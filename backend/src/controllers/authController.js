//Manejamos los registros, login y verificacion de token

import { db } from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Registro de usuario
export const register = async (req, res) => {
    try {
        const { nombre, correo, contrasena, rol} = req.body;
        const hash = await bcrypt.hash(contrasena, 10); // Encriptar la contraseña

        await db.query(
            "INSERT INTO Usuarios (nombre, correo, contrasena, rol) VALUES (?, ?, ?, ?)",
            [nombre, correo, hash, rol]
            );

        res.json({ message: "Usuario registrado exitosamente" });
    }catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error al registrar usuario" });
    }
};

// Login de usuario
export const login = async (req, res) => {
  try {
    const { correo, contrasena } = req.body;

    const [rows] = await db.query("SELECT * FROM Usuarios WHERE correo = ?", [correo]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const user = rows[0];
    const match = await bcrypt.compare(contrasena, user.contrasena);

    if (!match) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
      { id: user.idUsuario, rol: user.rol },
      process.env.JWT_SECRET || "secreto123",
      { expiresIn: "2h" }
    );

    res.json({ mensaje: "Login exitoso", token, usuario: user });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  }
}; 