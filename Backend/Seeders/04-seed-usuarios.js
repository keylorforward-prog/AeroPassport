'use strict';
const bcrypt = require('bcryptjs');

/**
 * Seeder 04 — Usuarios
 * ─────────────────────────────────────────────────────────────────────────────
 * Inserta usuarios de prueba. Las contraseñas se hashean con bcrypt
 * exactamente igual que en el AuthController para que el login funcione.
 *
 * Credenciales de prueba:
 *   Admin   → admin@vuelos.com     / Admin123!
 *   Usuario → juan@vuelos.com      / Usuario123!
 *   Usuario → maria@vuelos.com     / Usuario123!
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    // Hasheamos las contraseñas con el mismo salt que usa el AuthController
    const salt = await bcrypt.genSalt(10);
    const passAdmin = await bcrypt.hash('Admin123!', salt);
    const passUsuario = await bcrypt.hash('Usuario123!', salt);

    await queryInterface.bulkInsert('USUARIO', [
      {
        nombre_usuario  : 'Super',
        apellido_usuario: 'Admin',
        email_usuario   : 'admin@vuelos.com',
        password_usuario: passAdmin,
        telefono_usuario: '+506 8000-0000',
        tipo_usuario    : 'Administrador',
        fecha_registro  : '2025-01-01',
        timestamp       : new Date(),
      },
      {
        nombre_usuario  : 'Juan',
        apellido_usuario: 'Pérez',
        email_usuario   : 'juan@vuelos.com',
        password_usuario: passUsuario,
        telefono_usuario: '+506 8111-1111',
        tipo_usuario    : 'Pasajero',
        fecha_registro  : '2025-03-15',
        timestamp       : new Date(),
      },
      {
        nombre_usuario  : 'María',
        apellido_usuario: 'González',
        email_usuario   : 'maria@vuelos.com',
        password_usuario: passUsuario,
        telefono_usuario: '+506 8222-2222',
        tipo_usuario    : 'Pasajero',
        fecha_registro  : '2025-04-01',
        timestamp       : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('USUARIO', null, {});
  },
};
