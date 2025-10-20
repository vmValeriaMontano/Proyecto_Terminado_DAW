import express from 'express';
import { getNotas, addNota, deleteNota, updateNota } from '../controllers/notaController.js';
import { verificarToken, verificarRol} from '../middlewares/authMiddleware.js';

const router = express.Router();

// Obtener todas las notas
router.get('/',verificarToken, getNotas);

// Solo maestro o admin pueden agregar notas
router.post("/", verificarToken, verificarRol(["maestro", "admin"]), addNota);  

// Solo admin puede eliminar
router.delete("/:id", verificarToken, verificarRol(["admin"]), deleteNota);

// Actualizar nota
router.put("/:id",verificarToken, updateNota);


export default router; 