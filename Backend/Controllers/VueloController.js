'use strict';

/**
 * VueloController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Vuelo.
 * Gestiona las operaciones CRUD sobre la tabla VUELO.
 *
 * Relaciones (eager loading):
 *   - aerolinea        → aerolínea que opera el vuelo (FK: ID_Aerolinea)
 *   - avion            → avión asignado al vuelo (FK: ID_Avion)
 *   - aeropuertoOrigen → aeropuerto de partida (FK: ID_Aeropuerto_Origen)
 *   - aeropuertoDestino→ aeropuerto de llegada (FK: ID_Aeropuerto_Destino)
 *   - reservas         → reservas activas en este vuelo
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Vuelo, Aerolinea, Avion, Aeropuerto, Reserva } = require('../Models/Index');

// Definición reutilizable de los includes para getAll y getById
const vueloIncludes = [
  { model: Aerolinea,  as: 'aerolinea'         }, // aerolínea operadora
  { model: Avion,      as: 'avion'             }, // avión asignado
  { model: Aeropuerto, as: 'aeropuertoOrigen'  }, // aeropuerto de salida
  { model: Aeropuerto, as: 'aeropuertoDestino' }, // aeropuerto de llegada
  { model: Reserva,    as: 'reservas'          }, // reservas del vuelo
];

// ── GET /api/vuelos ───────────────────────────────────────────────────────────
/**
 * getAll — Lista todos los vuelos con sus aerolínea, avión, aeropuertos y reservas.
 */
const getAll = async (req, res) => {
  try {
    const vuelos = await Vuelo.findAll({ include: vueloIncludes });
    return res.status(200).json(vuelos);
  } catch (error) {
    console.error('[VueloController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener vuelos', error: error.message });
  }
};

// ── GET /api/vuelos/:id ───────────────────────────────────────────────────────
/**
 * getById — Obtiene un vuelo por ID_Vuelo con todas sus relaciones.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const vuelo = await Vuelo.findByPk(id, { include: vueloIncludes });
    if (!vuelo) return res.status(404).json({ message: `Vuelo con ID ${id} no encontrado` });
    return res.status(200).json(vuelo);
  } catch (error) {
    console.error('[VueloController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener vuelo', error: error.message });
  }
};

// ── POST /api/vuelos ──────────────────────────────────────────────────────────
/**
 * create — Programa un nuevo vuelo.
 * Body: {
 *   ID_Aerolinea, ID_Avion, ID_Aeropuerto_Origen, ID_Aeropuerto_Destino,
 *   numero_vuelo, salida_programada, llegada_programada,
 *   estado_vuelo, preciobase_vuelo, fecha_vuelo
 * }
 */
const create = async (req, res) => {
  try {
    const {
      ID_Aerolinea, ID_Avion,
      ID_Aeropuerto_Origen, ID_Aeropuerto_Destino,
      numero_vuelo, salida_programada, llegada_programada,
      estado_vuelo, preciobase_vuelo, fecha_vuelo,
    } = req.body;

    // Todos los campos del modelo Vuelo son NOT NULL
    if (!ID_Aerolinea || !ID_Avion || !ID_Aeropuerto_Origen || !ID_Aeropuerto_Destino ||
        !numero_vuelo  || !salida_programada || !llegada_programada ||
        !estado_vuelo  || !preciobase_vuelo  || !fecha_vuelo) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios para programar un vuelo' });
    }

    const nuevo = await Vuelo.create({
      ID_Aerolinea, ID_Avion,
      ID_Aeropuerto_Origen, ID_Aeropuerto_Destino,
      numero_vuelo, salida_programada, llegada_programada,
      estado_vuelo, preciobase_vuelo, fecha_vuelo,
    });

    return res.status(201).json({ message: 'Vuelo creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[VueloController.create]', error);
    return res.status(500).json({ message: 'Error al crear vuelo', error: error.message });
  }
};

// ── PUT /api/vuelos/:id ───────────────────────────────────────────────────────
/**
 * update — Actualiza un vuelo (p.ej. cambiar estado_vuelo a "Cancelado").
 * Body: campos opcionales a modificar.
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      ID_Aerolinea, ID_Avion,
      ID_Aeropuerto_Origen, ID_Aeropuerto_Destino,
      numero_vuelo, salida_programada, llegada_programada,
      estado_vuelo, preciobase_vuelo, fecha_vuelo,
    } = req.body;

    const vuelo = await Vuelo.findByPk(id);
    if (!vuelo) return res.status(404).json({ message: `Vuelo con ID ${id} no encontrado` });

    await vuelo.update({
      ID_Aerolinea, ID_Avion,
      ID_Aeropuerto_Origen, ID_Aeropuerto_Destino,
      numero_vuelo, salida_programada, llegada_programada,
      estado_vuelo, preciobase_vuelo, fecha_vuelo,
    });

    return res.status(200).json({ message: 'Vuelo actualizado exitosamente', data: vuelo });
  } catch (error) {
    console.error('[VueloController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar vuelo', error: error.message });
  }
};

// ── DELETE /api/vuelos/:id ────────────────────────────────────────────────────
/**
 * remove — Elimina un vuelo.
 * ATENCIÓN: si tiene reservas asociadas la DB lanzará error de FK.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const vuelo = await Vuelo.findByPk(id);
    if (!vuelo) return res.status(404).json({ message: `Vuelo con ID ${id} no encontrado` });

    await vuelo.destroy();
    return res.status(200).json({ message: `Vuelo con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[VueloController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar vuelo', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
