'use strict';
// usuario.routes.js — 🟡 Login requerido / 🔴 Admin para algunas operaciones
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/UsuarioController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;
router.use(verifyToken); // Todas requieren login

/**
 * @openapi
 * /usuarios:
 *   get:
 *     tags: [Usuarios]
 *     summary: 🔴 Listar todos los usuarios
 *     description: Retorna todos los usuarios con sus roles, reservas y pasajes. **Solo Administradores.**
 *     responses:
 *       200:
 *         description: Lista de usuarios
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UsuarioResponse'
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *   post:
 *     tags: [Usuarios]
 *     summary: 🔴 Crear usuario manualmente
 *     description: |
 *       Crea un usuario manualmente. **Solo Administradores.**
 *       Para registro normal de usuarios, usar `POST /api/auth/register`.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioInput'
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get ('/',   checkRole([ADMIN]), getAll);
router.post('/',   checkRole([ADMIN]), create);

/**
 * @openapi
 * /usuarios/{id}:
 *   get:
 *     tags: [Usuarios]
 *     summary: 🟡 Obtener un usuario por ID
 *     description: Retorna los datos de un usuario. **Login requerido.**
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioResponse'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Usuario no encontrado
 *   put:
 *     tags: [Usuarios]
 *     summary: 🟡 Actualizar un usuario
 *     description: Actualiza datos del usuario. **Login requerido.** (El controller debe validar que solo edite su propio perfil).
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioInput'
 *     responses:
 *       200:
 *         description: Usuario actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Usuario no encontrado
 *   delete:
 *     tags: [Usuarios]
 *     summary: 🔴 Eliminar un usuario
 *     description: Elimina un usuario. **Solo Administradores.**
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuario eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Usuario no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', checkRole([ADMIN]), remove);

module.exports = router;
