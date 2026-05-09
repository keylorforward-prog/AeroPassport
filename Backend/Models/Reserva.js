'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Reserva = sequelize.define('Reserva', {
    ID_Reserva: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ID_Usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'USUARIO', key: 'ID_Usuario' },
    },
    ID_Vuelo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'VUELO', key: 'ID_Vuelo' },
    },
    fecha_reserva: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    estado_reserva: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    precio_total_reser: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    codigo_reserva: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'RESERVA',
    timestamps: false,
  });
 
  module.exports = Reserva;