'use strict';

/**
 * RolController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Rol.
 * Gestiona las operaciones CRUD sobre la tabla ROL.
 *
 * Relaciones (eager loading):
 *   - usuarioRoles → asignaciones Usuario↔Rol
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Rol, UsuarioRol } = require('../Models/Index');

// ── GET /api/roles ────────────────────────────────────────────────────────────
/** getAll — Lista todos los roles con sus asignaciones de usuario. */
const getAll = async (req, res) => {
  try {
    const roles = await Rol.findAll({
      include: [
        { model: UsuarioRol, as: 'usuarioRoles' }, // qué usuarios tienen este rol
      ],
    });
    return res.status(200).json(roles);
  } catch (error) {
    console.error('[RolController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener roles', error: error.message });
  }
};

// ── GET /api/roles/:id ────────────────────────────────────────────────────────
/** getById — Obtiene un rol por su ID_Rol con sus asignaciones. */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const rol = await Rol.findByPk(id, {
      include: [{ model: UsuarioRol, as: 'usuarioRoles' }],
    });
    if (!rol) return res.status(404).json({ message: `Rol con ID ${id} no encontrado` });
    return res.status(200).json(rol);
  } catch (error) {
    console.error('[RolController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener rol', error: error.message });
  }
};

// ── POST /api/roles ───────────────────────────────────────────────────────────
/** create — Crea un nuevo rol. Body: { nombre_rol, descripcion_rol?, activo? } */
const create = async (req, res) => {
  try {
    const { nombre_rol, descripcion_rol, activo } = req.body;

    // nombre_rol es NOT NULL y UNIQUE en la tabla ROL
    if (!nombre_rol) {
      return res.status(400).json({ message: 'El campo nombre_rol es obligatorio' });
    }

    const nuevo = await Rol.create({ nombre_rol, descripcion_rol, activo });
    return res.status(201).json({ message: 'Rol creado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[RolController.create]', error);
    return res.status(500).json({ message: 'Error al crear rol', error: error.message });
  }
};

// ── PUT /api/roles/:id ────────────────────────────────────────────────────────
/** update — Actualiza un rol. Body: campos opcionales a modificar. */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_rol, descripcion_rol, activo } = req.body;

    const rol = await Rol.findByPk(id);
    if (!rol) return res.status(404).json({ message: `Rol con ID ${id} no encontrado` });

    await rol.update({ nombre_rol, descripcion_rol, activo });
    return res.status(200).json({ message: 'Rol actualizado exitosamente', data: rol });
  } catch (error) {
    console.error('[RolController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar rol', error: error.message });
  }
};

// ── DELETE /api/roles/:id ─────────────────────────────────────────────────────
/** remove — Elimina un rol. ATENCIÓN: si tiene usuarioRoles asociados la DB lanzará error FK. */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const rol = await Rol.findByPk(id);
    if (!rol) return res.status(404).json({ message: `Rol con ID ${id} no encontrado` });

    await rol.destroy();
    return res.status(200).json({ message: `Rol con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[RolController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar rol', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
