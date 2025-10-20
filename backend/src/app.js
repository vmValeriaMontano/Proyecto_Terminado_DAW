import express from "express";
import cors from "cors";
import {db} from "./config/db.js";
import alumnosRoutes from "./routes/alumnoRoutes.js";
import maestroRoutes from "./routes/maestroRoutes.js";
import materiaRoutes from "./routes/materiaRoutes.js";
import inscripcionRoutes from "./routes/inscripcionRoutes.js";
import notaRoutes from "./routes/notaRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

//Rutas Base
app.use("/api/alumnos", alumnosRoutes);
app.use("/api/maestros", maestroRoutes); 
app.use("/api/materias", materiaRoutes);
app.use("/api/inscripciones", inscripcionRoutes);
app.use("/api/notas", notaRoutes);
app.use("/api/auth", authRoutes);


//Ruta raiz para probar
app.get("/", (req, res) => {
  res.send("Bienvenido a la API de GradeUp");
});

export default app;