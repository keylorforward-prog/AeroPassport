'use strict';
const { Sequelize } = require('sequelize'); // ← Necesario para exportar Sequelize
const sequelize = require('../Config/db');

// ── Importar modelos ──────────────────────────────────────────────────────────
const Aerolinea    = require('./Aerolinea');
const Aeropuerto   = require('./Aeropuerto');
const Rol          = require('./Rol');
const Usuario      = require('./Usuario');
const UsuarioRol   = require('./Usuario_rol'); // Archivo se llama Usuario_rol.js
const Avion        = require('./Avion');
const Asiento      = require('./Asiento');
const Vuelo        = require('./Vuelo');
const Reserva      = require('./Reserva');
const Pasaje       = require('./Pasaje');
const Equipaje     = require('./Equipaje');
const Pago         = require('./Pago');
 
// ── Asociaciones ──────────────────────────────────────────────────────────────
 
// Aerolinea ↔ Avion
Aerolinea.hasMany(Avion,      { foreignKey: 'ID_Aerolinea', as: 'aviones' });
Avion.belongsTo(Aerolinea,    { foreignKey: 'ID_Aerolinea', as: 'aerolinea' });
 
// Aerolinea ↔ Vuelo
Aerolinea.hasMany(Vuelo,      { foreignKey: 'ID_Aerolinea', as: 'vuelos' });
Vuelo.belongsTo(Aerolinea,    { foreignKey: 'ID_Aerolinea', as: 'aerolinea' });
 
// Avion ↔ Asiento
Avion.hasMany(Asiento,        { foreignKey: 'ID_Avion', as: 'asientos' });
Asiento.belongsTo(Avion,      { foreignKey: 'ID_Avion', as: 'avion' });
 
// Avion ↔ Vuelo
Avion.hasMany(Vuelo,          { foreignKey: 'ID_Avion', as: 'vuelos' });
Vuelo.belongsTo(Avion,        { foreignKey: 'ID_Avion', as: 'avion' });
 
// Aeropuerto ↔ Vuelo (origen)
Aeropuerto.hasMany(Vuelo,     { foreignKey: 'ID_Aeropuerto_Origen',  as: 'vuelosOrigen' });
Vuelo.belongsTo(Aeropuerto,   { foreignKey: 'ID_Aeropuerto_Origen',  as: 'aeropuertoOrigen' });
 
// Aeropuerto ↔ Vuelo (destino)
Aeropuerto.hasMany(Vuelo,     { foreignKey: 'ID_Aeropuerto_Destino', as: 'vuelosDestino' });
Vuelo.belongsTo(Aeropuerto,   { foreignKey: 'ID_Aeropuerto_Destino', as: 'aeropuertoDestino' });
 
// Rol ↔ UsuarioRol
Rol.hasMany(UsuarioRol,       { foreignKey: 'ID_Rol',     as: 'usuarioRoles' });
UsuarioRol.belongsTo(Rol,     { foreignKey: 'ID_Rol',     as: 'rol' });
 
// Usuario ↔ UsuarioRol
Usuario.hasMany(UsuarioRol,   { foreignKey: 'ID_Usuario', as: 'usuarioRoles' });
UsuarioRol.belongsTo(Usuario, { foreignKey: 'ID_Usuario', as: 'usuario' });
 
// Usuario ↔ Reserva
Usuario.hasMany(Reserva,      { foreignKey: 'ID_Usuario', as: 'reservas' });
Reserva.belongsTo(Usuario,    { foreignKey: 'ID_Usuario', as: 'usuario' });
 
// Usuario ↔ Pasaje
Usuario.hasMany(Pasaje,       { foreignKey: 'ID_Usuario', as: 'pasajes' });
Pasaje.belongsTo(Usuario,     { foreignKey: 'ID_Usuario', as: 'usuario' });
 
// Vuelo ↔ Reserva
Vuelo.hasMany(Reserva,        { foreignKey: 'ID_Vuelo',   as: 'reservas' });
Reserva.belongsTo(Vuelo,      { foreignKey: 'ID_Vuelo',   as: 'vuelo' });
 
// Reserva ↔ Pasaje
Reserva.hasMany(Pasaje,       { foreignKey: 'ID_Reserva', as: 'pasajes' });
Pasaje.belongsTo(Reserva,     { foreignKey: 'ID_Reserva', as: 'reserva' });
 
// Reserva ↔ Pago
Reserva.hasMany(Pago,         { foreignKey: 'ID_Reserva', as: 'pagos' });
Pago.belongsTo(Reserva,       { foreignKey: 'ID_Reserva', as: 'reserva' });
 
// Asiento ↔ Pasaje
Asiento.hasMany(Pasaje,       { foreignKey: 'ID_Asiento', as: 'pasajes' });
Pasaje.belongsTo(Asiento,     { foreignKey: 'ID_Asiento', as: 'asiento' });
 
// Pasaje ↔ Equipaje
Pasaje.hasMany(Equipaje,      { foreignKey: 'ID_Pasaje',  as: 'equipajes' });
Equipaje.belongsTo(Pasaje,    { foreignKey: 'ID_Pasaje',  as: 'pasaje' });
 
// ── Exportar ──────────────────────────────────────────────────────────────────
module.exports = {
  sequelize,
  Sequelize,
  Aerolinea,
  Aeropuerto,
  Rol,
  Usuario,
  UsuarioRol,
  Avion,
  Asiento,
  Vuelo,
  Reserva,
  Pasaje,
  Equipaje,
  Pago,
};

//Las relaciones