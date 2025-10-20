import express from "express";
import { getMaterias, addMateria, deleteMateria, updateMateria } from "../controllers/materiaController.js";
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// GET: listar todas las materias
router.get("/",verificarToken, getMaterias);

// POST: agregar una nueva materia
router.post("/",verificarToken, addMateria);

// DELETE: eliminar una materia por ID
router.delete("/:id",verificarToken, deleteMateria);

// PUT: actualizar una materia por ID
router.put("/:id",verificarToken, updateMateria);


export default router;
