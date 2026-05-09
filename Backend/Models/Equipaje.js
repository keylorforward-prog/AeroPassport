'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Equipaje = sequelize.define('Equipaje', {
    ID_Equipaje: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ID_Pasaje: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'PASAJE', key: 'ID_Pasaje' },
    },
    peso_kg: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
    },
    tipo_equipaje: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    estado_equipaje: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    etiqueta_pasaje: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'EQUIPAJE',
    timestamps: false,
  });
 
  module.exports = Equipaje;