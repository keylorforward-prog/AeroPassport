'use strict';
const bcrypt = require('bcryptjs');

/**
 * Seeder 01 — Roles del sistema
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta los roles base. El orden importa porque los demás seeders los referencian.
 *   ID 1 → Administrador
 *   ID 2 → Usuario (pasajero)
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('ROL', [
      {
        // ID 1 — Administrador: acceso total al sistema
        nombre_rol     : 'Administrador',
        descripcion_rol: 'Acceso total al sistema: gestiona vuelos, aerolíneas, usuarios y roles.',
        activo         : true,
        timestamp      : new Date(),
      },
      {
        // ID 2 — Usuario: pasajero estándar
        nombre_rol     : 'Usuario',
        descripcion_rol: 'Puede buscar vuelos, hacer reservas, gestionar sus pasajes y pagos.',
        activo         : true,
        timestamp      : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    // Elimina los roles insertados por este seeder
    await queryInterface.bulkDelete('ROL', null, {});
  },
};
