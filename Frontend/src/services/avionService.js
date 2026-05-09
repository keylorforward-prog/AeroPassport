// =====================================================
// services/avionService.js — CRUD de Aviones
// =====================================================
// Consume los endpoints de /api/aviones del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Las rutas POST / PUT / DELETE son solo para Administradores.
//
// CAMPOS DEL MODELO AVION (backend — Models/Avion.js):
//   - ID_Avion            (auto, PK)
//   - ID_Aerolinea        (requerido, integer, FK → AEROLINEA)
//   - modelo_avion        (requerido, string 100 — ej: "Boeing 737")
//   - capacida_economica  (requerido, integer — capacidad clase económica)
//     ⚠️ NOTA: El campo se llama "capacida_economica" (sin la "d" al final).
//              Así está definido en el modelo del backend.
//   - capacidad_primera   (requerido, integer — capacidad clase primera)
//   - estado_avion        (requerido, string 50)
//     Valores esperados: "Disponible" | "Mantenimiento" | "En Revision" | "Atraso"
//   - timestamp           (auto, fecha de creación)
// =====================================================

import api from './api';

const AvionService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/aviones
  // Incluye la aerolínea dueña del avión y sus asientos (eager loading)
  // Retorna array de aviones
  getAll: async () => {
    const { data } = await api.get('/aviones');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/aviones/:id
  // @param {number} id - ID_Avion
  getById: async (id) => {
    const { data } = await api.get(`/aviones/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/aviones  [Solo Admin]
  // @param {Object} avion - { ID_Aerolinea, modelo_avion,
  //   capacida_economica, capacidad_primera, estado_avion }
  create: async (avion) => {
    const { data } = await api.post('/aviones', avion);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/aviones/:id  [Solo Admin]
  // @param {number} id - ID_Avion
  // @param {Object} avion - Campos a modificar (parcial)
  update: async (id, avion) => {
    const { data } = await api.put(`/aviones/${id}`, avion);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/aviones/:id  [Solo Admin]
  // @param {number} id - ID_Avion
  remove: async (id) => {
    const { data } = await api.delete(`/aviones/${id}`);
    return data;
  },
};

export default AvionService;
