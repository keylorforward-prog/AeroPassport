'use strict';

/**
 * Migración 09 — Tabla RESERVA
 * ─────────────────────────────────────────────────────────────────────────────
 * Registra las reservas de vuelos hechas por los usuarios.
 * FK: ID_Usuario → USUARIO, ID_Vuelo → VUELO
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('RESERVA', {
      // PK autoincremental
      ID_Reserva: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → usuario que realizó la reserva
      ID_Usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'USUARIO', key: 'ID_Usuario' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → vuelo reservado
      ID_Vuelo: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'VUELO', key: 'ID_Vuelo' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Fecha y hora en que se hizo la reserva
      fecha_reserva: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      // Estado: "Confirmada", "Pendiente", "Cancelada", etc.
      estado_reserva: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Precio total de la reserva (suma de todos los pasajes)
      precio_total_reser: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      // Código único de reserva (ej: "RES-ABC123")
      codigo_reserva: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
      },
      // Marca de tiempo
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('RESERVA');
  },
};
