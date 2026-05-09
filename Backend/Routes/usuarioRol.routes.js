'use strict';
// usuarioRol.routes.js — 🔴 Todo el módulo: solo Administradores
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/UsuarioRolController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;
router.use(verifyToken, checkRole([ADMIN]));

/**
 * @openapi
 * /usuario-roles:
 *   get:
 *     tags: [Usuario-Roles]
 *     summary: 🔴 Listar todas las asignaciones de roles
 *     description: |
 *       Retorna todas las asignaciones usuario-rol con datos del usuario y el rol. **Solo Administradores.**
 *       Roles disponibles: **ID 1 = Administrador**, **ID 2 = Usuario**.
 *     responses:
 *       200:
 *         description: Lista de asignaciones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/UsuarioRolResponse'
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *   post:
 *     tags: [Usuario-Roles]
 *     summary: 🔴 Asignar un rol a un usuario
 *     description: |
 *       Asigna un rol a un usuario. **Solo Administradores.**
 *       Para hacer Admin a un usuario, enviar `ID_Rol: 1`.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioRolInput'
 *     responses:
 *       201:
 *         description: Rol asignado exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get('/',  getAll);
router.post('/', create);

/**
 * @openapi
 * /usuario-roles/{id}:
 *   get:
 *     tags: [Usuario-Roles]
 *     summary: 🔴 Obtener una asignación por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Asignación encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UsuarioRolResponse'
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos
 *       404:
 *         description: No encontrada
 *   put:
 *     tags: [Usuario-Roles]
 *     summary: 🔴 Actualizar una asignación
 *     description: Útil para activar/desactivar (`usuario_activo`) una asignación de rol.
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
 *             $ref: '#/components/schemas/UsuarioRolInput'
 *     responses:
 *       200:
 *         description: Asignación actualizada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos
 *       404:
 *         description: No encontrada
 *   delete:
 *     tags: [Usuario-Roles]
 *     summary: 🔴 Revocar una asignación de rol
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Asignación eliminada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos
 *       404:
 *         description: No encontrada
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
