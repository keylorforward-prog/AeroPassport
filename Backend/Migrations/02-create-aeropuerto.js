'use strict';

/**
 * Migración 02 — Tabla AEROPUERTO
 * ─────────────────────────────────────────────────────────────────────────────
 * Entidad raíz. No tiene foreign keys.
 * Almacena los aeropuertos de origen y destino de los vuelos.
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AEROPUERTO', {
      // PK autoincremental
      ID_Aeropuerto: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // Nombre completo del aeropuerto
      nombre_aeropuerto: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },
      // Código IATA del aeropuerto (ej: "SJO", "JFK")
      codigo_iata_aeropuerto: {
        type: Sequelize.STRING(3),
        allowNull: false,
        unique: true,
      },
      // Ciudad donde se ubica el aeropuerto
      ciudad_aeropuerto: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // País del aeropuerto
      pais_aeropuerto: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      // Zona horaria para calcular horas locales (ej: "America/Costa_Rica")
      zona_horaria: {
        type: Sequelize.STRING(60),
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
    await queryInterface.dropTable('AEROPUERTO');
  },
};
