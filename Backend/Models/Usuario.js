'use strict';
const { DataTypes } = require('sequelize');
const sequelize = require('../Config/db');
const bcrypt = require('bcryptjs')

const Usuario = sequelize.define('Usuario', {
  ID_Usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
    allowNull: false,
  },
  nombre_usuario: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  apellido_usuario: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  email_usuario: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: true,
    validate: { isEmail: true },
  },
  // Autenticación JWT:
  password_usuario: {
    type: DataTypes.STRING(255), // String largo para el hash de bcrypt
    allowNull: false, // Ahora es obligatorio para el login
  },
  telefono_usuario: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  tipo_usuario: {
    type: DataTypes.STRING(50),
    allowNull: true,
  },
  fecha_registro: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: 'USUARIO',
  timestamps: false,
});

module.exports = Usuario;