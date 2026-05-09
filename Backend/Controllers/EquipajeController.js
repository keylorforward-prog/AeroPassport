'use strict';

/**
 * EquipajeController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Equipaje.
 * Gestiona las operaciones CRUD sobre la tabla EQUIPAJE.
 *
 * Relaciones (eager loading):
 *   - pasaje → pasaje al que pertenece el equipaje (FK: ID_Pasaje)
 *              incluye la reserva padre del pasaje para tener contexto completo
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Equipaje, Pasaje, Reserva } = require('../Models/Index');

// ── GET /api/equipajes ────────────────────────────────────────────────────────
/**
 * getAll — Lista todo el equipaje registrado, con su pasaje y reserva asociada.
 */
const getAll = async (req, res) => {
  try {
    const equipajes = await Equipaje.findAll({
      include: [
        {
          model: Pasaje, as: 'pasaje',
          include: [{ model: Reserva, as: 'reserva' }], // reserva a la que pertenece el pasaje
        },
      ],
    });
    return res.status(200).json(equipajes);
  } catch (error) {
    console.error('[EquipajeController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener equipajes', error: error.message });
  }
};

// ── GET /api/equipajes/:id ────────────────────────────────────────────────────
/**
 * getById — Obtiene un equipaje por ID_Equipaje con su pasaje y reserva.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const equipaje = await Equipaje.findByPk(id, {
      include: [
        {
          model: Pasaje, as: 'pasaje',
          include: [{ model: Reserva, as: 'reserva' }],
        },
      ],
    });
    if (!equipaje) return res.status(404).json({ message: `Equipaje con ID ${id} no encontrado` });
    return res.status(200).json(equipaje);
  } catch (error) {
    console.error('[EquipajeController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener equipaje', error: error.message });
  }
};

// ── POST /api/equipajes ───────────────────────────────────────────────────────
/**
 * create — Registra un nuevo equipaje para un pasaje.
 * Body: { ID_Pasaje, peso_kg?, tipo_equipaje?, estado_equipaje?, etiqueta_pasaje? }
 *
 * Nota: todos los campos excepto ID_Pasaje son allowNull: true en el modelo,
 * lo que permite registrar el equipaje e ir completando datos después.
 */
const create = async (req, res) => {
  try {
    const { ID_Pasaje, peso_kg, tipo_equipaje, estado_equipaje, etiqueta_pasaje } = req.body;

    // ID_Pasaje es la FK obligatoria (NOT NULL) en el modelo Equipaje
    if (!ID_Pasaje) {
      return res.status(400).json({ message: 'ID_Pasaje es obligatorio para registrar equipaje' });
    }

    const nuevo = await Equipaje.create({ ID_Pasaje, peso_kg, tipo_equipaje, estado_equipaje, etiqueta_pasaje });
    return res.status(201).json({ message: 'Equipaje registrado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[EquipajeController.create]', error);
    return res.status(500).json({ message: 'Error al registrar equipaje', error: error.message });
  }
};

// ── PUT /api/equipajes/:id ────────────────────────────────────────────────────
/**
 * update — Actualiza datos del equipaje (p.ej. estado_equipaje a "En bodega").
 * Body: campos opcionales a modificar.
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Pasaje, peso_kg, tipo_equipaje, estado_equipaje, etiqueta_pasaje } = req.body;

    const equipaje = await Equipaje.findByPk(id);
    if (!equipaje) return res.status(404).json({ message: `Equipaje con ID ${id} no encontrado` });

    await equipaje.update({ ID_Pasaje, peso_kg, tipo_equipaje, estado_equipaje, etiqueta_pasaje });
    return res.status(200).json({ message: 'Equipaje actualizado exitosamente', data: equipaje });
  } catch (error) {
    console.error('[EquipajeController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar equipaje', error: error.message });
  }
};

// ── DELETE /api/equipajes/:id ─────────────────────────────────────────────────
/**
 * remove — Elimina un registro de equipaje.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const equipaje = await Equipaje.findByPk(id);
    if (!equipaje) return res.status(404).json({ message: `Equipaje con ID ${id} no encontrado` });

    await equipaje.destroy();
    return res.status(200).json({ message: `Equipaje con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[EquipajeController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar equipaje', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
