import express from 'express';
import { getMaestros, addMaestro, deleteMaestro,updateMaestro } from "../controllers/maestroController.js";
import { verificarToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

//GET: listar todos los maestros
router.get("/",verificarToken, getMaestros);

//POST: agregar un nuevo maestro
router.post("/",verificarToken, addMaestro);

//DELETE: eliminar un maestro
router.delete("/:id",verificarToken, deleteMaestro);

//PUT: actualizar un maestro
router.put("/:id",verificarToken, updateMaestro);


export default router;