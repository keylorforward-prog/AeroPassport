'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// vuelo.routes.js — Rutas CRUD para Vuelo
// GET público | POST/PUT/DELETE → solo Administradores (ID_Rol = 1)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/VueloController');
const { verifyToken, checkRole } = require('../Middlewares/auth.middleware');

const ADMIN = 1;

/**
 * @openapi
 * /vuelos:
 *   get:
 *     tags: [Vuelos]
 *     summary: 🟢 Listar todos los vuelos
 *     description: Retorna todos los vuelos con aerolínea, avión, aeropuertos y reservas. **Público**.
 *     security: []
 *     responses:
 *       200:
 *         description: Lista de vuelos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/VueloResponse'
 *       500:
 *         description: Error interno
 *   post:
 *     tags: [Vuelos]
 *     summary: 🔴 Programar un nuevo vuelo
 *     description: Crea un nuevo vuelo en el sistema. **Solo Administradores.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VueloInput'
 *     responses:
 *       201:
 *         description: Vuelo creado exitosamente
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
 * /vuelos/{id}:
 *   get:
 *     tags: [Vuelos]
 *     summary: 🟢 Obtener un vuelo por ID
 *     security: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del vuelo (ID_Vuelo)
 *     responses:
 *       200:
 *         description: Vuelo encontrado con todas sus relaciones
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/VueloResponse'
 *       404:
 *         description: Vuelo no encontrado
 *   put:
 *     tags: [Vuelos]
 *     summary: 🔴 Actualizar un vuelo
 *     description: |
 *       Actualiza los datos de un vuelo. **Solo Administradores.**
 *       Útil para cambiar `estado_vuelo` (ej: "Cancelado", "Abordando").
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
 *             $ref: '#/components/schemas/VueloInput'
 *     responses:
 *       200:
 *         description: Vuelo actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Vuelo no encontrado
 *   delete:
 *     tags: [Vuelos]
 *     summary: 🔴 Eliminar un vuelo
 *     description: Elimina un vuelo. **Solo Administradores.** ⚠️ Error si tiene reservas.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Vuelo eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       403:
 *         description: Sin permisos de Administrador
 *       404:
 *         description: Vuelo no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', verifyToken, checkRole([ADMIN]), update);
router.delete('/:id', verifyToken, checkRole([ADMIN]), remove);

module.exports = router;
