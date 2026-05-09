// =====================================================
// services/reservaService.js — CRUD de Reservas
// =====================================================
// Consume los endpoints de /api/reservas del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Todos los usuarios autenticados pueden crear/ver sus reservas.
//
// CAMPOS DEL MODELO RESERVA (backend — Models/Reserva.js):
//   - ID_Reserva          (auto, PK)
//   - ID_Usuario          (requerido, integer, FK → USUARIO — quién hace la reserva)
//   - ID_Vuelo            (requerido, integer, FK → VUELO — a qué vuelo)
//   - fecha_reserva       (requerido, datetime — fecha en que se reservó)
//   - estado_reserva      (requerido, string 50)
//     Valores esperados: "Confirmada" | "Pendiente" | "Cancelada"
//   - precio_total_reser  (requerido, decimal 10,2 — total de la reserva)
//   - codigo_reserva      (requerido, string 20, único — ej: "RES-00123")
//   - timestamp           (auto, fecha de creación)
// =====================================================

import api from './api';

const ReservaService = {

  // ── OBTENER TODAS ────────────────────────────────────
  // GET /api/reservas
  // Incluye: datos del usuario, vuelo y pasajes asociados
  // Retorna array de reservas
  getAll: async () => {
    const { data } = await api.get('/reservas');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/reservas/:id
  // @param {number} id - ID_Reserva
  getById: async (id) => {
    const { data } = await api.get(`/reservas/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/reservas  [Usuario autenticado]
  // @param {Object} reserva - { ID_Usuario, ID_Vuelo, fecha_reserva,
  //   estado_reserva, precio_total_reser, codigo_reserva }
  create: async (reserva) => {
    const { data } = await api.post('/reservas', reserva);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/reservas/:id
  // Usado para cambiar estado (ej: "Pendiente" → "Confirmada")
  // @param {number} id - ID_Reserva
  // @param {Object} reserva - Campos a modificar (parcial)
  update: async (id, reserva) => {
    const { data } = await api.put(`/reservas/${id}`, reserva);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/reservas/:id
  // Cancelación de una reserva
  // @param {number} id - ID_Reserva
  remove: async (id) => {
    const { data } = await api.delete(`/reservas/${id}`);
    return data;
  },
};

export default ReservaService;
