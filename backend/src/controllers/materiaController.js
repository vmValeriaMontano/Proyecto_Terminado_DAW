import {db} from '../config/db.js';

//Obtener todas las materias
export const getMaterias = async (req, res) => {
  try {
    const { nombre } = req.query;

    let query = `
      SELECT 
        m.idMateria,
        m.nombreMateria,
        ma.nombre AS nombreMaestro,
        ma.apellido AS apellidoMaestro
      FROM Materia m
      LEFT JOIN DetallesMateria d ON m.idMateria = d.idMateria
      LEFT JOIN Maestro ma ON d.idMaestro = ma.idMaestro
    `;

    const params = [];

    if (nombre) {
      query += " WHERE m.nombreMateria LIKE ?";
      params.push(`%${nombre}%`);
    }

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener materias:", error);
    res.status(500).json({ error: "Error al obtener las materias" });
  }
};


//Agregar nueva materia
export const addMateria = async (req, res) => {
  try {
    const { nombreMateria } = req.body;
    if (!nombreMateria) {
      return res.status(400).json({ error: "El nombre de la materia es obligatorio" });
    }

    const [result] = await db.query("INSERT INTO Materia (nombreMateria) VALUES (?)", [nombreMateria]);
    res.json({ mensaje: "Materia agregada exitosamente", id: result.insertId });
  } catch (error) {
    console.error("Error al agregar materia:", error);
    res.status(500).json({ error: "Error al agregar la materia" });
  }
};

//Eliminar materia
export const deleteMateria = async (req, res) => {
    try{ 
        const {id} = req.params;
        const [result] = await db.query("DELETE FROM Materia WHERE idMateria = ?", [id]);
        if(result.affectedRows === 0){
            return res.status(404).json({error: "Materia no encontrada"});
        }
        res.json({mensaje: "Materia eliminada exitosamente"});
    }catch(error){
        console.error("Error al eliminar materia", error);
        res.status(500).json({error: "Error al eliminar la materia"});
    }
};

// Actualizar materia
export const updateMateria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombreMateria } = req.body;

    if (!nombreMateria) {
      return res.status(400).json({ error: "Falta el nombre de la materia" });
    }

    const [result] = await db.query(
      "UPDATE Materia SET nombreMateria = ? WHERE idMateria = ?",
      [nombreMateria, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Materia no encontrada" });
    }

    res.json({ mensaje: "Materia actualizada correctamente" });
  } catch (error) {
    console.error("Error al actualizar materia:", error);
    res.status(500).json({ error: "Error al actualizar materia" });
  }
};
