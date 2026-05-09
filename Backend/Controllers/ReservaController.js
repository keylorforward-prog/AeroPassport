'use strict';

/**
 * ReservaController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Reserva.
 * Gestiona las operaciones CRUD sobre la tabla RESERVA.
 *
 * Relaciones (eager loading):
 *   - usuario → usuario que realizó la reserva (FK: ID_Usuario)
 *   - vuelo   → vuelo al que pertenece la reserva (FK: ID_Vuelo)
 *   - pasajes → pasajes emitidos dentro de esta reserva
 *   - pagos   → pagos registrados para esta reserva
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Reserva, Usuario, Vuelo, Pasaje, Pago } = require('../Models/Index');

// Includes reutilizables para getAll y getById
const reservaIncludes = [
  { model: Usuario, as: 'usuario' }, // quién reservó
  { model: Vuelo,   as: 'vuelo'   }, // a qué vuelo pertenece
  { model: Pasaje,  as: 'pasajes' }, // pasajes generados
  { model: Pago,    as: 'pagos'   }, // pagos realizados
];

// ── GET /api/reservas ─────────────────────────────────────────────────────────
/**
 * getAll — Lista todas las reservas con usuario, vuelo, pasajes y pagos.
 */
const getAll = async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ include: reservaIncludes });
    return res.status(200).json(reservas);
  } catch (error) {
    console.error('[ReservaController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener reservas', error: error.message });
  }
};

// ── GET /api/reservas/:id ─────────────────────────────────────────────────────
/**
 * getById — Obtiene una reserva por ID_Reserva con todas sus relaciones.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id, { include: reservaIncludes });
    if (!reserva) return res.status(404).json({ message: `Reserva con ID ${id} no encontrada` });
    return res.status(200).json(reserva);
  } catch (error) {
    console.error('[ReservaController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener reserva', error: error.message });
  }
};

// ── POST /api/reservas ────────────────────────────────────────────────────────
/**
 * create — Crea una nueva reserva.
 * Body: {
 *   ID_Usuario, ID_Vuelo,
 *   fecha_reserva, estado_reserva,
 *   precio_total_reser, codigo_reserva
 * }
 */
const create = async (req, res) => {
  try {
    const {
      ID_Usuario, ID_Vuelo,
      fecha_reserva, estado_reserva,
      precio_total_reser, codigo_reserva,
    } = req.body;

    // Todos los campos son NOT NULL en el modelo Reserva
    if (!ID_Usuario || !ID_Vuelo || !fecha_reserva || !estado_reserva || !precio_total_reser || !codigo_reserva) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios para crear una reserva' });
    }

    // codigo_reserva es UNIQUE — si ya existe Sequelize lanzará error de unicidad
    const nueva = await Reserva.create({
      ID_Usuario, ID_Vuelo,
      fecha_reserva, estado_reserva,
      precio_total_reser, codigo_reserva,
    });

    return res.status(201).json({ message: 'Reserva creada exitosamente', data: nueva });
  } catch (error) {
    console.error('[ReservaController.create]', error);
    return res.status(500).json({ message: 'Error al crear reserva', error: error.message });
  }
};

// ── PUT /api/reservas/:id ─────────────────────────────────────────────────────
/**
 * update — Actualiza una reserva (p.ej. cambiar estado_reserva a "Cancelada").
 * Body: campos opcionales a modificar.
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      ID_Usuario, ID_Vuelo,
      fecha_reserva, estado_reserva,
      precio_total_reser, codigo_reserva,
    } = req.body;

    const reserva = await Reserva.findByPk(id);
    if (!reserva) return res.status(404).json({ message: `Reserva con ID ${id} no encontrada` });

    await reserva.update({
      ID_Usuario, ID_Vuelo,
      fecha_reserva, estado_reserva,
      precio_total_reser, codigo_reserva,
    });

    return res.status(200).json({ message: 'Reserva actualizada exitosamente', data: reserva });
  } catch (error) {
    console.error('[ReservaController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar reserva', error: error.message });
  }
};

// ── DELETE /api/reservas/:id ──────────────────────────────────────────────────
/**
 * remove — Elimina una reserva.
 * ATENCIÓN: si tiene pasajes o pagos asociados la DB lanzará error de FK.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id);
    if (!reserva) return res.status(404).json({ message: `Reserva con ID ${id} no encontrada` });

    await reserva.destroy();
    return res.status(200).json({ message: `Reserva con ID ${id} eliminada exitosamente` });
  } catch (error) {
    console.error('[ReservaController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar reserva', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
