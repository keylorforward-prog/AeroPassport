'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Pago = sequelize.define('Pago', {
    ID_Pago: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ID_Reserva: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'RESERVA', key: 'ID_Reserva' },
    },
    fecha_pago: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    monto_pago: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    metodo_pago: {
      type: DataTypes.STRING(50),
      allowNull: false, //No puedo dejar eso en true por la auditorias 
    },
    estado_pago: {
      type: DataTypes.STRING(50), //No pago, Pago, Pendiente etc...
      allowNull: false,
    },
    referencia_pago: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    Timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'PAGO',
    timestamps: false,
  });
 
  module.exports = Pago;