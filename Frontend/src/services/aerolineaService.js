// =====================================================
// services/aerolineaService.js — CRUD de Aerolíneas
// =====================================================
// Consume los endpoints de /api/aerolineas del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Las rutas POST / PUT / DELETE son solo para Administradores.
//
// CAMPOS DEL MODELO AEROLINEA (backend — Models/Aerolinea.js):
//   - ID_Aerolinea    (auto, PK)
//   - Nombre_Aerolinea (requerido, string 100)
//     ⚠️ NOTA: "Nombre_Aerolinea" lleva la N mayúscula.
//              Así está definido en el modelo del backend.
//   - codigo_iata     (requerido, string 3, único — ej: "LAN", "AVA")
//   - pais_origen     (opcional, string 100)
//   - Timestamp       (auto, fecha de creación)
// =====================================================

import api from './api';

const AerolineaService = {

  // ── OBTENER TODAS ────────────────────────────────────
  // GET /api/aerolineas
  // Incluye los aviones y vuelos asociados (eager loading del backend)
  // Retorna array de aerolíneas
  getAll: async () => {
    const { data } = await api.get('/aerolineas');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/aerolineas/:id
  // @param {number} id - ID_Aerolinea
  getById: async (id) => {
    const { data } = await api.get(`/aerolineas/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/aerolineas  [Solo Admin]
  // @param {Object} aerolinea - { Nombre_Aerolinea, codigo_iata, pais_origen? }
  create: async (aerolinea) => {
    const { data } = await api.post('/aerolineas', aerolinea);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/aerolineas/:id  [Solo Admin]
  // @param {number} id - ID_Aerolinea
  // @param {Object} aerolinea - Campos a modificar (parcial)
  update: async (id, aerolinea) => {
    const { data } = await api.put(`/aerolineas/${id}`, aerolinea);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/aerolineas/:id  [Solo Admin]
  // @param {number} id - ID_Aerolinea
  remove: async (id) => {
    const { data } = await api.delete(`/aerolineas/${id}`);
    return data;
  },
};

export default AerolineaService;
