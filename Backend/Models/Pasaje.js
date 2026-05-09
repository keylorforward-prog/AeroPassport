'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Pasaje = sequelize.define('Pasaje', {
    ID_Pasaje: {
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
    ID_Asiento: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'ASIENTO', key: 'ID_Asiento' },
    },
    ID_Usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'USUARIO', key: 'ID_Usuario' },
    },
    clase_pasaje: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    precio_pasaje: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'PASAJE',
    timestamps: false,
  });
 
  module.exports = Pasaje;