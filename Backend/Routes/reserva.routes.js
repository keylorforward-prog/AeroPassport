'use strict';
// ─────────────────────────────────────────────────────────────────────────────
// reserva.routes.js — Rutas CRUD para Reserva
// 🟡 Todo el módulo requiere estar logueado (verifyToken)
// ─────────────────────────────────────────────────────────────────────────────
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/ReservaController');
const { verifyToken } = require('../Middlewares/auth.middleware');

// Aplica verifyToken a TODAS las rutas de este módulo
router.use(verifyToken);

/**
 * @openapi
 * /reservas:
 *   get:
 *     tags: [Reservas]
 *     summary: 🟡 Listar todas las reservas
 *     description: Retorna todas las reservas con usuario, vuelo, pasajes y pagos. **Login requerido.**
 *     responses:
 *       200:
 *         description: Lista de reservas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ReservaResponse'
 *       401:
 *         description: No autenticado
 *   post:
 *     tags: [Reservas]
 *     summary: 🟡 Crear una nueva reserva
 *     description: Crea una nueva reserva de vuelo. **Login requerido.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservaInput'
 *     responses:
 *       201:
 *         description: Reserva creada exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 */
router.get   ('/',    getAll);
router.post  ('/',    create);

/**
 * @openapi
 * /reservas/{id}:
 *   get:
 *     tags: [Reservas]
 *     summary: 🟡 Obtener una reserva por ID
 *     description: Retorna una reserva con todas sus relaciones. **Login requerido.**
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la reserva (ID_Reserva)
 *     responses:
 *       200:
 *         description: Reserva encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReservaResponse'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Reserva no encontrada
 *   put:
 *     tags: [Reservas]
 *     summary: 🟡 Actualizar una reserva
 *     description: |
 *       Actualiza una reserva. **Login requerido.**
 *       Útil para cancelar cambiando `estado_reserva = "Cancelada"`.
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
 *             $ref: '#/components/schemas/ReservaInput'
 *     responses:
 *       200:
 *         description: Reserva actualizada exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Reserva no encontrada
 *   delete:
 *     tags: [Reservas]
 *     summary: 🟡 Eliminar una reserva
 *     description: Elimina una reserva. **Login requerido.** ⚠️ Error si tiene pasajes o pagos.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Reserva eliminada exitosamente
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Reserva no encontrada
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
