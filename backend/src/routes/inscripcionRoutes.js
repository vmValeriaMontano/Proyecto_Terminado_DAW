import express from 'express';
import { getInscripciones, addInscripcion, deleteInscripcion, updateInscripcion } from "../controllers/inscripcionController.js";
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// GET: listar todas las inscripciones
router.get('/',verificarToken, getInscripciones);

// POST: agregar una nueva inscripcion
router.post('/',verificarToken, addInscripcion);

// DELETE: eliminar una inscripcion por ID
router.delete('/:id',verificarToken, deleteInscripcion);

// PUT: actualizar una inscripcion por ID
router.put('/:id',verificarToken, updateInscripcion);


export default router;