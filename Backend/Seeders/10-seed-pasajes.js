'use strict';

/**
 * Seeder 10 — Pasajes
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta pasajes asociados a las reservas.
 *   Reserva 1 (Juan, vuelo CM-101) → asiento 10A (Económica, Avión 1)
 *   Reserva 2 (María, vuelo AV-305) → asiento 1A  (Primera, Avión 3)
 *
 * Nota: Los IDs de asiento dependen del orden en que el seeder 07 los insertó.
 *   Avión 1 — Primera: 1A(1),1B(2),1C(3),1D(4),2A(5),2B(6),2C(7),2D(8)
 *   Avión 1 — Económica: 10A(9),10B(10)...
 *   Avión 3 — Primera: 1A(31),1B(32),1C(33)   ← ajusta si cambian los seeders anteriores
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('PASAJE', [
      {
        ID_Reserva  : 1,    // Reserva de Juan
        ID_Asiento  : 9,    // Avión 1 → fila 10A (primera fila económica)
        ID_Usuario  : 2,    // Juan Pérez
        clase_pasaje: 'Económica',
        precio_pasaje: 150.00,
        timestamp   : new Date(),
      },
      {
        ID_Reserva  : 2,    // Reserva de María
        ID_Asiento  : 31,   // Avión 3 → 1A (primera clase)
        ID_Usuario  : 3,    // María González
        clase_pasaje: 'Primera',
        precio_pasaje: 180.00,
        timestamp   : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('PASAJE', null, {});
  },
};
