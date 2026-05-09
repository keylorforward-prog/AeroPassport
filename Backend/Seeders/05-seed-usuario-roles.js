'use strict';

/**
 * Seeder 05 — UsuarioRol (asignación de roles a usuarios)
 * ─────────────────────────────────────────────────────────────────────────────
 * Asigna los roles a los usuarios creados en el seeder anterior.
 * IMPORTANTE: Los IDs de usuario y rol deben coincidir con los insertados antes.
 *   ID_Usuario 1 (admin@vuelos.com)  → ID_Rol 1 (Administrador)
 *   ID_Usuario 2 (juan@vuelos.com)   → ID_Rol 2 (Usuario)
 *   ID_Usuario 3 (maria@vuelos.com)  → ID_Rol 2 (Usuario)
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('USUARIO_ROL', [
      {
        ID_Usuario      : 1, // Super Admin
        ID_Rol          : 1, // Rol: Administrador
        fecha_asignacion: '2025-01-01',
        usuario_activo  : true,
        timestamp       : new Date(),
      },
      {
        ID_Usuario      : 2, // Juan Pérez
        ID_Rol          : 2, // Rol: Usuario
        fecha_asignacion: '2025-03-15',
        usuario_activo  : true,
        timestamp       : new Date(),
      },
      {
        ID_Usuario      : 3, // María González
        ID_Rol          : 2, // Rol: Usuario
        fecha_asignacion: '2025-04-01',
        usuario_activo  : true,
        timestamp       : new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('USUARIO_ROL', null, {});
  },
};
