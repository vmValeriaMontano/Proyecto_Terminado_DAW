import {db} from '../config/db.js';

//Obetner todos los alumnos
export const getAlumnos = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        a.idAlumno,
        a.nombre,
        a.apellido,
        a.carnet,
        i.idInscripcion,
        m.nombreMateria,
        ma.nombre AS nombreMaestro,
        ma.apellido AS apellidoMaestro
      FROM Alumno a
      INNER JOIN Inscripcion i ON a.idAlumno = i.idAlumno
      INNER JOIN DetallesMateria d ON i.idDetalle = d.idDetalle
      INNER JOIN Materia m ON d.idMateria = m.idMateria
      INNER JOIN Maestro ma ON d.idMaestro = ma.idMaestro
    `);
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener los alumnos:", error);
    res.status(500).json({ message: 'Error al obtener los alumnos' });
  }
};


//Agregar un nuevo alumno
export const addAlumno = async (req, res) => {
  try {
    const { nombre, apellido, carnet, idDetalle } = req.body;

    if (!nombre || !apellido || !carnet) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const [result] = await db.query(
      "INSERT INTO Alumno (nombre, apellido, carnet) VALUES (?, ?, ?)",
      [nombre, apellido, carnet]
    );

    const [result2] = await db.query(
      "INSERT INTO inscripcion (idAlumno, idDetalle) VALUES (?, ?)",
      [result.insertId, Number(idDetalle)]
    );

    res.json({
      mensaje: "Alumno agregado exitosamente",
      id: result.insertId,
    });
  } catch (error) {
    console.error("Error al agregar el alumno:", error);
    res.status(500).json({ error: "Error al agregar el alumno" });
  }
};

//Eliminar un alumno por su ID
export const deleteAlumno = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query("DELETE FROM Alumno WHERE idAlumno = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Alumno no encontrado" });
    }

    res.json({ mensaje: "Alumno eliminado exitosamente" });
  } catch (error) {
    console.error(" Error al eliminar alumno:", error);
    res.status(500).json({ error: "Error al eliminar alumno" });
  }
};

//Actualizar un alumno 
export const updateAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, carnet, idDetalle } = req.body;

    if (!nombre || !apellido || !carnet) {
      return res.status(400).json({ error: "Faltan datos para actualizar" });
    }

    //Actualizar datos del alumno
    const [result] = await db.query(
      "UPDATE Alumno SET nombre = ?, apellido = ?, carnet = ? WHERE idAlumno = ?",
      [nombre, apellido, carnet, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Alumno no encontrado" });
    }

    //  Si se envía idDetalle, actualizar la inscripción
    if (idDetalle) {
      const [inscripcion] = await db.query("SELECT * FROM Inscripcion WHERE idAlumno = ?", [id]);
      if (inscripcion.length > 0) {
        await db.query("UPDATE Inscripcion SET idDetalle = ? WHERE idAlumno = ?", [idDetalle, id]);
      } else {
        await db.query("INSERT INTO Inscripcion (idAlumno, idDetalle) VALUES (?, ?)", [id, idDetalle]);
      }
    }

    res.json({ mensaje: "Alumno actualizado correctamente " });
  } catch (error) {
    console.error("Error al actualizar alumno:", error);
    res.status(500).json({ error: "Error al actualizar alumno" });
  }
};
