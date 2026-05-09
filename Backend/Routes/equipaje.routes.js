'use strict';
// equipaje.routes.js — 🟡 Login requerido
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/EquipajeController');
const { verifyToken } = require('../Middlewares/auth.middleware');

router.use(verifyToken);

/**
 * @openapi
 * /equipajes:
 *   get:
 *     tags: [Equipajes]
 *     summary: 🟡 Listar todo el equipaje
 *     description: Retorna todo el equipaje con su pasaje y reserva. **Login requerido.**
 *     responses:
 *       200:
 *         description: Lista de equipajes
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EquipajeResponse'
 *       401:
 *         description: No autenticado
 *   post:
 *     tags: [Equipajes]
 *     summary: 🟡 Registrar equipaje
 *     description: Registra equipaje para un pasaje. **Login requerido.**
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EquipajeInput'
 *     responses:
 *       201:
 *         description: Equipaje registrado exitosamente
 *       401:
 *         description: No autenticado
 */
router.get('/',   getAll);
router.post('/',  create);

/**
 * @openapi
 * /equipajes/{id}:
 *   get:
 *     tags: [Equipajes]
 *     summary: 🟡 Obtener equipaje por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Equipaje encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/EquipajeResponse'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Equipaje no encontrado
 *   put:
 *     tags: [Equipajes]
 *     summary: 🟡 Actualizar equipaje
 *     description: Útil para cambiar `estado_equipaje` (ej → "En bodega", "Entregado").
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
 *             $ref: '#/components/schemas/EquipajeInput'
 *     responses:
 *       200:
 *         description: Equipaje actualizado
 *       401:
 *         description: No autenticado
 *       404:
 *         description: No encontrado
 *   delete:
 *     tags: [Equipajes]
 *     summary: 🟡 Eliminar equipaje
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Equipaje eliminado
 *       401:
 *         description: No autenticado
 *       404:
 *         description: No encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
