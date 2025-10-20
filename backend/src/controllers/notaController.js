import { db } from "../config/db.js";

// Obtener todas las notas
export const getNotas = async (req, res) => {
  try { 
    const [rows] = await db.query(`
      SELECT 
        n.idNota,
        a.nombre AS nombreAlumno,
        a.apellido AS apellidoAlumno,
        m.nombreMateria,
        ma.nombre AS nombreMaestro,
        n.nota1, n.nota2, n.nota3, n.promedio
      FROM Notas n
      JOIN Inscripcion i ON n.idInscripcion = i.idInscripcion
      JOIN Alumno a ON i.idAlumno = a.idAlumno
      JOIN DetallesMateria d ON i.idDetalle = d.idDetalle
      JOIN Materia m ON d.idMateria = m.idMateria
      JOIN Maestro ma ON d.idMaestro = ma.idMaestro
      ORDER BY a.nombre;
    `);


    res.json(rows);
    
    } catch (error) {
        console.error("Error al obtener las notas", error);
        res.status(500).json({ error: "Error al obtener las notas" });
    }
};

// Agregar notas de una inscripcion
export const addNota = async (req, res) => {
  try {
    const { idInscripcion, nota1, nota2, nota3 } = req.body;

    if (!idInscripcion || nota1 == undefined || nota2 == undefined || nota3 == undefined) {
        return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const [result] = await db.query(
    "INSERT INTO Notas (idInscripcion, nota1, nota2, nota3) VALUES (?, ?, ?, ?)",
    [idInscripcion, nota1, nota2, nota3]
  );

res.json({
  mensaje: "Notas agregadas exitosamente",
  id: result.insertId
}); 

    } catch (error) {
        console.error("Error al agregar las notas", error);
        res.status(500).json({ error: "Error al agregar las notas" });
    }
};

// Eliminar nota
export const deleteNota = async (req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.query("DELETE FROM Notas WHERE idNota = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: "Nota no encontrada" });
        }

        res.json({ mensaje: "Nota eliminada exitosamente" });
    } catch (error) {
        console.error("Error al eliminar la nota", error);
        res.status(500).json({ error: "Error al eliminar la nota" });
    }
};

//Actualizar notas
export const updateNota = async (req, res) => {
  try {
    const { id } = req.params;
    const { nota1, nota2, nota3 } = req.body;

    if (nota1 === undefined || nota2 === undefined || nota3 === undefined) {
      return res.status(400).json({ error: "Faltan notas para actualizar" });
    }

    const [result] = await db.query(
      "UPDATE Notas SET nota1 = ?, nota2 = ?, nota3 = ? WHERE idNota = ?",
      [nota1, nota2, nota3, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Nota no encontrada" });
    }

    res.json({ mensaje: "Notas actualizadas correctamente" });
  } catch (error) {
    console.error("Error al actualizar notas:", error);
    res.status(500).json({ error: "Error al actualizar notas" });
  }
};
