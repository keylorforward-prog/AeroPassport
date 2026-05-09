
'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Aerolinea = sequelize.define('Aerolinea', {
    ID_Aerolinea: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    Nombre_Aerolinea: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    codigo_iata: {
      type: DataTypes.STRING(3),
      allowNull: false,
      unique: true,
    },
    pais_origen: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    Timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'AEROLINEA',
    timestamps: false,
  });
 
  module.exports = Aerolinea;
