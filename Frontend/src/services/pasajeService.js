// =====================================================
// services/pasajeService.js — CRUD de Pasajes (Tickets)
// =====================================================
// Consume los endpoints de /api/pasajes del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Todos los usuarios autenticados pueden ver y gestionar sus pasajes.
//
// CAMPOS DEL MODELO PASAJE (backend — Models/Pasaje.js):
//   - ID_Pasaje    (auto, PK)
//   - ID_Reserva   (requerido, integer, FK → RESERVA — a qué reserva pertenece)
//   - ID_Asiento   (requerido, integer, FK → ASIENTO — asiento asignado)
//   - ID_Usuario   (requerido, integer, FK → USUARIO — pasajero del ticket)
//   - clase_pasaje (opcional, string 50)
//     Valores esperados: "Económica" | "Primera"
//   - precio_pasaje (opcional, decimal 10,2 — precio final del pasaje)
//   - timestamp     (auto, fecha de creación)
// =====================================================

import api from './api';

const PasajeService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/pasajes
  // Incluye: datos del usuario, asiento y reserva asociada
  // Retorna array de pasajes
  getAll: async () => {
    const { data } = await api.get('/pasajes');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/pasajes/:id
  // @param {number} id - ID_Pasaje
  getById: async (id) => {
    const { data } = await api.get(`/pasajes/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/pasajes  [Usuario autenticado]
  // @param {Object} pasaje - { ID_Reserva, ID_Asiento, ID_Usuario,
  //   clase_pasaje?, precio_pasaje? }
  create: async (pasaje) => {
    const { data } = await api.post('/pasajes', pasaje);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/pasajes/:id
  // @param {number} id - ID_Pasaje
  // @param {Object} pasaje - Campos a modificar (parcial)
  update: async (id, pasaje) => {
    const { data } = await api.put(`/pasajes/${id}`, pasaje);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/pasajes/:id
  // Anulación del pasaje (ticket)
  // @param {number} id - ID_Pasaje
  remove: async (id) => {
    const { data } = await api.delete(`/pasajes/${id}`);
    return data;
  },
};

export default PasajeService;
