SET NAMES utf8mb4;
SET CHARACTER SET utf8mb4;

CREATE DATABASE IF NOT EXISTS cvdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cvdb;

CREATE TABLE IF NOT EXISTS persona (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  apellido VARCHAR(100),
  ciudad VARCHAR(100),
  foto VARCHAR(255)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS formacion (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titulo VARCHAR(200),
  institucion VARCHAR(200),
  anio VARCHAR(10),
  persona_id INT,
  FOREIGN KEY (persona_id) REFERENCES persona(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO persona (nombre, apellido, ciudad, foto) VALUES
('Vladimir', 'Huanca Quispe', 'La Paz, Bolivia', 'https://avatars.githubusercontent.com/Vladimir456');

INSERT INTO formacion (titulo, institucion, anio, persona_id) VALUES
('Licenciatura en Ingeniería de Sistemas Informáticos', 'Universidad Privada del Valle (Univalle)', '2023', 1),
('Título en Provisión Nacional en Ingeniería de Sistemas', 'Universidad Privada del Valle (Univalle)', '2023', 1),
('Diplomado en Big Data y Análisis de Datos', 'Universidad Pública de El Alto (UPEA)', '2023', 1),
('Diplomado en Educación Superior Basado en Competencias con Enfoque en Tecnología e Innovación', 'Universidad Privada del Valle (Univalle)', '2023', 1),
('Diplomado en Redes y Telecomunicaciones', 'Universidad Amazónica de Pando', '2025', 1),
('Técnico Superior en Inglés', 'Instituto First Class', '2021', 1);