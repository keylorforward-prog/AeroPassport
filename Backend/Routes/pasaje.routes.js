'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// pasaje.routes.js — Rutas CRUD para Pasaje
// 🟡 Todo el módulo requiere estar logueado (verifyToken)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/PasajeController');
const { verifyToken } = require('../Middlewares/auth.middleware');

router.use(verifyToken);

/**
 * @openapi
 * /pasajes:
 *   get:
 *     tags: [Pasajes]
 *     summary: 🟡 Listar todos los pasajes
 *     description: Retorna todos los pasajes con reserva, asiento, usuario y equipajes. **Login requerido.**
 *     responses:
 *       200:
 *         description: Lista de pasajes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PasajeResponse'
 *       401:
 *         description: No autenticado
 *   post:
 *     tags: [Pasajes]
 *     summary: 🟡 Emitir un nuevo pasaje
 *     description: Emite un pasaje dentro de una reserva. **Login requerido.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PasajeInput'
 *     responses:
 *       201:
 *         description: Pasaje emitido exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 */
router.get   ('/',    getAll);
router.post  ('/',    create);

/**
 * @openapi
 * /pasajes/{id}:
 *   get:
 *     tags: [Pasajes]
 *     summary: 🟡 Obtener un pasaje por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del pasaje (ID_Pasaje)
 *     responses:
 *       200:
 *         description: Pasaje encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PasajeResponse'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Pasaje no encontrado
 *   put:
 *     tags: [Pasajes]
 *     summary: 🟡 Actualizar un pasaje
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
 *             $ref: '#/components/schemas/PasajeInput'
 *     responses:
 *       200:
 *         description: Pasaje actualizado exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Pasaje no encontrado
 *   delete:
 *     tags: [Pasajes]
 *     summary: 🟡 Eliminar un pasaje
 *     description: ⚠️ Error si tiene equipajes asociados.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pasaje eliminado exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Pasaje no encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
