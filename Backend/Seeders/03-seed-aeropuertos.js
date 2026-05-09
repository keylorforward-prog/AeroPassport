'use strict';

/**
 * Seeder 03 — Aeropuertos
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta aeropuertos principales de Latinoamérica.
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('AEROPUERTO', [
      {
        nombre_aeropuerto      : 'Aeropuerto Internacional Juan Santamaría',
        codigo_iata_aeropuerto : 'SJO',
        ciudad_aeropuerto      : 'San José',
        pais_aeropuerto        : 'Costa Rica',
        zona_horaria           : 'America/Costa_Rica',
        timestamp              : new Date(),
      },
      {
        nombre_aeropuerto      : 'Aeropuerto Internacional El Dorado',
        codigo_iata_aeropuerto : 'BOG',
        ciudad_aeropuerto      : 'Bogotá',
        pais_aeropuerto        : 'Colombia',
        zona_horaria           : 'America/Bogota',
        timestamp              : new Date(),
      },
      {
        nombre_aeropuerto      : 'Aeropuerto Internacional Tocumen',
        codigo_iata_aeropuerto : 'PTY',
        ciudad_aeropuerto      : 'Ciudad de Panamá',
        pais_aeropuerto        : 'Panamá',
        zona_horaria           : 'America/Panama',
        timestamp              : new Date(),
      },
      {
        nombre_aeropuerto      : 'Aeropuerto Internacional Arturo Merino Benítez',
        codigo_iata_aeropuerto : 'SCL',
        ciudad_aeropuerto      : 'Santiago',
        pais_aeropuerto        : 'Chile',
        zona_horaria           : 'America/Santiago',
        timestamp              : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('AEROPUERTO', null, {});
  },
};
