'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Aeropuerto = sequelize.define('Aeropuerto', {
    ID_Aeropuerto: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true, //AUTOINCREMENTE, Se podria mandar directo del back el ID
      allowNull: false,
    },
    nombre_aeropuerto: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    codigo_iata_aeropuerto: {
      type: DataTypes.STRING(3),
      allowNull: false,
      unique: true,
    },
    ciudad_aeropuerto: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    pais_aeropuerto: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    zona_horaria: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'AEROPUERTO',
    timestamps: false,
  });
 
  module.exports = Aeropuerto;
