'use strict';

/**
 * Seeder 08 — Vuelos
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta vuelos de ejemplo usando las aerolíneas, aviones y aeropuertos creados.
 *
 * IDs Aeropuertos: 1=SJO, 2=BOG, 3=PTY, 4=SCL
 * IDs Aerolíneas:  1=Copa, 2=Avianca, 3=LATAM
 * IDs Aviones:     1=B737(Copa), 2=B737MAX(Copa), 3=A320(Avianca), 4=A321(LATAM)
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('VUELO', [
      {
        // Copa: SJO → PTY
        ID_Aerolinea          : 1,
        ID_Avion              : 1,
        ID_Aeropuerto_Origen  : 1, // San José
        ID_Aeropuerto_Destino : 3, // Panamá
        numero_vuelo          : 'CM-101',
        salida_programada     : '2025-07-01 08:00:00',
        llegada_programada    : '2025-07-01 09:30:00',
        estado_vuelo          : 'Pendiente',
        preciobase_vuelo      : 150.00,
        fecha_vuelo           : '2025-07-01',
        Timestamp             : new Date(),
      },
      {
        // Copa: PTY → BOG
        ID_Aerolinea          : 1,
        ID_Avion              : 2,
        ID_Aeropuerto_Origen  : 3, // Panamá
        ID_Aeropuerto_Destino : 2, // Bogotá
        numero_vuelo          : 'CM-202',
        salida_programada     : '2025-07-01 11:00:00',
        llegada_programada    : '2025-07-01 13:00:00',
        estado_vuelo          : 'Pendiente',
        preciobase_vuelo      : 200.00,
        fecha_vuelo           : '2025-07-01',
        Timestamp             : new Date(),
      },
      {
        // Avianca: BOG → SJO
        ID_Aerolinea          : 2,
        ID_Avion              : 3,
        ID_Aeropuerto_Origen  : 2, // Bogotá
        ID_Aeropuerto_Destino : 1, // San José
        numero_vuelo          : 'AV-305',
        salida_programada     : '2025-07-02 14:00:00',
        llegada_programada    : '2025-07-02 16:30:00',
        estado_vuelo          : 'Pendiente',
        preciobase_vuelo      : 180.00,
        fecha_vuelo           : '2025-07-02',
        Timestamp             : new Date(),
      },
      {
        // LATAM: SCL → BOG
        ID_Aerolinea          : 3,
        ID_Avion              : 4,
        ID_Aeropuerto_Origen  : 4, // Santiago
        ID_Aeropuerto_Destino : 2, // Bogotá
        numero_vuelo          : 'LA-410',
        salida_programada     : '2025-07-03 06:00:00',
        llegada_programada    : '2025-07-03 10:30:00',
        estado_vuelo          : 'Pendiente',
        preciobase_vuelo      : 320.00,
        fecha_vuelo           : '2025-07-03',
        Timestamp             : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('VUELO', null, {});
  },
};
