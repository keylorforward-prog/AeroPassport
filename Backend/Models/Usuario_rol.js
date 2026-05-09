'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const UsuarioRol = sequelize.define('UsuarioRol', {
    ID_Usuario_Rol: {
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
    ID_Rol: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'ROL', key: 'ID_Rol' },
    },
    fecha_asignacion: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    usuario_activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  }, {
    tableName: 'USUARIO_ROL',
    timestamps: false,
  });
 
  module.exports = UsuarioRol;