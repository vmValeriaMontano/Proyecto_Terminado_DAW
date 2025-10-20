import { db } from "../config/db.js";


//Mostrar todas las inscripcioes 
export const getInscripciones = async (req, res) => {    
    try{
        const [rows] = await db.query (`
        SELECT 
            i.idInscripcion,
            a.nombre AS nombreAlumno,
            a.apellido AS apellidoAlumno,
            m.nombreMateria,
            ma.nombre AS nombreMaestro,
            ma.apellido AS apellidoMaestro
        FROM Inscripcion i
        JOIN Alumno a ON i.idAlumno = a.idAlumno
        JOIN DetallesMateria d ON i.idDetalle = d.idDetalle
        JOIN Materia m ON d.idMateria = m.idMateria
        JOIN Maestro ma ON d.idMaestro = ma.idMaestro
        ORDER BY a.nombre;
        `);
        res.json(rows);
    }catch(error){
        console.error("Error al obtener las inscripciones", error);
        res.status(500).json({error: "Error al obtener las inscripciones"});
    }
};

//registrar una nueva inscripcion
export const addInscripcion = async (req, res) => {
    try{
        const {idAlumno, idDetalle} = req.body;

        if(!idAlumno || !idDetalle){
            return res.status(400).json({error: "Faltan datos obligatorioas"})
        }

        const [result] = await db.query("INSERT INTO Inscripcion (idAlumno, idDetalle) VALUES (?, ?)",
            [idAlumno, idDetalle]
        );
        res.json({mensaje: "Inscripción agregada exitosamenta", id: result.insertId});
    }catch(error){
        console.error("Error al agregar inscripcion", error);
        res.status(500).json({error: "Error al agregar la inscripcion"});
    }
};

//eliminar una inscripcion
export const deleteInscripcion = async (req, res) => {
    try{
        const {id} = req.params;

        const [result] = await db.query("DELETE FROM Inscripcion WHERE idInscripcion = ?", [id]);

        if(result.affectedRows === 0){
            return res.status(404).json({error: "Inscripción no encontrada"});
        }

        res.json({mensaje: "Inscripción eliminada exitosamente"});
    }catch (error){
        console.error("Error al eliminar la inscripcion", error);
        res.status(500).json({error: "Error al eliminar la inscripcion"});
    } 
};

// Actualizar inscripción
export const updateInscripcion = async (req, res) => {
  try {
    const { id } = req.params;
    const { idAlumno, idDetalle } = req.body;

    if (!idAlumno || !idDetalle) {
      return res.status(400).json({ error: "Faltan datos para actualizar inscripción" });
    }

    const [result] = await db.query(
      "UPDATE Inscripcion SET idAlumno = ?, idDetalle = ? WHERE idInscripcion = ?",
      [idAlumno, idDetalle, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Inscripción no encontrada" });
    }

    res.json({ mensaje: "Inscripción actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar inscripción:", error);
    res.status(500).json({ error: "Error al actualizar inscripción" });
  }
};
