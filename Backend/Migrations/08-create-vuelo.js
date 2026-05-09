'use strict';

/**
 * Migración 08 — Tabla VUELO
 * ─────────────────────────────────────────────────────────────────────────────
 * Registra cada vuelo programado con su aerolínea, avión y aeropuertos.
 * FK: ID_Aerolinea → AEROLINEA
 *     ID_Avion → AVION
 *     ID_Aeropuerto_Origen → AEROPUERTO
 *     ID_Aeropuerto_Destino → AEROPUERTO
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('VUELO', {
      // PK autoincremental
      ID_Vuelo: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → aerolínea que opera el vuelo
      ID_Aerolinea: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AEROLINEA', key: 'ID_Aerolinea' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → avión asignado al vuelo
      ID_Avion: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AVION', key: 'ID_Avion' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → aeropuerto de salida
      ID_Aeropuerto_Origen: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AEROPUERTO', key: 'ID_Aeropuerto' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // FK → aeropuerto de llegada
      ID_Aeropuerto_Destino: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'AEROPUERTO', key: 'ID_Aeropuerto' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Código único del vuelo (ej: "LR-301")
      numero_vuelo: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
      },
      // Fecha y hora de salida programada
      salida_programada: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      // Fecha y hora de llegada estimada
      llegada_programada: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      // Estado: "Pendiente", "Curso", "Atrasado", "Abordando", "Cancelado"
      estado_vuelo: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Precio base del vuelo en dólares (se puede ajustar por clase)
      preciobase_vuelo: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      // Fecha del vuelo (solo fecha, sin hora)
      fecha_vuelo: {
        type: Sequelize.DATEONLY,
        allowNull: false,
      },
      // Marca de tiempo
      Timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('VUELO');
  },
};
