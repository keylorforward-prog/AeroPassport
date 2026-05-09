// =====================================================
// services/pagoService.js — CRUD de Pagos
// =====================================================
// Consume los endpoints de /api/pagos del backend.
// Requiere token JWT (inyectado automáticamente por api.js).
// Todos los usuarios autenticados pueden ver y crear sus pagos.
//
// CAMPOS DEL MODELO PAGO (backend — Models/Pago.js):
//   - ID_Pago         (auto, PK)
//   - ID_Reserva      (requerido, integer, FK → RESERVA — qué reserva se paga)
//   - fecha_pago      (requerido, datetime — cuándo se realizó el pago)
//   - monto_pago      (requerido, decimal 10,2 — cuánto se pagó)
//   - metodo_pago     (requerido, string 50)
//     Valores esperados: "Tarjeta" | "Efectivo" | "Transferencia" | "PayPal"
//   - estado_pago     (requerido, string 50)
//     Valores esperados: "Pagado" | "Pendiente" | "No Pago" | "Reembolsado"
//   - referencia_pago (opcional, string 100 — número de confirmación del pago)
//   - Timestamp       (auto, fecha de creación)
// =====================================================

import api from './api';

const PagoService = {

  // ── OBTENER TODOS ────────────────────────────────────
  // GET /api/pagos
  // Incluye la reserva asociada a cada pago
  // Retorna array de pagos
  getAll: async () => {
    const { data } = await api.get('/pagos');
    return data;
  },

  // ── OBTENER POR ID ───────────────────────────────────
  // GET /api/pagos/:id
  // @param {number} id - ID_Pago
  getById: async (id) => {
    const { data } = await api.get(`/pagos/${id}`);
    return data;
  },

  // ── CREAR ────────────────────────────────────────────
  // POST /api/pagos  [Usuario autenticado]
  // @param {Object} pago - { ID_Reserva, fecha_pago, monto_pago,
  //   metodo_pago, estado_pago, referencia_pago? }
  create: async (pago) => {
    const { data } = await api.post('/pagos', pago);
    return data;
  },

  // ── ACTUALIZAR ───────────────────────────────────────
  // PUT /api/pagos/:id
  // Útil para actualizar el estado (ej: "Pendiente" → "Pagado")
  // @param {number} id - ID_Pago
  // @param {Object} pago - Campos a modificar (parcial)
  update: async (id, pago) => {
    const { data } = await api.put(`/pagos/${id}`, pago);
    return data;
  },

  // ── ELIMINAR ─────────────────────────────────────────
  // DELETE /api/pagos/:id
  // @param {number} id - ID_Pago
  remove: async (id) => {
    const { data } = await api.delete(`/pagos/${id}`);
    return data;
  },
};

export default PagoService;
