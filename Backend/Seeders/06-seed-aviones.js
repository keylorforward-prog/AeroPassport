'use strict';

/**
 * Seeder 06 — Aviones
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta aviones pertenecientes a las aerolíneas del seeder anterior.
 *   ID_Aerolinea 1 → Copa Airlines
 *   ID_Aerolinea 2 → Avianca
 *   ID_Aerolinea 3 → LATAM
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('AVION', [
      {
        ID_Aerolinea      : 1,              // Copa Airlines
        modelo_avion      : 'Boeing 737-800',
        capacida_economica: 150,            // nota: typo original del modelo, se respeta
        capacidad_primera : 16,
        estado_avion      : 'Disponible',
        timestamp         : new Date(),
      },
      {
        ID_Aerolinea      : 1,              // Copa Airlines — segundo avión
        modelo_avion      : 'Boeing 737 MAX 9',
        capacida_economica: 162,
        capacidad_primera : 16,
        estado_avion      : 'Disponible',
        timestamp         : new Date(),
      },
      {
        ID_Aerolinea      : 2,              // Avianca
        modelo_avion      : 'Airbus A320',
        capacida_economica: 140,
        capacidad_primera : 12,
        estado_avion      : 'Disponible',
        timestamp         : new Date(),
      },
      {
        ID_Aerolinea      : 3,              // LATAM
        modelo_avion      : 'Airbus A321',
        capacida_economica: 180,
        capacidad_primera : 20,
        estado_avion      : 'Disponible',
        timestamp         : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('AVION', null, {});
  },
};
