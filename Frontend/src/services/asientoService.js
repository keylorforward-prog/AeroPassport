// =====================================================
// services/asientoService.js — CRUD de Asientos
// =====================================================
// Consume los endpoints de /api/asientos del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Las rutas POST / PUT / DELETE son solo para Administradores.
//
// CAMPOS DEL MODELO ASIENTO (backend — Models/Asiento.js):
//   - ID_Asiento          (auto, PK)
//   - ID_Avion            (requerido, integer, FK → AVION)
//   - numero_asiento      (requerido, string 10 — ej: "1A", "10C")
//   - clase_asiento       (requerido, string 50)
//     Valores esperados: "Económica" | "Primera"
//   - disponible_asiento  (boolean, default: true — true = libre, false = ocupado)
//   - timestamp           (auto, fecha de creación)
// =====================================================

import api from './api';

const AsientoService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/asientos
  // Incluye el avión al que pertenece cada asiento (eager loading)
  // Retorna array de asientos
  getAll: async () => {
    const { data } = await api.get('/asientos');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/asientos/:id
  // @param {number} id - ID_Asiento
  getById: async (id) => {
    const { data } = await api.get(`/asientos/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/asientos  [Solo Admin]
  // @param {Object} asiento - { ID_Avion, numero_asiento, clase_asiento, disponible_asiento? }
  create: async (asiento) => {
    const { data } = await api.post('/asientos', asiento);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/asientos/:id  [Solo Admin]
  // Útil para marcar un asiento como ocupado/disponible
  // @param {number} id - ID_Asiento
  // @param {Object} asiento - Campos a modificar (parcial)
  update: async (id, asiento) => {
    const { data } = await api.put(`/asientos/${id}`, asiento);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/asientos/:id  [Solo Admin]
  // @param {number} id - ID_Asiento
  remove: async (id) => {
    const { data } = await api.delete(`/asientos/${id}`);
    return data;
  },
};

export default AsientoService;
