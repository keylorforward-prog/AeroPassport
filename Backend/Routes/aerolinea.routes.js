'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// aerolinea.routes.js — Rutas CRUD para Aerolinea
// GET público | POST/PUT/DELETE → solo Administradores (ID_Rol = 1)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/AerolineaController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1; // ID_Rol del Administrador

/**
 * @openapi
 * /aerolineas:
 *   get:
 *     tags: [Aerolíneas]
 *     summary: 🟢 Listar todas las aerolíneas
 *     description: Retorna todas las aerolíneas con sus aviones y vuelos asociados. **Público**.
 *     security: []
 *     responses:
 *       200:
 *         description: Lista de aerolíneas obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AerolineaResponse'
 *       500:
 *         description: Error interno del servidor
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *   post:
 *     tags: [Aerolíneas]
 *     summary: 🔴 Crear una nueva aerolínea
 *     description: Crea una nueva aerolínea. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AerolineaInput'
 *     responses:
 *       201:
 *         description: Aerolínea creada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message: { type: string, example: 'Aerolínea creada exitosamente' }
 *                 data:
 *                   $ref: '#/components/schemas/AerolineaResponse'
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
 * /aerolineas/{id}:
 *   get:
 *     tags: [Aerolíneas]
 *     summary: 🟢 Obtener una aerolínea por ID
 *     description: Retorna una aerolínea específica con sus aviones y vuelos. **Público**.
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la aerolínea (ID_Aerolinea)
 *     responses:
 *       200:
 *         description: Aerolínea encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AerolineaResponse'
 *       404:
 *         description: Aerolínea no encontrada
 *   put:
 *     tags: [Aerolíneas]
 *     summary: 🔴 Actualizar una aerolínea
 *     description: Actualiza los datos de una aerolínea. **Solo Administradores.**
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
 *             $ref: '#/components/schemas/AerolineaInput'
 *     responses:
 *       200:
 *         description: Aerolínea actualizada exitosamente
 *       404:
 *         description: Aerolínea no encontrada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *   delete:
 *     tags: [Aerolíneas]
 *     summary: 🔴 Eliminar una aerolínea
 *     description: |
 *       Elimina una aerolínea. **Solo Administradores.**
 *       ⚠️ Si tiene aviones o vuelos asociados, la base de datos retornará error de FK.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Aerolínea eliminada exitosamente
 *       404:
 *         description: Aerolínea no encontrada
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 */
router.get   ('/:id', getById);
router.put   ('/:id', verifyToken, checkRole([ADMIN]), update);
router.delete('/:id', verifyToken, checkRole([ADMIN]), remove);

module.exports = router;
