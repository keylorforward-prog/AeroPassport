'use strict';

/**
 * Migración 04 — Tabla USUARIO
 * ─────────────────────────────────────────────────────────────────────────────
 * Entidad raíz. No tiene foreign keys.
 * Almacena los usuarios del sistema (pasajeros, admins, etc).
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('USUARIO', {
      // PK autoincremental
      ID_Usuario: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // Nombre del usuario
      nombre_usuario: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // Apellido del usuario
      apellido_usuario: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // Email — único y con validación isEmail en el modelo
      email_usuario: {
        type: Sequelize.STRING(150),
        allowNull: false,
        unique: true,
      },
      // Contraseña hasheada (Añadido para JWT)
      password_usuario: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      // Teléfono de contacto (opcional)
      telefono_usuario: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      // Tipo de usuario: "Pasajero", "Admin", etc. (opcional)
      tipo_usuario: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      // Fecha en que se registró en el sistema
      fecha_registro: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      // Marca de tiempo de creación
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('USUARIO');
  },
};
