const pool = require('../config/db');

const ESTADOS_VALIDOS = ['pendiente', 'en_progreso', 'completada'];

function esIdValido(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}

function esEstadoValido(estado) {
  return ESTADOS_VALIDOS.includes(estado);
}

function esTituloValido(titulo) {
  return typeof titulo === 'string' && titulo.trim().length > 0;
}

function normalizarFecha(fechaLimite) {
  if (fechaLimite === undefined || fechaLimite === null || fechaLimite === '') {
    return null;
  }

  return fechaLimite;
}

function esFechaValida(fechaLimite) {
  if (fechaLimite === undefined || fechaLimite === null || fechaLimite === '') {
    return true;
  }

  if (typeof fechaLimite !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(fechaLimite)) {
    return false;
  }

  const fecha = new Date(`${fechaLimite}T00:00:00Z`);

  return !Number.isNaN(fecha.getTime()) && fecha.toISOString().startsWith(fechaLimite);
}

async function buscarTareaPorId(id) {
  const [rows] = await pool.execute('SELECT * FROM tareas WHERE id = ?', [id]);

  return rows[0] || null;
}

async function listarTareas(req, res) {
  try {
    const { estado } = req.query;

    if (estado && !esEstadoValido(estado)) {
      return res.status(400).json({
        message: 'El estado debe ser pendiente, en_progreso o completada'
      });
    }

    const sql = estado
      ? 'SELECT * FROM tareas WHERE estado = ? ORDER BY id ASC'
      : 'SELECT * FROM tareas ORDER BY id ASC';
    const params = estado ? [estado] : [];
    const [rows] = await pool.execute(sql, params);

    return res.status(200).json(rows);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al listar tareas',
      error: error.message
    });
  }
}

async function obtenerTarea(req, res) {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(400).json({
        message: 'El id debe ser un entero positivo'
      });
    }

    const tarea = await buscarTareaPorId(id);

    if (!tarea) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    return res.status(200).json(tarea);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al obtener tarea',
      error: error.message
    });
  }
}

async function crearTarea(req, res) {
  try {
    const body = req.body || {};
    const {
      titulo,
      descripcion = null,
      estado = 'pendiente',
      fecha_limite: fechaLimite = null
    } = body;

    if (!esTituloValido(titulo)) {
      return res.status(400).json({
        message: 'El titulo es obligatorio'
      });
    }

    if (!esEstadoValido(estado)) {
      return res.status(400).json({
        message: 'El estado debe ser pendiente, en_progreso o completada'
      });
    }

    if (!esFechaValida(fechaLimite)) {
      return res.status(400).json({
        message: 'La fecha_limite debe tener formato YYYY-MM-DD'
      });
    }

    const [result] = await pool.execute(
      `INSERT INTO tareas (titulo, descripcion, estado, fecha_limite)
       VALUES (?, ?, ?, ?)`,
      [titulo.trim(), descripcion, estado, normalizarFecha(fechaLimite)]
    );

    const tareaCreada = await buscarTareaPorId(result.insertId);

    return res.status(201).json(tareaCreada);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al crear tarea',
      error: error.message
    });
  }
}

async function reemplazarTarea(req, res) {
  try {
    const { id } = req.params;
    const body = req.body || {};
    const {
      titulo,
      descripcion = null,
      estado,
      fecha_limite: fechaLimite = null
    } = body;

    if (!esIdValido(id)) {
      return res.status(400).json({
        message: 'El id debe ser un entero positivo'
      });
    }

    if (!esTituloValido(titulo)) {
      return res.status(400).json({
        message: 'El titulo es obligatorio'
      });
    }

    if (!esEstadoValido(estado)) {
      return res.status(400).json({
        message: 'El estado debe ser pendiente, en_progreso o completada'
      });
    }

    if (!esFechaValida(fechaLimite)) {
      return res.status(400).json({
        message: 'La fecha_limite debe tener formato YYYY-MM-DD'
      });
    }

    const tareaExistente = await buscarTareaPorId(id);

    if (!tareaExistente) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    await pool.execute(
      `UPDATE tareas
       SET titulo = ?, descripcion = ?, estado = ?, fecha_limite = ?
       WHERE id = ?`,
      [titulo.trim(), descripcion, estado, normalizarFecha(fechaLimite), id]
    );

    const tareaActualizada = await buscarTareaPorId(id);

    return res.status(200).json(tareaActualizada);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al reemplazar tarea',
      error: error.message
    });
  }
}

async function actualizarEstado(req, res) {
  try {
    const { id } = req.params;
    const body = req.body || {};
    const campos = Object.keys(body);
    const { estado } = body;

    if (!esIdValido(id)) {
      return res.status(400).json({
        message: 'El id debe ser un entero positivo'
      });
    }

    if (campos.length !== 1 || !campos.includes('estado')) {
      return res.status(400).json({
        message: 'El body debe incluir unicamente el campo estado'
      });
    }

    if (!esEstadoValido(estado)) {
      return res.status(400).json({
        message: 'El estado debe ser pendiente, en_progreso o completada'
      });
    }

    const tareaExistente = await buscarTareaPorId(id);

    if (!tareaExistente) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    await pool.execute('UPDATE tareas SET estado = ? WHERE id = ?', [estado, id]);

    const tareaActualizada = await buscarTareaPorId(id);

    return res.status(200).json(tareaActualizada);
  } catch (error) {
    return res.status(500).json({
      message: 'Error al actualizar estado',
      error: error.message
    });
  }
}

async function eliminarTarea(req, res) {
  try {
    const { id } = req.params;

    if (!esIdValido(id)) {
      return res.status(400).json({
        message: 'El id debe ser un entero positivo'
      });
    }

    const [result] = await pool.execute('DELETE FROM tareas WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Tarea no encontrada'
      });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({
      message: 'Error al eliminar tarea',
      error: error.message
    });
  }
}

module.exports = {
  listarTareas,
  obtenerTarea,
  crearTarea,
  reemplazarTarea,
  actualizarEstado,
  eliminarTarea
};
