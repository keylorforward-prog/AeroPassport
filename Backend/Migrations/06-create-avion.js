'use strict';

/**
 * Migración 06 — Tabla AVION
 * ─────────────────────────────────────────────────────────────────────────────
 * Almacena los aviones que pertenecen a cada aerolínea.
 * FK: ID_Aerolinea → AEROLINEA
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AVION', {
      // PK autoincremental
      ID_Avion: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → tabla AEROLINEA (aerolínea propietaria)
      ID_Aerolinea: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AEROLINEA', key: 'ID_Aerolinea' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Modelo del avión (ej: "Boeing 737-800")
      modelo_avion: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // Capacidad de asientos en clase económica
      // Nota: nombre original del diagrama tiene typo "capacida" — se respeta
      capacida_economica: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      // Capacidad de asientos en primera clase
      capacidad_primera: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      // Estado actual: "Disponible", "Mantenimiento", "En Revisión", etc.
      estado_avion: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Marca de tiempo
      timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('AVION');
  },
};
