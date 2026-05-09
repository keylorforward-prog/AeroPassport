'use strict';

/**
 * Migración 11 — Tabla EQUIPAJE
 * ─────────────────────────────────────────────────────────────────────────────
 * Registra el equipaje asociado a cada pasaje.
 * FK: ID_Pasaje → PASAJE
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('EQUIPAJE', {
      // PK autoincremental
      ID_Equipaje: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → pasaje al que pertenece este equipaje
      ID_Pasaje: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'PASAJE', key: 'ID_Pasaje' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Peso del equipaje en kilogramos
      peso_kg: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
      },
      // Tipo: "Mano", "Bodega", "Especial", etc.
      tipo_equipaje: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      // Estado: "Registrado", "En bodega", "Entregado", etc.
      estado_equipaje: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      // Código de etiqueta para rastreo
      etiqueta_pasaje: {
        type: Sequelize.STRING(50),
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
    await queryInterface.dropTable('EQUIPAJE');
  },
};
