const swaggerJSDoc = require('swagger-jsdoc');
const path = require('path');

const PORT = process.env.PORT || 4000;
const SERVER_URL = process.env.SERVER_URL || `http://localhost:${PORT}`;
const routesPattern = path.join(__dirname, '..', 'routes', '*.js').replace(/\\/g, '/');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Tareas',
      version: '1.0.0',
      description: 'CRUD de tareas documentado con Swagger'
    },
    servers: [
      {
        url: SERVER_URL,
        description: 'Servidor local'
      }
    ],
    tags: [
      {
        name: 'Tareas',
        description: 'Operaciones CRUD para tareas'
      }
    ],
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1
            },
            titulo: {
              type: 'string',
              example: 'Preparar entrega'
            },
            descripcion: {
              type: 'string',
              nullable: true,
              example: 'Revisar documentacion y pruebas'
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'pendiente'
            },
            fecha_limite: {
              type: 'string',
              format: 'date',
              nullable: true,
              example: '2026-07-15'
            },
            creado_en: {
              type: 'string',
              format: 'date-time',
              example: '2026-07-08 12:00:00'
            }
          }
        },
        TareaInput: {
          type: 'object',
          required: ['titulo'],
          properties: {
            titulo: {
              type: 'string',
              example: 'Preparar entrega'
            },
            descripcion: {
              type: 'string',
              nullable: true,
              example: 'Revisar documentacion y pruebas'
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              default: 'pendiente',
              example: 'pendiente'
            },
            fecha_limite: {
              type: 'string',
              format: 'date',
              nullable: true,
              example: '2026-07-15'
            }
          }
        },
        TareaPutInput: {
          type: 'object',
          required: ['titulo', 'estado'],
          properties: {
            titulo: {
              type: 'string',
              example: 'Actualizar documentacion'
            },
            descripcion: {
              type: 'string',
              nullable: true,
              example: 'Completar README y ejemplos'
            },
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'en_progreso'
            },
            fecha_limite: {
              type: 'string',
              format: 'date',
              nullable: true,
              example: '2026-07-20'
            }
          }
        },
        EstadoInput: {
          type: 'object',
          required: ['estado'],
          properties: {
            estado: {
              type: 'string',
              enum: ['pendiente', 'en_progreso', 'completada'],
              example: 'completada'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Recurso no encontrado'
            }
          }
        }
      }
    }
  },
  apis: [routesPattern]
};

module.exports = swaggerJSDoc(swaggerOptions);
