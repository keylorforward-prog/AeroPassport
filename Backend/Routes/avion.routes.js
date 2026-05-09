'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// avion.routes.js — Rutas CRUD para Avion
// GET público | POST/PUT/DELETE → solo Administradores (ID_Rol = 1)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/AvionController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;

/**
 * @openapi
 * /aviones:
 *   get:
 *     tags: [Aviones]
 *     summary: 🟢 Listar todos los aviones
 *     description: Retorna todos los aviones con su aerolínea, asientos y vuelos. **Público**.
 *     security: []
 *     responses:
 *       200:
 *         description: Lista de aviones
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AvionResponse'
 *       500:
 *         description: Error interno
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   post:
 *     tags: [Aviones]
 *     summary: 🔴 Registrar un nuevo avión
 *     description: Registra un avión en la flota de una aerolínea. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AvionInput'
 *     responses:
 *       201:
 *         description: Avión creado exitosamente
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
 * /aviones/{id}:
 *   get:
 *     tags: [Aviones]
 *     summary: 🟢 Obtener un avión por ID
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del avión (ID_Avion)
 *     responses:
 *       200:
 *         description: Avión encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AvionResponse'
 *       404:
 *         description: Avión no encontrado
 *   put:
 *     tags: [Aviones]
 *     summary: 🔴 Actualizar un avión
 *     description: |
 *       Actualiza los datos de un avión. **Solo Administradores.**
 *       Útil para cambiar `estado_avion` (ej: poner en Mantenimiento).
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
 *             $ref: '#/components/schemas/AvionInput'
 *     responses:
 *       200:
 *         description: Avión actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Avión no encontrado
 *   delete:
 *     tags: [Aviones]
 *     summary: 🔴 Eliminar un avión
 *     description: Elimina un avión. **Solo Administradores.** ⚠️ Error si tiene asientos o vuelos.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Avión eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Avión no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', verifyToken, checkRole([ADMIN]), update);
router.delete('/:id', verifyToken, checkRole([ADMIN]), remove);

module.exports = router;
