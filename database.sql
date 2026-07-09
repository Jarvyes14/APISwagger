CREATE DATABASE IF NOT EXISTS tareas_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE tareas_db;

CREATE TABLE IF NOT EXISTS tareas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    descripcion TEXT,
    estado ENUM('pendiente','en_progreso','completada') DEFAULT 'pendiente',
    fecha_limite DATE,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO tareas (titulo, descripcion, estado, fecha_limite) VALUES
('Preparar documentacion Swagger', 'Agregar schemas, ejemplos y responses a todos los endpoints.', 'pendiente', '2026-07-15'),
('Configurar base de datos', 'Crear la base tareas_db y validar el pool de conexiones.', 'en_progreso', '2026-07-10'),
('Probar GET de tareas', 'Verificar lista completa y filtro por estado desde Swagger UI.', 'completada', '2026-07-09'),
('Revisar validaciones', 'Confirmar errores 400 para titulo, estado y fecha_limite.', 'pendiente', '2026-07-18'),
('Preparar entrega final', 'Confirmar codigos 200, 201, 204 y 404 en Swagger UI.', 'en_progreso', '2026-07-22');
