'use strict';

/**
 * AsientoController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Asiento.
 * Gestiona las operaciones CRUD sobre la tabla ASIENTO.
 *
 * Relaciones (eager loading):
 *   - avion → avión al que pertenece el asiento (incluye su aerolínea)
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Asiento, Avion, Aerolinea } = require('../Models/Index');

// ── GET /api/asientos ─────────────────────────────────────────────────────────
/**
 * getAll — Lista todos los asientos con el avión y aerolínea correspondiente.
 */
const getAll = async (req, res) => {
  try {
    const asientos = await Asiento.findAll({
      include: [
        {
          model: Avion, as: 'avion',
          include: [{ model: Aerolinea, as: 'aerolinea' }], // aerolínea del avión
        },
      ],
    });
    return res.status(200).json(asientos);
  } catch (error) {
    console.error('[AsientoController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener asientos', error: error.message });
  }
};

// ── GET /api/asientos/:id ─────────────────────────────────────────────────────
/**
 * getById — Obtiene un asiento por ID_Asiento con su avión y aerolínea.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const asiento = await Asiento.findByPk(id, {
      include: [
        {
          model: Avion, as: 'avion',
          include: [{ model: Aerolinea, as: 'aerolinea' }],
        },
      ],
    });
    if (!asiento) return res.status(404).json({ message: `Asiento con ID ${id} no encontrado` });
    return res.status(200).json(asiento);
  } catch (error) {
    console.error('[AsientoController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener asiento', error: error.message });
  }
};

// ── POST /api/asientos ────────────────────────────────────────────────────────
/**
 * create — Registra un nuevo asiento en un avión.
 * Body: { ID_Avion, numero_asiento, clase_asiento, disponible_asiento? }
 */
const create = async (req, res) => {
  try {
    const { ID_Avion, numero_asiento, clase_asiento, disponible_asiento } = req.body;

    // ID_Avion, numero_asiento y clase_asiento son NOT NULL en el modelo
    if (!ID_Avion || !numero_asiento || !clase_asiento) {
      return res.status(400).json({ message: 'ID_Avion, numero_asiento y clase_asiento son obligatorios' });
    }

    // disponible_asiento tiene defaultValue: true en el modelo, por eso es opcional aquí
    const nuevo = await Asiento.create({ ID_Avion, numero_asiento, clase_asiento, disponible_asiento });
    return res.status(201).json({ message: 'Asiento creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[AsientoController.create]', error);
    return res.status(500).json({ message: 'Error al crear asiento', error: error.message });
  }
};

// ── PUT /api/asientos/:id ─────────────────────────────────────────────────────
/**
 * update — Actualiza un asiento (p.ej. marcar disponible_asiento = false al venderlo).
 * Body: { ID_Avion?, numero_asiento?, clase_asiento?, disponible_asiento? }
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Avion, numero_asiento, clase_asiento, disponible_asiento } = req.body;

    const asiento = await Asiento.findByPk(id);
    if (!asiento) return res.status(404).json({ message: `Asiento con ID ${id} no encontrado` });

    // Actualizamos solo los campos que lleguen en el body
    await asiento.update({ ID_Avion, numero_asiento, clase_asiento, disponible_asiento });
    return res.status(200).json({ message: 'Asiento actualizado exitosamente', data: asiento });
  } catch (error) {
    console.error('[AsientoController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar asiento', error: error.message });
  }
};

// ── DELETE /api/asientos/:id ──────────────────────────────────────────────────
/**
 * remove — Elimina un asiento.
 * ATENCIÓN: si tiene pasajes asociados la DB lanzará error de FK.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const asiento = await Asiento.findByPk(id);
    if (!asiento) return res.status(404).json({ message: `Asiento con ID ${id} no encontrado` });

    await asiento.destroy();
    return res.status(200).json({ message: `Asiento con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[AsientoController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar asiento', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
