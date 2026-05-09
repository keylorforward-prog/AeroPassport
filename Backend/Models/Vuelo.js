'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Vuelo = sequelize.define('Vuelo', {
    ID_Vuelo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    ID_Aerolinea: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'AEROLINEA', key: 'ID_Aerolinea' },
    },
    ID_Avion: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'AVION', key: 'ID_Avion' },
    },
    ID_Aeropuerto_Origen: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'AEROPUERTO', key: 'ID_Aeropuerto' },
    },
    ID_Aeropuerto_Destino: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'AEROPUERTO', key: 'ID_Aeropuerto' },
    },
    numero_vuelo: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    salida_programada: { //Cuando sale el vuelo 
      type: DataTypes.DATE,
      allowNull: false,
    },
    llegada_programada: { //Cuando llega el vuelo
      type: DataTypes.DATE,
      allowNull: false,
    },
    estado_vuelo: {
      type: DataTypes.STRING(50), //Pendiente, Curso, Atrasado, Abordando, Cancelado
      allowNull: false,
    },
    preciobase_vuelo: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    fecha_vuelo: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    Timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'VUELO',
    timestamps: false,
  });
 
  module.exports = Vuelo;