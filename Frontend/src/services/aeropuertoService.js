// =====================================================
// services/aeropuertoService.js — CRUD de Aeropuertos
// =====================================================
// Consume los endpoints de /api/aeropuertos del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Las rutas POST / PUT / DELETE son solo para Administradores.
//
// CAMPOS DEL MODELO AEROPUERTO (backend — Models/Aeropuerto.js):
//   - ID_Aeropuerto          (auto, PK)
//   - nombre_aeropuerto      (requerido, string 150)
//   - codigo_iata_aeropuerto (requerido, string 3, único — ej: "SJO", "MIA")
//   - ciudad_aeropuerto      (requerido, string 100)
//   - pais_aeropuerto        (requerido, string 100)
//   - zona_horaria           (requerido, string 60 — ej: "America/Costa_Rica")
//   - timestamp              (auto, fecha de creación)
// =====================================================

import api from './api';

const AeropuertoService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/aeropuertos
  // Retorna array de aeropuertos
  getAll: async () => {
    const { data } = await api.get('/aeropuertos');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/aeropuertos/:id
  // @param {number} id - ID_Aeropuerto
  getById: async (id) => {
    const { data } = await api.get(`/aeropuertos/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/aeropuertos  [Solo Admin]
  // @param {Object} aeropuerto - { nombre_aeropuerto, codigo_iata_aeropuerto,
  //   ciudad_aeropuerto, pais_aeropuerto, zona_horaria }
  create: async (aeropuerto) => {
    const { data } = await api.post('/aeropuertos', aeropuerto);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/aeropuertos/:id  [Solo Admin]
  // @param {number} id - ID_Aeropuerto
  // @param {Object} aeropuerto - Campos a modificar (parcial)
  update: async (id, aeropuerto) => {
    const { data } = await api.put(`/aeropuertos/${id}`, aeropuerto);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/aeropuertos/:id  [Solo Admin]
  // @param {number} id - ID_Aeropuerto
  remove: async (id) => {
    const { data } = await api.delete(`/aeropuertos/${id}`);
    return data;
  },
};

export default AeropuertoService;
