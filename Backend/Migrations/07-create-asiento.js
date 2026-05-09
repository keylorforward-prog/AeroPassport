'use strict';

/**
 * Migración 07 — Tabla ASIENTO
 * ─────────────────────────────────────────────────────────────────────────────
 * Asientos disponibles dentro de cada avión.
 * FK: ID_Avion → AVION
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ASIENTO', {
      // PK autoincremental
      ID_Asiento: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → tabla AVION (a qué avión pertenece este asiento)
      ID_Avion: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AVION', key: 'ID_Avion' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Código del asiento (ej: "12A", "3F")
      numero_asiento: {
        type: Sequelize.STRING(10),
        allowNull: false,
      },
      // Clase: "Económica", "Primera", "Business", etc.
      clase_asiento: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Si el asiento está libre para asignar (true = disponible)
      disponible_asiento: {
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
    await queryInterface.dropTable('ASIENTO');
  },
};
