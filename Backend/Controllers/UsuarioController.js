'use strict';

/**
 * UsuarioController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Usuario.
 * Gestiona las operaciones CRUD sobre la tabla USUARIO.
 *
 * Relaciones (eager loading):
 *   - usuarioRoles → asignaciones de rol del usuario (incluye el Rol padre)
 *   - reservas     → reservas que ha hecho el usuario
 *   - pasajes      → pasajes emitidos al usuario
 * ─────────────────────────────────────────────────────────────────────────────
 */

const bcrypt = require('bcryptjs');
const { Usuario, UsuarioRol, Rol, Reserva, Pasaje } = require('../Models/Index');

// ── GET /api/usuarios ─────────────────────────────────────────────────────────
/** getAll — Lista todos los usuarios con sus roles, reservas y pasajes. */
const getAll = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll({
      include: [
        {
          model: UsuarioRol, as: 'usuarioRoles',
          include: [{ model: Rol, as: 'rol' }], // incluye el nombre del rol asignado
        },
        { model: Reserva, as: 'reservas' }, // historial de reservas
        { model: Pasaje,  as: 'pasajes'  }, // pasajes emitidos
      ],
    });
    return res.status(200).json(usuarios);
  } catch (error) {
    console.error('[UsuarioController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener usuarios', error: error.message });
  }
};

// ── GET /api/usuarios/:id ─────────────────────────────────────────────────────
/** getById — Obtiene un usuario por ID_Usuario con sus relaciones. */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id, {
      include: [
        {
          model: UsuarioRol, as: 'usuarioRoles',
          include: [{ model: Rol, as: 'rol' }],
        },
        { model: Reserva, as: 'reservas' },
        { model: Pasaje,  as: 'pasajes'  },
      ],
    });
    if (!usuario) return res.status(404).json({ message: `Usuario con ID ${id} no encontrado` });
    return res.status(200).json(usuario);
  } catch (error) {
    console.error('[UsuarioController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener usuario', error: error.message });
  }
};

// ── POST /api/usuarios ────────────────────────────────────────────────────────
/**
 * create — Crea un nuevo usuario.
 * Body: { nombre_usuario, apellido_usuario, email_usuario, telefono_usuario?, tipo_usuario?, fecha_registro }
 */
const create = async (req, res) => {
  try {
    const { nombre_usuario, apellido_usuario, email_usuario, password, telefono_usuario, tipo_usuario, fecha_registro } = req.body;

    // Campos NOT NULL según el modelo Usuario
    if (!nombre_usuario || !apellido_usuario || !email_usuario || !password || !fecha_registro) {
      return res.status(400).json({ message: 'nombre_usuario, apellido_usuario, email_usuario, password y fecha_registro son obligatorios' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const nuevo = await Usuario.create({
      nombre_usuario, apellido_usuario, email_usuario,
      password_usuario: hashedPassword,
      telefono_usuario, tipo_usuario, fecha_registro,
    });

    return res.status(201).json({ message: 'Usuario creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[UsuarioController.create]', error);
    return res.status(500).json({ message: 'Error al crear usuario', error: error.message });
  }
};

// ── PUT /api/usuarios/:id ─────────────────────────────────────────────────────
/** update — Actualiza datos de un usuario. Body: campos opcionales a modificar. */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_usuario, apellido_usuario, email_usuario, telefono_usuario, tipo_usuario, fecha_registro } = req.body;

    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ message: `Usuario con ID ${id} no encontrado` });

    await usuario.update({ nombre_usuario, apellido_usuario, email_usuario, telefono_usuario, tipo_usuario, fecha_registro });

    return res.status(200).json({ message: 'Usuario actualizado exitosamente', data: usuario });
  } catch (error) {
    console.error('[UsuarioController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar usuario', error: error.message });
  }
};

// ── DELETE /api/usuarios/:id ──────────────────────────────────────────────────
/** remove — Elimina un usuario. ATENCIÓN: si tiene reservas/pasajes asociados la DB lanzará error FK. */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);
    if (!usuario) return res.status(404).json({ message: `Usuario con ID ${id} no encontrado` });

    await usuario.destroy();
    return res.status(200).json({ message: `Usuario con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[UsuarioController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar usuario', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
