'use strict';

/**
 * Seeder 12 — Pagos
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta los pagos correspondientes a las reservas.
 *   Reserva 1 (Juan) → pagó con tarjeta
 *   Reserva 2 (María) → pagó por transferencia
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('PAGO', [
      {
        ID_Reserva     : 1,                     // Reserva de Juan
        fecha_pago     : '2025-05-10 09:15:00', // Pocos minutos después de la reserva
        monto_pago     : 150.00,
        metodo_pago    : 'Tarjeta',
        estado_pago    : 'Pagado',
        referencia_pago: 'TXN-VISA-001234',     // Referencia del banco / pasarela
        Timestamp      : new Date(),
      },
      {
        ID_Reserva     : 2,                     // Reserva de María
        fecha_pago     : '2025-05-12 11:30:00',
        monto_pago     : 180.00,
        metodo_pago    : 'Transferencia',
        estado_pago    : 'Pagado',
        referencia_pago: 'TXN-SINPE-567890',
        Timestamp      : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('PAGO', null, {});
  },
};
