'use strict';
// pago.routes.js — 🟡 Login requerido
const router = require('express').Router();
const { getAll, getById, create, update, remove } = require('../Controllers/PagoController');
const { verifyToken } = require('../Middlewares/auth.middleware');

router.use(verifyToken);

/**
 * @openapi
 * /pagos:
 *   get:
 *     tags: [Pagos]
 *     summary: 🟡 Listar todos los pagos
 *     description: Retorna todos los pagos con reserva, vuelo y usuario. **Login requerido.**
 *     responses:
 *       200:
 *         description: Lista de pagos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/PagoResponse'
 *       401:
 *         description: No autenticado
 *   post:
 *     tags: [Pagos]
 *     summary: 🟡 Registrar un pago
 *     description: |
 *       Registra el pago de una reserva. **Login requerido.**
 *       `metodo_pago` y `estado_pago` son obligatorios para auditoría.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/PagoInput'
 *     responses:
 *       201:
 *         description: Pago registrado exitosamente
 *       400:
 *         description: Faltan campos obligatorios
 *       401:
 *         description: No autenticado
 */
router.get('/',  getAll);
router.post('/', create);

/**
 * @openapi
 * /pagos/{id}:
 *   get:
 *     tags: [Pagos]
 *     summary: 🟡 Obtener un pago por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pago encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PagoResponse'
 *       401:
 *         description: No autenticado
 *       404:
 *         description: Pago no encontrado
 *   put:
 *     tags: [Pagos]
 *     summary: 🟡 Actualizar un pago
 *     description: Útil para agregar `referencia_pago` o cambiar `estado_pago` a "Anulado".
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
 *             $ref: '#/components/schemas/PagoInput'
 *     responses:
 *       200:
 *         description: Pago actualizado
 *       401:
 *         description: No autenticado
 *       404:
 *         description: No encontrado
 *   delete:
 *     tags: [Pagos]
 *     summary: 🟡 Eliminar un pago
 *     description: ⚠️ Considerar usar `estado_pago = "Anulado"` en lugar de eliminar físicamente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pago eliminado
 *       401:
 *         description: No autenticado
 *       404:
 *         description: No encontrado
 */
router.get   ('/:id', getById);
router.put   ('/:id', update);
router.delete('/:id', remove);

module.exports = router;
