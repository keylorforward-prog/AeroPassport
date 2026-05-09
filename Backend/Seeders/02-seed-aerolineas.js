'use strict';

/**
 * Seeder 02 — Aerolíneas
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta aerolíneas de ejemplo que operan rutas en Latinoamérica.
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('AEROLINEA', [
      {
        Nombre_Aerolinea: 'Copa Airlines',
        codigo_iata     : 'CM',
        pais_origen     : 'Panamá',
        Timestamp       : new Date(),
      },
      {
        Nombre_Aerolinea: 'Avianca',
        codigo_iata     : 'AV',
        pais_origen     : 'Colombia',
        Timestamp       : new Date(),
      },
      {
        Nombre_Aerolinea: 'LATAM Airlines',
        codigo_iata     : 'LA',
        pais_origen     : 'Chile',
        Timestamp       : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('AEROLINEA', null, {});
  },
};
