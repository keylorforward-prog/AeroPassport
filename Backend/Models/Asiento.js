'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Asiento = sequelize.define('Asiento', {
    ID_Asiento: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ID_Avion: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'AVION', key: 'ID_Avion' },
    },
    numero_asiento: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    clase_asiento: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    disponible_asiento: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'ASIENTO',
    timestamps: false,
  });
 
  module.exports = Asiento;