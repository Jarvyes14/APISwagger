# API REST de Tareas + Swagger

API REST CRUD hecha con Node.js, Express, MySQL/MariaDB y Swagger/OpenAPI.

## Requisitos

- Node.js
- MySQL o MariaDB
- npm

## Instalacion

```bash
npm install
```

## Configuracion

Copia o ajusta las variables de `.env`:

```env
PORT=4000
SERVER_URL=http://localhost:4000

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=tareas_db
```

## Base de datos

Ejecuta el script SQL:

```bash
mysql -u root -p < database.sql
```

El script crea la base `tareas_db`, la tabla `tareas` e inserta 5 registros de prueba con distintos estados.

## Ejecucion

```bash
npm start
```

Servidor:

```txt
http://localhost:4000
```

Swagger UI:

```txt
http://localhost:4000/api-docs
```

Swagger JSON:

```txt
http://localhost:4000/api-docs.json
```

Captura de Swagger UI:

```txt
screenshots/swagger-ui-top.png
```

Health check:

```txt
GET http://localhost:4000/api/health
```

## Endpoints

| Metodo | Ruta | Descripcion |
| --- | --- | --- |
| GET | `/api/tareas` | Lista todas las tareas |
| GET | `/api/tareas?estado=pendiente` | Filtra tareas por estado |
| GET | `/api/tareas/:id` | Obtiene una tarea por ID |
| POST | `/api/tareas` | Crea una tarea |
| PUT | `/api/tareas/:id` | Reemplaza una tarea completa |
| PATCH | `/api/tareas/:id/estado` | Actualiza solo el estado |
| DELETE | `/api/tareas/:id` | Elimina una tarea |

## Ejemplos de body

POST `/api/tareas`

```json
{
  "titulo": "Preparar entrega",
  "descripcion": "Revisar documentacion y probar endpoints",
  "estado": "pendiente",
  "fecha_limite": "2026-07-15"
}
```

PUT `/api/tareas/1`

```json
{
  "titulo": "Actualizar README",
  "descripcion": "Agregar pasos de instalacion y pruebas",
  "estado": "en_progreso",
  "fecha_limite": "2026-07-20"
}
```

PATCH `/api/tareas/1/estado`

```json
{
  "estado": "completada"
}
```

## Codigos esperados

- `200`: consultas y actualizaciones correctas.
- `201`: tarea creada.
- `204`: tarea eliminada.
- `400`: datos invalidos.
- `404`: tarea no encontrada.

## Pruebas desde Swagger UI

1. Abre `http://localhost:4000/api-docs`.
2. Ejecuta `GET /api/tareas`.
3. Ejecuta `POST /api/tareas` con el ejemplo incluido.
4. Ejecuta `GET /api/tareas/{id}` con el ID creado.
5. Ejecuta `PUT /api/tareas/{id}` para reemplazar la tarea.
6. Ejecuta `PATCH /api/tareas/{id}/estado` para modificar solo `estado`.
7. Ejecuta `DELETE /api/tareas/{id}` y confirma respuesta `204`.
8. Ejecuta `GET /api/tareas/{id}` y confirma respuesta `404`.
