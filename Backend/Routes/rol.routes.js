'use strict';
// rol.routes.js — 🔴 Todo el módulo: solo Administradores
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/RolController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;
router.use(verifyToken, checkRole([ADMIN]));

/**
 * @openapi
 * /roles:
 *   get:
 *     tags: [Roles]
 *     summary: 🔴 Listar todos los roles
 *     description: |
 *       Retorna todos los roles del sistema. **Solo Administradores.**
 *       Roles del sistema: ID 1 = Administrador, ID 2 = Usuario.
 *     responses:
 *       200:
 *         description: Lista de roles
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/RolResponse'
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *   post:
 *     tags: [Roles]
 *     summary: 🔴 Crear un nuevo rol
 *     description: Crea un nuevo rol en el sistema. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RolInput'
 *     responses:
 *       201:
 *         description: Rol creado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get('/',  getAll);
router.post('/', create);

/**
 * @openapi
 * /roles/{id}:
 *   get:
 *     tags: [Roles]
 *     summary: 🔴 Obtener un rol por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RolResponse'
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Rol no encontrado
 *   put:
 *     tags: [Roles]
 *     summary: 🔴 Actualizar un rol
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
 *             $ref: '#/components/schemas/RolInput'
 *     responses:
 *       200:
 *         description: Rol actualizado
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos
 *       404:
 *         description: No encontrado
 *   delete:
 *     tags: [Roles]
 *     summary: 🔴 Eliminar un rol
 *     description: ⚠️ Error si tiene usuarios asignados.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol eliminado
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos
 *       404:
 *         description: No encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
