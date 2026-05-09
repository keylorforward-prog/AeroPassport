'use strict';

/**
 * Migración 12 — Tabla PAGO
 * ─────────────────────────────────────────────────────────────────────────────
 * Registra los pagos realizados para cada reserva.
 * FK: ID_Reserva → RESERVA
 * ─────────────────────────────────────────────────────────────────────────────
 */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('PAGO', {
      // PK autoincremental
      ID_Pago: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      // FK → reserva que se está pagando
      ID_Reserva: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'RESERVA', key: 'ID_Reserva' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      // Fecha y hora del pago
      fecha_pago: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      // Monto pagado
      monto_pago: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      // Método: "Tarjeta", "Transferencia", "Efectivo", etc.
      // NOT NULL porque se necesita para auditoría financiera
      metodo_pago: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Estado: "Pagado", "Pendiente", "Anulado", etc.
      estado_pago: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      // Referencia bancaria o número de transacción (opcional)
      referencia_pago: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      // Marca de tiempo
      Timestamp: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('PAGO');
  },
};
