import {db} from "../config/db.js";

//Obtener todos los maestros

export const getMaestros = async(req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM Maestro");
        res.json(rows);
    }catch (error) {
        console.error("Error al obtener los maestros: ", error);
        res.status(500).json({message: "Error al obtener los maestros"});
    }
};

//Agregar un nuevo maestro 
export const addMaestro = async (req, res) => {
    try{
        const { nombre, apellido, dui, materia } = req.body;

        if (!nombre || !apellido || !dui || !materia) {
          return res.status(400).json({ message: "Faltan datos obligatorios" });
        }

        //insertar maestro
        const [maestroResult] = await db.query(
          "INSERT INTO Maestro (nombre, apellido, dui) VALUES (?, ?, ?)",
          [nombre, apellido, dui]
        );
        
        const idMaestro = maestroResult.insertId;
        console.log("Maestro agregado con ID:", idMaestro);

        //insertar materia 
        const [materiaResult] = await db.query(
          "INSERT INTO Materia (nombreMateria) VALUES (?)",
          [materia]
        );
        const idMateria = materiaResult.insertId;
        console.log("Materia agregada con ID:", idMateria);

        //crear la relacion en DetallesMateria
        const [detalleResult] = await db.query(
          "INSERT INTO DetallesMateria (idMateria, idMaestro) VALUES (?, ?)",
          [idMateria, idMaestro]
        );
        console.log("Relación creada:", detalleResult);

        res.json({
          mensaje: "Maestro y materia agregados exitosamente",
          idMaestro,
          idMateria,
        });
    }catch (error) {
        console.error(" Error al agregar maestro:", error);
        res.status(500).json({ error: "Error al agregar el maestro" });
    }
};

//Eliminar un maestro
export const deleteMaestro = async(req, res) => {
    try{
        const {id} = req.params;

        const [result] = await db.query("DELETE FROM Maestro WHERE idMaestro=  ?", [id]);

        if(result.affectedRows === 0) {
            return res.status(404).json({error: "Maestro no encontrado"});

        }

        res.json({message: "Maestro eliminado exitosamente"});
    }catch (error) {
        console.error("Error al eliminar el maestro: ", error);
        res.status(500).json({error: "Error al eliminar el maestro"});
    }
};

// Actualizar maestro
export const updateMaestro = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, apellido, dui } = req.body;

    if (!nombre || !apellido || !dui) {
      return res.status(400).json({ error: "Faltan datos para actualizar el maestro" });
    }

    const [result] = await db.query(
      "UPDATE Maestro SET nombre = ?, apellido = ?, dui = ? WHERE idMaestro = ?",
      [nombre, apellido, dui, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Maestro no encontrado" });
    }

    res.json({ mensaje: "Maestro actualizado correctamente" });
  } catch (error) {
    console.error("Error al actualizar maestro:", error);
    res.status(500).json({ error: "Error al actualizar maestro" });
  }
};
