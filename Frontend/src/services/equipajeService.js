// =====================================================
// services/equipajeService.js — CRUD de Equipaje
// =====================================================
// Consume los endpoints de /api/equipajes del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Todos los usuarios autenticados pueden gestionar su equipaje.
//
// CAMPOS DEL MODELO EQUIPAJE (backend — Models/Equipaje.js):
//   - ID_Equipaje     (auto, PK)
//   - ID_Pasaje       (requerido, integer, FK → PASAJE — al pasaje que pertenece)
//   - peso_kg         (opcional, decimal 5,2 — peso en kilogramos)
//   - tipo_equipaje   (opcional, string 50)
//     Valores esperados: "Cabina" | "Bodega" | "Especial"
//   - estado_equipaje (opcional, string 50)
//     Valores esperados: "Registrado" | "En Bodega" | "Entregado" | "Perdido"
//   - etiqueta_pasaje (opcional, string 50 — código de etiqueta de la maleta)
//   - timestamp       (auto, fecha de creación)
// =====================================================

import api from './api';

const EquipajeService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/equipajes
  // Incluye el pasaje al que pertenece cada pieza de equipaje
  // Retorna array de equipajes
  getAll: async () => {
    const { data } = await api.get('/equipajes');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/equipajes/:id
  // @param {number} id - ID_Equipaje
  getById: async (id) => {
    const { data } = await api.get(`/equipajes/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/equipajes  [Usuario autenticado]
  // @param {Object} equipaje - { ID_Pasaje, peso_kg?, tipo_equipaje?,
  //   estado_equipaje?, etiqueta_pasaje? }
  create: async (equipaje) => {
    const { data } = await api.post('/equipajes', equipaje);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/equipajes/:id
  // Útil para actualizar el estado del equipaje (ej: "En Bodega" → "Entregado")
  // @param {number} id - ID_Equipaje
  // @param {Object} equipaje - Campos a modificar (parcial)
  update: async (id, equipaje) => {
    const { data } = await api.put(`/equipajes/${id}`, equipaje);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/equipajes/:id
  // @param {number} id - ID_Equipaje
  remove: async (id) => {
    const { data } = await api.delete(`/equipajes/${id}`);
    return data;
  },
};

export default EquipajeService;
