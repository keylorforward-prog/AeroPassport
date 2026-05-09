'use strict';

/**
 * Migración 10 — Tabla PASAJE
 * ─────────────────────────────────────────────────────────────────────────────
 * Registra cada pasaje emitido dentro de una reserva.
 * FK: ID_Reserva → RESERVA, ID_Asiento → ASIENTO, ID_Usuario → USUARIO
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('PASAJE', {
      // PK autoincremental
      ID_Pasaje: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → reserva a la que pertenece este pasaje
      ID_Reserva: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'RESERVA', key: 'ID_Reserva' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → asiento asignado al pasajero
      ID_Asiento: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'ASIENTO', key: 'ID_Asiento' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → usuario titular del pasaje
      ID_Usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'USUARIO', key: 'ID_Usuario' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Clase del pasaje: "Económica", "Primera" (opcional, se puede derivar del asiento)
      clase_pasaje: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      // Precio individual de este pasaje (opcional, se puede calcular)
      precio_pasaje: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
      },
      // Marca de tiempo
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('PASAJE');
  },
};
