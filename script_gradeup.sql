-- PROYECTO: GradeUp - Base de Datos 
-- base de datos
CREATE DATABASE gradeup_db;
USE gradeup_db;

-- Tabla: Maestro
CREATE TABLE Maestro (
    idMaestro INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    dui VARCHAR(10) UNIQUE NOT NULL
);

-- Tabla: Materia
CREATE TABLE Materia (
    idMateria INT AUTO_INCREMENT PRIMARY KEY,
    nombreMateria VARCHAR(50) NOT NULL
);

-- Tabla: Alumno
CREATE TABLE Alumno (
    idAlumno INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    apellido VARCHAR(50) NOT NULL,
    carnet VARCHAR(15) UNIQUE NOT NULL
);

-- Tabla: DetallesMateria
-- Relaciona qué maestro imparte qué materia
CREATE TABLE DetallesMateria (
    idDetalle INT AUTO_INCREMENT PRIMARY KEY,
    idMaestro INT NOT NULL,
    idMateria INT NOT NULL,
    FOREIGN KEY (idMaestro) REFERENCES Maestro(idMaestro)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (idMateria) REFERENCES Materia(idMateria)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- Tabla: Inscripcion
-- Relaciona qué alumno está inscrito en qué materia (por el detalle)
CREATE TABLE Inscripcion (
    idInscripcion INT AUTO_INCREMENT PRIMARY KEY,
    idAlumno INT NOT NULL,
    idDetalle INT NOT NULL,
    FOREIGN KEY (idAlumno) REFERENCES Alumno(idAlumno)
        ON UPDATE CASCADE
        ON DELETE CASCADE,
    FOREIGN KEY (idDetalle) REFERENCES DetallesMateria(idDetalle)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- Tabla: Notas
-- Notas individuales del alumno por inscripción
CREATE TABLE Notas (
    idNota INT AUTO_INCREMENT PRIMARY KEY,
    idInscripcion INT NOT NULL,
    nota1 DECIMAL(5,2),
    nota2 DECIMAL(5,2),
    nota3 DECIMAL(5,2),
    promedio DECIMAL(5,2) GENERATED ALWAYS AS (
        ROUND((COALESCE(nota1,0) + COALESCE(nota2,0) + COALESCE(nota3,0)) / 3, 2)
    ) STORED,
    FOREIGN KEY (idInscripcion) REFERENCES Inscripcion(idInscripcion)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- INSERTS de prueba
-- Maestros
INSERT INTO Maestro (nombre, apellido, dui) VALUES
('Javier', 'Ramos', '12345678-9'),
('Daniela', 'Hernandez', '98765432-1');

-- Materias
INSERT INTO Materia (nombreMateria) VALUES
('Matemáticas'),
('Lenguaje'),
('Ciencias');

-- Alumnos
INSERT INTO Alumno (nombre, apellido, carnet) VALUES
('Valeria', 'Montano', 'MG250290'),
('Francisco', 'Alas', 'FA220180'),
('Tiffany', 'Benitez', 'TB210340');

-- Relación Maestro - Materia
INSERT INTO DetallesMateria (idMaestro, idMateria) VALUES
(1, 1),  -- Javier imparte Matemáticas
(2, 2);  -- Daniela imparte Lenguaje

-- Inscripciones
INSERT INTO Inscripcion (idAlumno, idDetalle) VALUES
(1, 1),  -- Valeria inscrita en Matemáticas con Javier
(2, 2),  -- Francisco en Lenguaje con Daniela
(3, 1);  -- Tiffany también en Matemáticas con Javier

-- Notas (con promedio automático)
INSERT INTO Notas (idInscripcion, nota1, nota2, nota3) VALUES
(1, 9.0, 8.5, 9.5),
(2, 7.5, 8.0, 7.0),
(3, 6.0, 7.5, 8.0);

--  Verificar
-- Mostrar las notas con promedio calculado y nombres
SELECT 
    a.nombre AS Alumno,
    m.nombreMateria AS Materia,
    ma.nombre AS Maestro,
    n.nota1, n.nota2, n.nota3, n.promedio
FROM Notas n
JOIN Inscripcion i ON n.idInscripcion = i.idInscripcion
JOIN Alumno a ON i.idAlumno = a.idAlumno
JOIN DetallesMateria d ON i.idDetalle = d.idDetalle
JOIN Maestro ma ON d.idMaestro = ma.idMaestro
JOIN Materia m ON d.idMateria = m.idMateria;
