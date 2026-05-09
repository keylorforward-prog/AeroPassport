'use strict';

/**
 * Seeder 09 — Reservas
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta reservas de ejemplo ligadas a usuarios y vuelos existentes.
 *   ID_Usuario 2 (Juan) → reserva en vuelo CM-101
 *   ID_Usuario 3 (María) → reserva en vuelo AV-305
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('RESERVA', [
      {
        ID_Usuario        : 2,              // Juan Pérez
        ID_Vuelo          : 1,              // CM-101 SJO → PTY
        fecha_reserva     : '2025-05-10 09:00:00',
        estado_reserva    : 'Confirmada',
        precio_total_reser: 150.00,
        codigo_reserva    : 'RES-2025-001',
        timestamp         : new Date(),
      },
      {
        ID_Usuario        : 3,              // María González
        ID_Vuelo          : 3,              // AV-305 BOG → SJO
        fecha_reserva     : '2025-05-12 11:00:00',
        estado_reserva    : 'Confirmada',
        precio_total_reser: 180.00,
        codigo_reserva    : 'RES-2025-002',
        timestamp         : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('RESERVA', null, {});
  },
};
