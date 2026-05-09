'use strict';

/**
 * AerolineaController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Aerolinea.
 * Gestiona las operaciones CRUD sobre la tabla AEROLINEA.
 *
 * Relaciones que se cargan (eager loading):
 *   - aviones  → todos los aviones que pertenecen a esta aerolínea
 *   - vuelos   → todos los vuelos operados por esta aerolínea
 * ─────────────────────────────────────────────────────────────────────────────
 */

// Importamos los modelos desde el Index centralizado
const { Aerolinea, Avion, Vuelo } = require('../Models/Index');

// ── GET /api/aerolineas ───────────────────────────────────────────────────────
/**
 * getAll — Lista todas las aerolíneas con sus aviones y vuelos asociados.
 * @param {import('express').Request}  req
 * @param {import('express').Response} res
 */
const getAll = async (req, res) => {
  try {
    const aerolineas = await Aerolinea.findAll({
      include: [
        { model: Avion,  as: 'aviones' }, // aviones que opera esta aerolínea
        { model: Vuelo,  as: 'vuelos'  }, // vuelos programados de esta aerolínea
      ],
    });

    return res.status(200).json(aerolineas);
  } catch (error) {
    console.error('[AerolineaController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener aerolíneas', error: error.message });
  }
};

// ── GET /api/aerolineas/:id ───────────────────────────────────────────────────
/**
 * getById — Obtiene una aerolínea por su ID primario con sus relaciones.
 * @param {import('express').Request}  req - req.params.id → ID_Aerolinea
 * @param {import('express').Response} res
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params; // ID_Aerolinea que viene en la URL

    const aerolinea = await Aerolinea.findByPk(id, {
      include: [
        { model: Avion, as: 'aviones' },
        { model: Vuelo, as: 'vuelos'  },
      ],
    });

    // Si no existe el registro, respondemos 404
    if (!aerolinea) {
      return res.status(404).json({ message: `Aerolínea con ID ${id} no encontrada` });
    }

    return res.status(200).json(aerolinea);
  } catch (error) {
    console.error('[AerolineaController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener aerolínea', error: error.message });
  }
};

// ── POST /api/aerolineas ──────────────────────────────────────────────────────
/**
 * create — Crea una nueva aerolínea.
 * Body esperado: { Nombre_Aerolinea, codigo_iata, pais_origen }
 * @param {import('express').Request}  req
 * @param {import('express').Response} res
 */
const create = async (req, res) => {
  try {
    const { Nombre_Aerolinea, codigo_iata, pais_origen } = req.body;

    // Validación básica: Nombre_Aerolinea es obligatorio según el modelo
    if (!Nombre_Aerolinea) {
      return res.status(400).json({ message: 'El campo Nombre_Aerolinea es obligatorio' });
    }

    // Sequelize asigna automáticamente el ID_Aerolinea por autoIncrement
    const nueva = await Aerolinea.create({ Nombre_Aerolinea, codigo_iata, pais_origen });

    return res.status(201).json({ message: 'Aerolínea creada exitosamente', data: nueva });
  } catch (error) {
    console.error('[AerolineaController.create]', error);
    return res.status(500).json({ message: 'Error al crear aerolínea', error: error.message });
  }
};

// ── PUT /api/aerolineas/:id ───────────────────────────────────────────────────
/**
 * update — Actualiza los datos de una aerolínea existente.
 * Body esperado: { Nombre_Aerolinea?, codigo_iata?, pais_origen? }
 * @param {import('express').Request}  req - req.params.id → ID_Aerolinea
 * @param {import('express').Response} res
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { Nombre_Aerolinea, codigo_iata, pais_origen } = req.body;

    // Verificamos que el registro exista antes de actualizar
    const aerolinea = await Aerolinea.findByPk(id);
    if (!aerolinea) {
      return res.status(404).json({ message: `Aerolínea con ID ${id} no encontrada` });
    }

    // Actualizamos solo los campos que lleguen en el body (Sequelize ignora los undefined)
    await aerolinea.update({ Nombre_Aerolinea, codigo_iata, pais_origen });

    return res.status(200).json({ message: 'Aerolínea actualizada exitosamente', data: aerolinea });
  } catch (error) {
    console.error('[AerolineaController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar aerolínea', error: error.message });
  }
};

// ── DELETE /api/aerolineas/:id ────────────────────────────────────────────────
/**
 * remove — Elimina una aerolínea por su ID.
 * ATENCIÓN: Si tiene aviones o vuelos asociados, la DB lanzará error de FK.
 * @param {import('express').Request}  req - req.params.id → ID_Aerolinea
 * @param {import('express').Response} res
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;

    const aerolinea = await Aerolinea.findByPk(id);
    if (!aerolinea) {
      return res.status(404).json({ message: `Aerolínea con ID ${id} no encontrada` });
    }

    await aerolinea.destroy(); // Elimina el registro de la tabla

    return res.status(200).json({ message: `Aerolínea con ID ${id} eliminada exitosamente` });
  } catch (error) {
    console.error('[AerolineaController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar aerolínea', error: error.message });
  }
};

// ── Exportamos todas las funciones del controller ─────────────────────────────
module.exports = { getAll, getById, create, update, remove };
