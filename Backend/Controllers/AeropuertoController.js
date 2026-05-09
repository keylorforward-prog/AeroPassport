'use strict';

/**
 * AeropuertoController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Aeropuerto.
 * Gestiona las operaciones CRUD sobre la tabla AEROPUERTO.
 *
 * Relaciones que se cargan (eager loading):
 *   - vuelosOrigen  → vuelos que SALEN de este aeropuerto
 *   - vuelosDestino → vuelos que LLEGAN a este aeropuerto
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Aeropuerto, Vuelo } = require('../Models/Index');

// ── GET /api/aeropuertos ──────────────────────────────────────────────────────
/**
 * getAll — Lista todos los aeropuertos con sus vuelos de origen y destino.
 */
const getAll = async (req, res) => {
  try {
    const aeropuertos = await Aeropuerto.findAll({
      include: [
        { model: Vuelo, as: 'vuelosOrigen'  }, // vuelos que parten desde aquí
        { model: Vuelo, as: 'vuelosDestino' }, // vuelos que arriban aquí
      ],
    });

    return res.status(200).json(aeropuertos);
  } catch (error) {
    console.error('[AeropuertoController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener aeropuertos', error: error.message });
  }
};

// ── GET /api/aeropuertos/:id ──────────────────────────────────────────────────
/**
 * getById — Obtiene un aeropuerto por su ID con sus vuelos asociados.
 * @param req.params.id → ID_Aeropuerto
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;

    const aeropuerto = await Aeropuerto.findByPk(id, {
      include: [
        { model: Vuelo, as: 'vuelosOrigen'  },
        { model: Vuelo, as: 'vuelosDestino' },
      ],
    });

    if (!aeropuerto) {
      return res.status(404).json({ message: `Aeropuerto con ID ${id} no encontrado` });
    }

    return res.status(200).json(aeropuerto);
  } catch (error) {
    console.error('[AeropuertoController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener aeropuerto', error: error.message });
  }
};

// ── POST /api/aeropuertos ─────────────────────────────────────────────────────
/**
 * create — Crea un nuevo aeropuerto.
 * Body: { nombre_aeropuerto, codigo_iata_aeropuerto, ciudad_aeropuerto, pais_aeropuerto, zona_horaria }
 */
const create = async (req, res) => {
  try {
    const {
      nombre_aeropuerto,
      codigo_iata_aeropuerto,
      ciudad_aeropuerto,
      pais_aeropuerto,
      zona_horaria,
    } = req.body;

    // Todos estos campos son NOT NULL según el modelo
    if (!nombre_aeropuerto || !codigo_iata_aeropuerto || !ciudad_aeropuerto || !pais_aeropuerto || !zona_horaria) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios para crear un aeropuerto' });
    }

    const nuevo = await Aeropuerto.create({
      nombre_aeropuerto,
      codigo_iata_aeropuerto,
      ciudad_aeropuerto,
      pais_aeropuerto,
      zona_horaria,
    });

    return res.status(201).json({ message: 'Aeropuerto creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[AeropuertoController.create]', error);
    return res.status(500).json({ message: 'Error al crear aeropuerto', error: error.message });
  }
};

// ── PUT /api/aeropuertos/:id ──────────────────────────────────────────────────
/**
 * update — Actualiza un aeropuerto existente.
 * Body: campos opcionales a actualizar
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_aeropuerto, codigo_iata_aeropuerto, ciudad_aeropuerto, pais_aeropuerto, zona_horaria } = req.body;

    const aeropuerto = await Aeropuerto.findByPk(id);
    if (!aeropuerto) {
      return res.status(404).json({ message: `Aeropuerto con ID ${id} no encontrado` });
    }

    await aeropuerto.update({ nombre_aeropuerto, codigo_iata_aeropuerto, ciudad_aeropuerto, pais_aeropuerto, zona_horaria });

    return res.status(200).json({ message: 'Aeropuerto actualizado exitosamente', data: aeropuerto });
  } catch (error) {
    console.error('[AeropuertoController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar aeropuerto', error: error.message });
  }
};

// ── DELETE /api/aeropuertos/:id ───────────────────────────────────────────────
/**
 * remove — Elimina un aeropuerto por su ID.
 * ATENCIÓN: Si tiene vuelos de origen o destino, la DB lanzará error de FK.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    const aeropuerto = await Aeropuerto.findByPk(id);
    if (!aeropuerto) {
      return res.status(404).json({ message: `Aeropuerto con ID ${id} no encontrado` });
    }

    await aeropuerto.destroy();

    return res.status(200).json({ message: `Aeropuerto con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[AeropuertoController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar aeropuerto', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
