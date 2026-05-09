'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Avion = sequelize.define('Avion', {
    ID_Avion: {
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
    modelo_avion: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    capacida_economica: {          // nombre tomado del diagrama
      type: DataTypes.INTEGER,      //Cuantas personas caben en clase economica
      allowNull: false,
    },
    capacidad_primera: {            //Cuantas personas caben en clase primera
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    estado_avion: {                 //Mantenimiento, Disponible, En Revision, Atraso ...
      type: DataTypes.STRING(50),   //Del front debe traer el dato, podria ser con un tipo select 
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'AVION',
    timestamps: false,
  });
 
  module.exports = Avion;