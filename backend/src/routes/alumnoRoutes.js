import express from 'express';
import {getAlumnos, addAlumno, deleteAlumno, updateAlumno} from '../controllers/alumnoController.js';
import { verificarToken, verificarRol } from '../middlewares/authMiddleware.js';

const router = express.Router();

//GET Listar los alumnos
router.get('/',verificarToken, getAlumnos);

//POST Agregar un nuevo alumno
router.post("/",verificarToken, verificarRol(["maestro", "admin"]), addAlumno);

//DELETE Eliminar un alumno por su ID /solo admin/
router.delete("/:id",verificarToken, verificarRol(["admin"]), deleteAlumno);

//PUT Actualizar un alumno
router.put("/:id",verificarToken, updateAlumno);


export default router;