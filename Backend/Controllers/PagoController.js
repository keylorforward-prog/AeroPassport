'use strict';

/**
 * PagoController.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Controller para el modelo Pago.
 * Gestiona las operaciones CRUD sobre la tabla PAGO.
 *
 * Relaciones (eager loading):
 *   - reserva → reserva que origina el pago (FK: ID_Reserva)
 *               incluye el vuelo y el usuario de esa reserva para contexto completo
 * ─────────────────────────────────────────────────────────────────────────────
 */

const { Pago, Reserva, Vuelo, Usuario } = require('../Models/Index');

// Includes reutilizables: al obtener un pago traemos su reserva,
// y de la reserva el vuelo y el usuario para ver el contexto completo
const pagoIncludes = [
  {
    model: Reserva, as: 'reserva',
    include: [
      { model: Vuelo,   as: 'vuelo'   }, // vuelo al que corresponde la reserva pagada
      { model: Usuario, as: 'usuario' }, // usuario que realizó el pago
    ],
  },
];

// ── GET /api/pagos ────────────────────────────────────────────────────────────
/**
 * getAll — Lista todos los pagos con su reserva, vuelo y usuario.
 */
const getAll = async (req, res) => {
  try {
    const pagos = await Pago.findAll({ include: pagoIncludes });
    return res.status(200).json(pagos);
  } catch (error) {
    console.error('[PagoController.getAll]', error);
    return res.status(500).json({ message: 'Error al obtener pagos', error: error.message });
  }
};

// ── GET /api/pagos/:id ────────────────────────────────────────────────────────
/**
 * getById — Obtiene un pago por ID_Pago con reserva, vuelo y usuario.
 */
const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const pago = await Pago.findByPk(id, { include: pagoIncludes });
    if (!pago) return res.status(404).json({ message: `Pago con ID ${id} no encontrado` });
    return res.status(200).json(pago);
  } catch (error) {
    console.error('[PagoController.getById]', error);
    return res.status(500).json({ message: 'Error al obtener pago', error: error.message });
  }
};

// ── POST /api/pagos ───────────────────────────────────────────────────────────
/**
 * create — Registra un nuevo pago para una reserva.
 * Body: {
 *   ID_Reserva, fecha_pago, monto_pago,
 *   metodo_pago, estado_pago, referencia_pago?
 * }
 *
 * Nota: referencia_pago es allowNull: true (puede no tenerse al momento del registro).
 * metodo_pago y estado_pago son allowNull: false — obligatorios para auditoría.
 */
const create = async (req, res) => {
  try {
    const { ID_Reserva, fecha_pago, monto_pago, metodo_pago, estado_pago, referencia_pago } = req.body;

    // Campos NOT NULL según el modelo Pago
    if (!ID_Reserva || !fecha_pago || !monto_pago || !metodo_pago || !estado_pago) {
      return res.status(400).json({
        message: 'ID_Reserva, fecha_pago, monto_pago, metodo_pago y estado_pago son obligatorios',
      });
    }

    const nuevo = await Pago.create({ ID_Reserva, fecha_pago, monto_pago, metodo_pago, estado_pago, referencia_pago });
    return res.status(201).json({ message: 'Pago registrado exitosamente', data: nuevo });
  } catch (error) {
    console.error('[PagoController.create]', error);
    return res.status(500).json({ message: 'Error al registrar pago', error: error.message });
  }
};

// ── PUT /api/pagos/:id ────────────────────────────────────────────────────────
/**
 * update — Actualiza un pago (p.ej. cambiar estado_pago a "Pagado" o agregar referencia_pago).
 * Body: campos opcionales a modificar.
 */
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { ID_Reserva, fecha_pago, monto_pago, metodo_pago, estado_pago, referencia_pago } = req.body;

    const pago = await Pago.findByPk(id);
    if (!pago) return res.status(404).json({ message: `Pago con ID ${id} no encontrado` });

    await pago.update({ ID_Reserva, fecha_pago, monto_pago, metodo_pago, estado_pago, referencia_pago });
    return res.status(200).json({ message: 'Pago actualizado exitosamente', data: pago });
  } catch (error) {
    console.error('[PagoController.update]', error);
    return res.status(500).json({ message: 'Error al actualizar pago', error: error.message });
  }
};

// ── DELETE /api/pagos/:id ─────────────────────────────────────────────────────
/**
 * remove — Elimina un registro de pago.
 * ADVERTENCIA: eliminar pagos afecta la auditoría financiera.
 * Considerar usar estado_pago = "Anulado" en lugar de eliminar físicamente.
 */
const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const pago = await Pago.findByPk(id);
    if (!pago) return res.status(404).json({ message: `Pago con ID ${id} no encontrado` });

    await pago.destroy();
    return res.status(200).json({ message: `Pago con ID ${id} eliminado exitosamente` });
  } catch (error) {
    console.error('[PagoController.remove]', error);
    return res.status(500).json({ message: 'Error al eliminar pago', error: error.message });
  }
};

module.exports = { getAll, getById, create, update, remove };
