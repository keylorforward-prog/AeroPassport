'use strict';

/**
 * Migración 03 — Tabla ROL
 * ─────────────────────────────────────────────────────────────────────────────
 * Entidad raíz. No tiene foreign keys.
 * Almacena los roles disponibles en el sistema (admin, pasajero, etc).
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ROL', {
      // PK autoincremental
      ID_Rol: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // Nombre del rol — único para evitar duplicados
      nombre_rol: {
        type: Sequelize.STRING(80),
        allowNull: false,
        unique: true,
      },
      // Descripción larga del rol (opcional)
      descripcion_rol: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      // Si el rol está activo o fue desactivado
      activo: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      // Marca de tiempo de creación
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('ROL');
  },
};
