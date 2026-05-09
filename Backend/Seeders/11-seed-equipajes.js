'use strict';

/**
 * Seeder 11 — Equipajes
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta equipaje para los pasajes del seeder anterior.
 *   Pasaje 1 (Juan) → maleta de bodega 23kg
 *   Pasaje 2 (María) → maleta de mano 8kg
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('EQUIPAJE', [
      {
        ID_Pasaje      : 1,             // Pasaje de Juan
        peso_kg        : 23.00,         // Peso de la maleta en kg
        tipo_equipaje  : 'Bodega',      // Va en la bodega del avión
        estado_equipaje: 'Registrado',  // Recién registrado al hacer check-in
        etiqueta_pasaje: 'EQ-2025-001', // Código de etiqueta para rastreo
        timestamp      : new Date(),
      },
      {
        ID_Pasaje      : 2,             // Pasaje de María
        peso_kg        : 8.00,
        tipo_equipaje  : 'Mano',        // Equipaje de mano (cabina)
        estado_equipaje: 'Registrado',
        etiqueta_pasaje: 'EQ-2025-002',
        timestamp      : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('EQUIPAJE', null, {});
  },
};
