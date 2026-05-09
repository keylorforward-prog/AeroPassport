'use strict';

/**
 * PasajeController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Pasaje.
 * Gestiona las operaciones CRUD sobre la tabla PASAJE.
 *
 * Relaciones (eager loading):
 *   - reserva  → reserva a la que pertenece este pasaje (FK: ID_Reserva)
 *   - asiento  → asiento asignado al pasajero (FK: ID_Asiento)
 *   - usuario  → pasajero titular del pasaje (FK: ID_Usuario)
 *   - equipajes→ equipajes registrados para este pasaje
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Pasaje, Reserva, Asiento, Usuario, Equipaje } = require('../Models/Index');

// Includes reutilizables para getAll y getById
const pasajeIncludes = [
  { model: Reserva,  as: 'reserva'   }, // reserva de origen
  { model: Asiento,  as: 'asiento'   }, // asiento asignado
  { model: Usuario,  as: 'usuario'   }, // titular del pasaje
  { model: Equipaje, as: 'equipajes' }, // equipaje registrado
];

// ── GET /api/pasajes ──────────────────────────────────────────────────────────
/**
 * getAll — Lista todos los pasajes con reserva, asiento, usuario y equipajes.
 */
const getAll = async (req, res) => {
  try {
    const pasajes = await Pasaje.findAll({ include: pasajeIncludes });
    return res.status(200).json(pasajes);
  } catch (error) {
    console.error('[PasajeController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener pasajes', error: error.message });
  }
};

// ── GET /api/pasajes/:id ──────────────────────────────────────────────────────
/**
 * getById — Obtiene un pasaje por ID_Pasaje con todas sus relaciones.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const pasaje = await Pasaje.findByPk(id, { include: pasajeIncludes });
    if (!pasaje) return res.status(404).json({ message: `Pasaje con ID ${id} no encontrado` });
    return res.status(200).json(pasaje);
  } catch (error) {
    console.error('[PasajeController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener pasaje', error: error.message });
  }
};

// ── POST /api/pasajes ─────────────────────────────────────────────────────────
/**
 * create — Emite un nuevo pasaje dentro de una reserva.
 * Body: { ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje?, precio_pasaje? }
 *
 * Nota: clase_pasaje y precio_pasaje son allowNull: true en el modelo,
 * por lo que son opcionales aquí.
 */
const create = async (req, res) => {
  try {
    const { ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje, precio_pasaje } = req.body;

    // Las tres FK son NOT NULL en el modelo Pasaje
    if (!ID_Reserva || !ID_Asiento || !ID_Usuario) {
      return res.status(400).json({ message: 'ID_Reserva, ID_Asiento e ID_Usuario son obligatorios' });
    }

    const nuevo = await Pasaje.create({ ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje, precio_pasaje });
    return res.status(201).json({ message: 'Pasaje emitido exitosamente', data: nuevo });
  } catch (error) {
    console.error('[PasajeController.create]', error);
    return res.status(500).json({ message: 'Error al emitir pasaje', error: error.message });
  }
};

// ── PUT /api/pasajes/:id ──────────────────────────────────────────────────────
/**
 * update — Actualiza un pasaje (p.ej. cambiar asiento o precio).
 * Body: campos opcionales a modificar.
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje, precio_pasaje } = req.body;

    const pasaje = await Pasaje.findByPk(id);
    if (!pasaje) return res.status(404).json({ message: `Pasaje con ID ${id} no encontrado` });

    await pasaje.update({ ID_Reserva, ID_Asiento, ID_Usuario, clase_pasaje, precio_pasaje });
    return res.status(200).json({ message: 'Pasaje actualizado exitosamente', data: pasaje });
  } catch (error) {
    console.error('[PasajeController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar pasaje', error: error.message });
  }
};

// ── DELETE /api/pasajes/:id ───────────────────────────────────────────────────
/**
 * remove — Elimina un pasaje.
 * ATENCIÓN: si tiene equipajes asociados la DB lanzará error de FK.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const pasaje = await Pasaje.findByPk(id);
    if (!pasaje) return res.status(404).json({ message: `Pasaje con ID ${id} no encontrado` });

    await pasaje.destroy();
    return res.status(200).json({ message: `Pasaje con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[PasajeController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar pasaje', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
