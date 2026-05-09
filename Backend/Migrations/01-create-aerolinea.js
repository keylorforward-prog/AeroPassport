'use strict';

/**
 * Migración 01 — Tabla AEROLINEA
 * ─────────────────────────────────────────────────────────────────────────────
 * Entidad raíz. No tiene foreign keys.
 * Almacena la información de las aerolíneas que operan vuelos.
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AEROLINEA', {
      // PK autoincremental
      ID_Aerolinea: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // Nombre comercial de la aerolínea
      Nombre_Aerolinea: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // Código IATA de 2-3 letras (ej: "AA", "LR")
      codigo_iata: {
        type: Sequelize.STRING(3),
        allowNull: false,
        unique: true,
      },
      // País de origen de la aerolínea
      pais_origen: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      // Marca de tiempo de creación del registro
      Timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('AEROLINEA');
  },
};
