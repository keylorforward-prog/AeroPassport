'use strict';

/**
 * AvionController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Avion.
 * Gestiona las operaciones CRUD sobre la tabla AVION.
 *
 * Relaciones (eager loading):
 *   - aerolinea → aerolínea propietaria del avión (FK: ID_Aerolinea)
 *   - asientos  → asientos disponibles en este avión
 *   - vuelos    → vuelos programados para este avión
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Avion, Aerolinea, Asiento, Vuelo } = require('../Models/Index');

// ── GET /api/aviones ──────────────────────────────────────────────────────────
/** getAll — Lista todos los aviones con su aerolínea, asientos y vuelos. */
const getAll = async (req, res) => {
  try {
    const aviones = await Avion.findAll({
      include: [
        { model: Aerolinea, as: 'aerolinea' }, // aerolínea a la que pertenece
        { model: Asiento,   as: 'asientos'  }, // distribución de asientos
        { model: Vuelo,     as: 'vuelos'    }, // vuelos asignados a este avión
      ],
    });
    return res.status(200).json(aviones);
  } catch (error) {
    console.error('[AvionController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener aviones', error: error.message });
  }
};

// ── GET /api/aviones/:id ──────────────────────────────────────────────────────
/** getById — Obtiene un avión por ID_Avion con sus relaciones. */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const avion = await Avion.findByPk(id, {
      include: [
        { model: Aerolinea, as: 'aerolinea' },
        { model: Asiento,   as: 'asientos'  },
        { model: Vuelo,     as: 'vuelos'    },
      ],
    });
    if (!avion) return res.status(404).json({ message: `Avión con ID ${id} no encontrado` });
    return res.status(200).json(avion);
  } catch (error) {
    console.error('[AvionController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener avión', error: error.message });
  }
};

// ── POST /api/aviones ─────────────────────────────────────────────────────────
/**
 * create — Registra un nuevo avión.
 * Body: { ID_Aerolinea, modelo_avion, capacida_economica, capacidad_primera, estado_avion }
 * Nota: el campo del modelo tiene typo original "capacida_economica" (sin 'd') — se respeta.
 */
const create = async (req, res) => {
  try {
    const { ID_Aerolinea, modelo_avion, capacida_economica, capacidad_primera, estado_avion } = req.body;

    // Todos los campos son NOT NULL según el modelo Avion
    if (!ID_Aerolinea || !modelo_avion || !capacida_economica || !capacidad_primera || !estado_avion) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios para registrar un avión' });
    }

    const nuevo = await Avion.create({ ID_Aerolinea, modelo_avion, capacida_economica, capacidad_primera, estado_avion });
    return res.status(201).json({ message: 'Avión creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[AvionController.create]', error);
    return res.status(500).json({ message: 'Error al crear avión', error: error.message });
  }
};

// ── PUT /api/aviones/:id ──────────────────────────────────────────────────────
/** update — Actualiza datos de un avión (p.ej. cambiar estado_avion). */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Aerolinea, modelo_avion, capacida_economica, capacidad_primera, estado_avion } = req.body;

    const avion = await Avion.findByPk(id);
    if (!avion) return res.status(404).json({ message: `Avión con ID ${id} no encontrado` });

    await avion.update({ ID_Aerolinea, modelo_avion, capacida_economica, capacidad_primera, estado_avion });
    return res.status(200).json({ message: 'Avión actualizado exitosamente', data: avion });
  } catch (error) {
    console.error('[AvionController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar avión', error: error.message });
  }
};

// ── DELETE /api/aviones/:id ───────────────────────────────────────────────────
/** remove — Elimina un avión. ATENCIÓN: si tiene asientos o vuelos, la DB lanzará error FK. */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const avion = await Avion.findByPk(id);
    if (!avion) return res.status(404).json({ message: `Avión con ID ${id} no encontrado` });

    await avion.destroy();
    return res.status(200).json({ message: `Avión con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[AvionController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar avión', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
