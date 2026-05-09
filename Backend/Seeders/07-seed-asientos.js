'use strict';

/**
 * Seeder 07 — Asientos
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta asientos para los aviones del seeder anterior.
 * Solo se crean algunos de ejemplo (no los 150+ del avión completo).
 *   ID_Avion 1 → Boeing 737-800 (Copa)
 *   ID_Avion 2 → Boeing 737 MAX (Copa)
 *   ID_Avion 3 → Airbus A320 (Avianca)
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    const asientos = [];

    // Avión 1 — Primera clase (filas 1-2) + Económica (filas 10-12)
    const filasAvion1Primera  = ['1', '2'];
    const filasAvion1Econ     = ['10', '11', '12'];
    const columnas = ['A', 'B', 'C', 'D'];

    for (const fila of filasAvion1Primera) {
      for (const col of columnas) {
        asientos.push({
          ID_Avion          : 1,
          numero_asiento    : `${fila}${col}`,
          clase_asiento     : 'Primera',
          disponible_asiento: true,
          timestamp         : new Date(),
        });
      }
    }

    for (const fila of filasAvion1Econ) {
      for (const col of columnas) {
        asientos.push({
          ID_Avion          : 1,
          numero_asiento    : `${fila}${col}`,
          clase_asiento     : 'Económica',
          disponible_asiento: true,
          timestamp         : new Date(),
        });
      }
    }

    // Avión 2 — Solo Económica
    for (const fila of ['20', '21', '22']) {
      for (const col of columnas) {
        asientos.push({
          ID_Avion          : 2,
          numero_asiento    : `${fila}${col}`,
          clase_asiento     : 'Económica',
          disponible_asiento: true,
          timestamp         : new Date(),
        });
      }
    }

    // Avión 3 (Avianca A320) — Primera + Económica
    for (const col of ['A', 'B', 'C']) {
      asientos.push({
        ID_Avion          : 3,
        numero_asiento    : `1${col}`,
        clase_asiento     : 'Primera',
        disponible_asiento: true,
        timestamp         : new Date(),
      });
    }

    await queryInterface.bulkInsert('ASIENTO', asientos);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('ASIENTO', null, {});
  },
};
