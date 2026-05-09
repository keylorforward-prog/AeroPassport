'use strict';

/**
 * Migración 05 — Tabla USUARIO_ROL
 * ─────────────────────────────────────────────────────────────────────────────
 * Tabla pivote entre USUARIO y ROL.
 * Permite asignar múltiples roles a un mismo usuario.
 * FK: ID_Usuario → USUARIO, ID_Rol → ROL
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('USUARIO_ROL', {
      // PK autoincremental
      ID_Usuario_Rol: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → tabla USUARIO
      ID_Usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'USUARIO', key: 'ID_Usuario' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → tabla ROL
      ID_Rol: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'ROL', key: 'ID_Rol' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Fecha en que se le asignó el rol al usuario
      fecha_asignacion: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      // Si la asignación sigue activa o fue revocada
      usuario_activo: {
        type: Sequelize.BOOLEAN,
        defaultValue: true,
      },
      // Marca de tiempo
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('USUARIO_ROL');
  },
};
