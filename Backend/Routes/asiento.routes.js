'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// asiento.routes.js — Rutas CRUD para Asiento
// GET público | POST/PUT/DELETE → solo Administradores (ID_Rol = 1)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/AsientoController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;

/**
 * @openapi
 * /asientos:
 *   get:
 *     tags: [Asientos]
 *     summary: 🟢 Listar todos los asientos
 *     description: Retorna todos los asientos con su avión y aerolínea. **Público**.
 *     security: []
 *     responses:
 *       200:
 *         description: Lista de asientos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AsientoResponse'
 *       500:
 *         description: Error interno
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   post:
 *     tags: [Asientos]
 *     summary: 🔴 Crear un nuevo asiento
 *     description: Crea un asiento en un avión. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AsientoInput'
 *     responses:
 *       201:
 *         description: Asiento creado exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get   ('/',    getAll);
router.post  ('/',    verifyToken, checkRole([ADMIN]), create);

/**
 * @openapi
 * /asientos/{id}:
 *   get:
 *     tags: [Asientos]
 *     summary: 🟢 Obtener un asiento por ID
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del asiento (ID_Asiento)
 *     responses:
 *       200:
 *         description: Asiento encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AsientoResponse'
 *       404:
 *         description: Asiento no encontrado
 *   put:
 *     tags: [Asientos]
 *     summary: 🔴 Actualizar un asiento
 *     description: |
 *       Actualiza un asiento. **Solo Administradores.**
 *       Útil para marcar `disponible_asiento = false` cuando se vende.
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
 *             $ref: '#/components/schemas/AsientoInput'
 *     responses:
 *       200:
 *         description: Asiento actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Asiento no encontrado
 *   delete:
 *     tags: [Asientos]
 *     summary: 🔴 Eliminar un asiento
 *     description: Elimina un asiento. **Solo Administradores.** ⚠️ Error si tiene pasajes.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Asiento eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Asiento no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', verifyToken, checkRole([ADMIN]), update);
router.delete('/:id', verifyToken, checkRole([ADMIN]), remove);

module.exports = router;
