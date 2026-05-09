'use strict';

/**
 * UsuarioRolController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo UsuarioRol (tabla pivote Usuario ↔ Rol).
 * Gestiona las operaciones CRUD sobre la tabla USUARIO_ROL.
 *
 * Relaciones (eager loading):
 *   - usuario → datos del usuario al que se le asigna el rol
 *   - rol     → datos del rol asignado
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { UsuarioRol, Usuario, Rol } = require('../Models/Index');

// ── GET /api/usuario-roles ────────────────────────────────────────────────────
/** getAll — Lista todas las asignaciones usuario-rol con sus datos completos. */
const getAll = async (req, res) => {
  try {
    const asignaciones = await UsuarioRol.findAll({
      include: [
        { model: Usuario, as: 'usuario' }, // datos del usuario
        { model: Rol,     as: 'rol'     }, // datos del rol
      ],
    });
    return res.status(200).json(asignaciones);
  } catch (error) {
    console.error('[UsuarioRolController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener asignaciones usuario-rol', error: error.message });
  }
};

// ── GET /api/usuario-roles/:id ────────────────────────────────────────────────
/** getById — Obtiene una asignación por ID_Usuario_Rol. */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const asignacion = await UsuarioRol.findByPk(id, {
      include: [
        { model: Usuario, as: 'usuario' },
        { model: Rol,     as: 'rol'     },
      ],
    });
    if (!asignacion) return res.status(404).json({ message: `Asignación con ID ${id} no encontrada` });
    return res.status(200).json(asignacion);
  } catch (error) {
    console.error('[UsuarioRolController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener asignación', error: error.message });
  }
};

// ── POST /api/usuario-roles ───────────────────────────────────────────────────
/**
 * create — Asigna un rol a un usuario.
 * Body: { ID_Usuario, ID_Rol, fecha_asignacion, usuario_activo? }
 */
const create = async (req, res) => {
  try {
    const { ID_Usuario, ID_Rol, fecha_asignacion, usuario_activo } = req.body;

    // Ambas FK y la fecha son NOT NULL en el modelo
    if (!ID_Usuario || !ID_Rol || !fecha_asignacion) {
      return res.status(400).json({ message: 'ID_Usuario, ID_Rol y fecha_asignacion son obligatorios' });
    }

    const nueva = await UsuarioRol.create({ ID_Usuario, ID_Rol, fecha_asignacion, usuario_activo });
    return res.status(201).json({ message: 'Asignación usuario-rol creada exitosamente', data: nueva });
  } catch (error) {
    console.error('[UsuarioRolController.create]', error);
    return res.status(500).json({ message: 'Error al crear asignación', error: error.message });
  }
};

// ── PUT /api/usuario-roles/:id ────────────────────────────────────────────────
/** update — Actualiza una asignación usuario-rol (p.ej. cambiar estado activo). */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Usuario, ID_Rol, fecha_asignacion, usuario_activo } = req.body;

    const asignacion = await UsuarioRol.findByPk(id);
    if (!asignacion) return res.status(404).json({ message: `Asignación con ID ${id} no encontrada` });

    await asignacion.update({ ID_Usuario, ID_Rol, fecha_asignacion, usuario_activo });
    return res.status(200).json({ message: 'Asignación actualizada exitosamente', data: asignacion });
  } catch (error) {
    console.error('[UsuarioRolController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar asignación', error: error.message });
  }
};

// ── DELETE /api/usuario-roles/:id ─────────────────────────────────────────────
/** remove — Elimina una asignación usuario-rol. */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const asignacion = await UsuarioRol.findByPk(id);
    if (!asignacion) return res.status(404).json({ message: `Asignación con ID ${id} no encontrada` });

    await asignacion.destroy();
    return res.status(200).json({ message: `Asignación con ID ${id} eliminada exitosamente` });
  } catch (error) {
    console.error('[UsuarioRolController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar asignación', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
